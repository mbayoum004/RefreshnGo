import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

/**
 * Stripe calls this URL when something happens to a payment.
 * The signature check proves the request really came from Stripe.
 * This is where you fulfil orders: the payment is only final once
 * Stripe tells you here, not when the customer lands on /success.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");
  if (!secret || !signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const payload = await req.text(); // raw body, required for verification
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(payload, signature, secret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.payment_status !== "paid") break;
      const giftNote = session.custom_fields?.find((f) => f.key === "gift_note")?.text?.value;
      // TODO: fulfil the order here, e.g. add it to a spreadsheet,
      // send yourself an email, or create a job in your production queue.
      console.log("New paid order", {
        id: session.id,
        email: session.customer_details?.email,
        amount: session.amount_total,
        shipping: session.collected_information?.shipping_details ?? session.shipping_details ?? null,
        giftNote: giftNote ?? null,
      });
      break;
    }
    case "checkout.session.async_payment_failed":
      console.warn("Payment failed for session", event.data.object.id);
      break;
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
