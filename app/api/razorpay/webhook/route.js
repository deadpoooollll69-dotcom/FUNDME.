import { NextResponse } from "next/server";
import { adminClient } from "@/lib/server";
import { istToday } from "@/lib/format";
import { verifyWebhookSignature } from "@/lib/payments";

export const dynamic = "force-dynamic";

// A safety net. If someone pays and then closes the tab before the browser can confirm,
// Razorpay still tells us directly, so the boost is never lost.
export async function POST(req) {
  const raw = await req.text();
  const sig = req.headers.get("x-razorpay-signature");
  if (!verifyWebhookSignature(raw, sig, process.env.RAZORPAY_WEBHOOK_SECRET))
    return NextResponse.json({ error: "bad signature" }, { status: 400 });

  let evt;
  try {
    evt = JSON.parse(raw);
  } catch (e) {
    return NextResponse.json({ error: "bad body" }, { status: 400 });
  }
  if (evt.event === "payment.captured" || evt.event === "order.paid") {
    const pay = evt.payload?.payment?.entity;
    const orderId = pay?.order_id || evt.payload?.order?.entity?.id;
    if (orderId) {
      await adminClient()
        .from("boosts")
        .update({ status: "paid", razorpay_payment_id: pay?.id || null, day: istToday() })
        .eq("razorpay_order_id", orderId)
        .eq("status", "created");
    }
  }
  return NextResponse.json({ ok: true });
}
