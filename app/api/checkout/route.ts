import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { isShopItem, product, shopItems, type ShopItem } from "@/lib/product";
import { getStripe, siteUrl } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let quantity = 1;
  let item: ShopItem = "brush";
  try {
    const body = await req.json();
    quantity = Number(body?.quantity);
    if (body?.item !== undefined) {
      if (!isShopItem(body.item)) {
        return NextResponse.json({ error: "That item isn't available." }, { status: 400 });
      }
      item = body.item;
    }
  } catch {
    // fall through to validation
  }
  const selected = shopItems[item];
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > selected.maxQuantity) {
    return NextResponse.json(
      { error: `Choose a quantity from 1 to ${selected.maxQuantity}.` },
      { status: 400 }
    );
  }

  const base = siteUrl(req.nextUrl.origin);

  // Price comes from the server: either a Price you created in Stripe
  // (brush only), or the amount in lib/product.ts. The browser only sends
  // which item and how many.
  const priceId = item === "brush" ? process.env.STRIPE_PRICE_ID : undefined;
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
          unit_amount: selected.priceCents,
          // Prices are before tax; GST/HST is added on top at checkout.
          tax_behavior: "exclusive",
          product_data: {
            name: selected.name,
            description: selected.disclaimer,
            tax_code: "txcd_99999999", // general tangible goods
            ...(item === "brush" && {
              images: product.images
                .filter((i) => !i.src.endsWith(".svg"))
                .map((i) => new URL(i.src, base).toString())
                .slice(0, 8),
            }),
          },
        },
      };

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [lineItem],
      metadata: { item },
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
        submit: { message: `${selected.disclaimer} ${product.guarantee}` },
      },
      success_url: `${base}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/?checkout=canceled`,
    });

    if (!session.url) throw new Error("Stripe did not return a checkout URL");
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout session failed:", err);
    return NextResponse.json(
      { error: "We couldn't start checkout. Please try again in a moment." },
      { status: 500 }
    );
  }
}
