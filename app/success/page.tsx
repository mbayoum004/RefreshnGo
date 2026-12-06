import type { Metadata } from "next";
import { cloth, formatPrice, product } from "@/lib/product";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = { title: `Thank you | ${product.brand}`, robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Success({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  let email: string | null = null;
  let total: string | null = null;
  let paid = false;
  let itemName: string = product.name;

  if (session_id && /^cs_(test|live)_[A-Za-z0-9]+$/.test(session_id)) {
    try {
      const s = await getStripe().checkout.sessions.retrieve(session_id);
      paid = s.payment_status === "paid";
      if (s.metadata?.item === "cloth") itemName = cloth.name;
      email = s.customer_details?.email ?? null;
      total = s.amount_total != null ? formatPrice(s.amount_total, s.currency ?? product.currency) : null;
    } catch {
      // Unknown session: show the generic message below.
    }
  }

  return (
    <main className="done">
      <div className="wrap">
        <span className="eyebrow">{product.brand}</span>
        <h1>{paid ? "Thank you. Your order is in." : "Thanks for stopping by."}</h1>
        {paid ? (
          <>
            <p>
              We&apos;ve sent a receipt{email ? ` to ${email}` : ""}. Your {itemName} is a preorder,
              so we&apos;ll make it next and email you again when it ships. {product.guarantee}
            </p>
            {total && (
              <div className="receipt">
                <div><span>Total paid</span><span>{total}</span></div>
                <div><span>Guarantee</span><span>Money back</span></div>
              </div>
            )}
          </>
        ) : (
          <p>We couldn&apos;t find a completed order for this page. If you were charged, check your email for a receipt or contact us.</p>
        )}
        <p>
          Changed your mind or need help? Email <a href={`mailto:${product.contactEmail}`}>{product.contactEmail}</a>.
        </p>
        <p><a href="/">Back to the shop</a></p>
      </div>
    </main>
  );
}
