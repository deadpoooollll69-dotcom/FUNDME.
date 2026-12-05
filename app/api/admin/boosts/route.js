import { NextResponse } from "next/server";
import { adminClient } from "@/lib/server";
import { istToday, isUuid } from "@/lib/format";

export const dynamic = "force-dynamic";

const fail = (error, status) => NextResponse.json({ error }, { status });

async function who(req, admin) {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data } = await admin.auth.getUser(token);
  const email = (data?.user?.email || "").toLowerCase();
  const allowed = (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
  return email && allowed.includes(email) ? email : null;
}

// Pending UPI boosts, oldest first.
export async function GET(req) {
  const admin = adminClient();
  if (!(await who(req, admin))) return fail("Not allowed.", 403);
  const { data: rows, error } = await admin
    .from("boosts")
    .select("id, startup_id, owner_id, amount, upi_ref, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .limit(200);
  if (error) return fail("Could not load.", 500);
  const ids = [...new Set((rows || []).map((r) => r.startup_id))];
  const { data: ss } = ids.length ? await admin.from("startups").select("id, name").in("id", ids) : { data: [] };
  const names = Object.fromEntries((ss || []).map((x) => [x.id, x.name]));
  const out = [];
  for (const r of rows || []) {
    const { data: u } = await admin.auth.admin.getUserById(r.owner_id);
    out.push({ ...r, startup: names[r.startup_id] || "", email: u?.user?.email || "" });
  }
  return NextResponse.json({ boosts: out });
}

// Approve or reject one boost. Approving makes it count in today's Top 50.
export async function POST(req) {
  const admin = adminClient();
  if (!(await who(req, admin))) return fail("Not allowed.", 403);
  let b;
  try {
    b = await req.json();
  } catch (e) {
    return fail("Bad request.", 400);
  }
  if (!isUuid(b.id) || !["approve", "reject"].includes(b.action)) return fail("Bad request.", 400);
  const patch =
    b.action === "approve"
      ? { status: "paid", day: istToday(), created_at: new Date().toISOString() }
      : { status: "rejected" };
  const { data, error } = await admin.from("boosts").update(patch).eq("id", b.id).eq("status", "pending").select("id");
  if (error) return fail("Could not save.", 500);
  if (!data || !data.length) return fail("That boost is not waiting any more.", 409);
  return NextResponse.json({ ok: true });
}
