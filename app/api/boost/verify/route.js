import { NextResponse } from "next/server";
import { adminClient } from "@/lib/server";
import { istToday } from "@/lib/format";
import { verifyPaymentSignature } from "@/lib/payments";

export const dynamic = "force-dynamic";

const fail = (error, status) => NextResponse.json({ error }, { status });

// Step 2 of a boost. The browser sends back what Razorpay gave it. The boost only counts
// once the signature proves the payment is genuine.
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
  if (!verifyPaymentSignature(b.orderId, b.paymentId, b.signature, process.env.RAZORPAY_KEY_SECRET))
    return fail("Payment could not be verified.", 400);

  const { data: row } = await admin
    .from("boosts")
    .select("id, owner_id, status")
    .eq("razorpay_order_id", b.orderId)
    .maybeSingle();
  if (!row || row.owner_id !== user.id) return fail("Unknown payment.", 404);
  if (row.status === "paid") return NextResponse.json({ ok: true });

  const { error } = await admin
    .from("boosts")
    .update({ status: "paid", razorpay_payment_id: b.paymentId, day: istToday() })
    .eq("id", row.id);
  if (error) return fail("Could not save the boost.", 500);
  return NextResponse.json({ ok: true });
}
