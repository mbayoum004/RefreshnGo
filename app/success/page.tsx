import type { Metadata } from "next";
import { formatPrice, product } from "@/lib/product";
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

  if (session_id && /^cs_(test|live)_[A-Za-z0-9]+$/.test(session_id)) {
    try {
      const s = await getStripe().checkout.sessions.retrieve(session_id);
      paid = s.payment_status === "paid";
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
              We&apos;ve sent a receipt{email ? ` to ${email}` : ""}. Production on your {product.name} begins
              about {product.productionWeeks} weeks from today, and we&apos;ll email you again when it ships.
            </p>
            {total && (
              <div className="receipt">
                <div><span>Total paid</span><span>{total}</span></div>
                <div><span>Production starts</span><span>In about {product.productionWeeks} weeks</span></div>
              </div>
            )}
          </>
        ) : (
          <p>We couldn&apos;t find a completed order for this page. If you were charged, check your email for a receipt or contact us.</p>
        )}
        <p>
          Questions? Email <a href={`mailto:${product.contactEmail}`}>{product.contactEmail}</a>.
        </p>
        <p><a href="/">Back to the shop</a></p>
      </div>
    </main>
  );
}
