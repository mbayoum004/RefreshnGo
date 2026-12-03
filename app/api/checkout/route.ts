import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { product } from "@/lib/product";
import { getStripe, siteUrl } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let quantity = 1;
  try {
    const body = await req.json();
    quantity = Number(body?.quantity);
  } catch {
    // fall through to validation
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.maxQuantity) {
    return NextResponse.json(
      { error: `Choose a quantity from 1 to ${product.maxQuantity}.` },
      { status: 400 }
    );
  }

  const base = siteUrl(req.nextUrl.origin);

  // Price comes from the server: either a Price you created in Stripe,
  // or the amount in lib/product.ts. The browser only sends a quantity.
  const priceId = process.env.STRIPE_PRICE_ID;
  // Stripe Tax: turn on with STRIPE_AUTOMATIC_TAX=true once Tax is set up
  // in the Stripe dashboard (origin address + registrations). Leaving it off
  // until then keeps checkout working; Stripe rejects sessions otherwise.
  const automaticTax = process.env.STRIPE_AUTOMATIC_TAX === "true";
  const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = priceId
    ? { price: priceId, quantity }
    : {
        quantity,
        price_data: {
          currency: product.currency,
          unit_amount: product.priceCents,
          // $15 is before tax; GST/HST is added on top at checkout.
          tax_behavior: "exclusive",
          product_data: {
            name: product.name,
            description: product.disclaimer,
            tax_code: "txcd_99999999", // general tangible goods
            images: product.images
              .filter((i) => !i.src.endsWith(".svg"))
              .map((i) => new URL(i.src, base).toString())
              .slice(0, 8),
          },
        },
      };

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [lineItem],
      shipping_address_collection: {
        allowed_countries: [...product.shipping.countries],
      },
      phone_number_collection: { enabled: true },
      ...(automaticTax && { automatic_tax: { enabled: true } }),
      custom_fields: [
        {
          key: "gift_note",
          label: { type: "custom", custom: "Gift note (optional)" },
          type: "text",
          optional: true,
          text: { maximum_length: 255 },
        },
      ],
      custom_text: {
        submit: { message: product.disclaimer },
      },
      success_url: `${base}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/?checkout=canceled`,
    });

    if (!session.url) throw new Error("Stripe did not return a checkout URL");
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout session failed:", err);
    return NextResponse.json(
      { error: "We couldn't start checkout. Please try again in a moment.", debug: err instanceof Error ? err.message : String(err) }, // TEMP
      { status: 500 }
    );
  }
}
