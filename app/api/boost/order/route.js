import { NextResponse } from "next/server";
import { adminClient } from "@/lib/server";
import { istToday, isUuid, MIN_BOOST, MAX_BOOST } from "@/lib/format";
import { checkBoost } from "@/lib/rank";

export const dynamic = "force-dynamic";

const fail = (error, status) => NextResponse.json({ error }, { status });

// Step 1 of a boost. Checks who is asking, then either records a demo boost
// or creates a Razorpay order for the browser to pay.
export async function POST(req) {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return fail("Please log in again.", 401);
  const admin = adminClient();
  const { data: auth } = await admin.auth.getUser(token);
  const user = auth?.user;
  if (!user) return fail("Please log in again.", 401);

  let body;
  try {
    body = await req.json();
  } catch (e) {
    return fail("Bad request.", 400);
  }
  const amount = Number(body.amount);
  if (!isUuid(body.startupId)) return fail("Unknown startup.", 400);
  if (!Number.isInteger(amount) || amount < MIN_BOOST || amount > MAX_BOOST)
    return fail(`Enter a whole amount from ₹${MIN_BOOST} to ₹${MAX_BOOST.toLocaleString("en-IN")}.`, 400);

  const { data: s } = await admin.from("startups").select("id, owner_id, name").eq("id", body.startupId).maybeSingle();
  if (!s || s.owner_id !== user.id) return fail("Only the owner can boost this startup.", 403);

  const { data: today } = await admin
    .from("boosts")
    .select("startup_id, amount, created_at")
    .eq("day", istToday())
    .in("status", ["paid", "demo"]);
  const gate = checkBoost(today || [], s.id, amount);
  if (!gate.ok) return fail(gate.error, 400);

  if (process.env.PAYMENTS_MODE !== "razorpay") {
    const { error } = await admin
      .from("boosts")
      .insert({ startup_id: s.id, owner_id: user.id, amount, day: istToday(), status: "demo" });
    if (error) return fail("Could not save the boost.", 500);
    return NextResponse.json({ mode: "demo" });
  }

  if (process.env.PAYMENTS_MODE === "upi") {
    const upiId = (process.env.NEXT_PUBLIC_UPI_ID || "").trim();
    if (!upiId) return fail("Payments are not set up yet.", 500);
    // Drop this person's older unconfirmed attempts for this startup so they do not pile up.
    await admin.from("boosts").delete().eq("startup_id", s.id).eq("owner_id", user.id).eq("status", "created");
    const { data: row, error } = await admin
      .from("boosts")
      .insert({ startup_id: s.id, owner_id: user.id, amount, day: istToday(), status: "created" })
      .select("id")
      .single();
    if (error || !row) return fail("Could not save the boost.", 500);
    return NextResponse.json({ mode: "upi", boostId: row.id, upiId, amount, note: "FundMe boost " + row.id.slice(0, 8) });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return fail("Payments are not set up yet.", 500);

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64"),
    },
    body: JSON.stringify({
      amount: amount * 100, // Razorpay counts in paise
      currency: "INR",
      receipt: "boost_" + Date.now().toString(36),
      notes: { startup_id: s.id, owner_id: user.id },
    }),
  });
  const order = await res.json();
  if (!res.ok || !order.id) return fail("The payment provider did not accept the request. Try again.", 502);

  const { error } = await admin.from("boosts").insert({
    startup_id: s.id,
    owner_id: user.id,
    amount,
    day: istToday(),
    status: "created",
    razorpay_order_id: order.id,
  });
  if (error) return fail("Could not save the boost.", 500);
  return NextResponse.json({ mode: "razorpay", orderId: order.id, keyId, amount: order.amount });
}
