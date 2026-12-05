import { NextResponse } from "next/server";
import { adminClient } from "@/lib/server";
import { isUuid } from "@/lib/format";

export const dynamic = "force-dynamic";

const fail = (error, status) => NextResponse.json({ error }, { status });

// After paying by UPI, the owner sends the UPI reference number (UTR). The boost then waits
// for an admin to check it against the bank statement and approve it.
export async function POST(req) {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const admin = adminClient();
  const { data: auth } = await admin.auth.getUser(token);
  const user = auth?.user;
  if (!user) return fail("Please log in again.", 401);

  let b;
  try {
    b = await req.json();
  } catch (e) {
    return fail("Bad request.", 400);
  }
  const ref = String(b.ref || "").trim().replace(/\s+/g, "");
  if (!isUuid(b.boostId)) return fail("Unknown boost.", 400);
  if (!/^[A-Za-z0-9]{10,30}$/.test(ref)) return fail("Enter the UPI reference number (UTR) from your payment app. It is usually 12 digits.", 400);

  const { data: row } = await admin.from("boosts").select("id, owner_id, status").eq("id", b.boostId).maybeSingle();
  if (!row || row.owner_id !== user.id) return fail("Unknown boost.", 404);
  if (row.status !== "created") return NextResponse.json({ ok: true, status: row.status });

  const { error } = await admin.from("boosts").update({ status: "pending", upi_ref: ref }).eq("id", row.id);
  if (error) {
    if (String(error.code) === "23505") return fail("That reference number was already used.", 409);
    return fail("Could not save. Try again.", 500);
  }
  return NextResponse.json({ ok: true, status: "pending" });
}
