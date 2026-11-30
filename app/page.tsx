import BuyBox from "@/components/BuyBox";
import MadeNote from "@/components/MadeNote";
import { faqWithDisclaimer, formatPrice, product } from "@/lib/product";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;
  const hero = product.images[0];
  const price = formatPrice(product.priceCents);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <a href="/" className="logo">{product.brand}</a>
          <a href="#buy" className="header-cta">Shop · {price}</a>
        </div>
      </header>

      {checkout === "canceled" && (
        <div className="notice" role="status">
          <div className="wrap">Checkout was canceled and you weren&apos;t charged. Your comb is still here when you&apos;re ready.</div>
        </div>
      )}

      <main>
        <section className="hero" aria-labelledby="title">
          <div className="wrap">
            <div className="hero-copy" id="buy">
              <span className="eyebrow fade-in">{product.brand}</span>
              <h1 id="title" className="fade-in d2">
                Post-workout hair, <em>handled.</em>
              </h1>
              <p className="lede fade-in d3">{product.description}</p>
              <div className="price">{formatPrice(product.priceCents).replace(" CAD", "")}<small>CAD</small></div>
              <BuyBox max={product.maxQuantity} />
              <MadeNote />
              <dl className="specs">
                {product.details.map((d) => (
                  <div key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="hero-media">
              <div className="hero-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={hero.src} alt={hero.alt} width={1320} height={648} fetchPriority="high" />
              </div>
              <p className="caption">{product.name}</p>
            </div>
          </div>
        </section>

        <section className="timeline" aria-labelledby="how">
          <div className="wrap">
            <div>
              <span className="eyebrow">How your order works</span>
              <h2 id="how">Made for you, not pulled from a shelf.</h2>
            </div>
            <ol className="steps">
              <li>
                <span className="when">Today</span>
                <h3>You order</h3>
                <p>Pay securely through Stripe. You&apos;ll get a receipt by email right away.</p>
              </li>
              <li>
                <span className="when">About {product.productionWeeks} weeks later</span>
                <h3>We start making it</h3>
                <p>Every comb is made to order, so production begins a couple of weeks after you buy.</p>
              </li>
              <li>
                <span className="when">When it&apos;s ready</span>
                <h3>It ships to you</h3>
                <p>We email you as soon as it&apos;s on its way. {product.shipping.note}</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="features" aria-label="Why you'll reach for it">
          <div className="wrap">
            {product.features.map((f) => (
              <div className="feature" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gift" aria-labelledby="gift">
          <div className="wrap">
            <div className="stack">
              <span className="eyebrow" style={{ color: "inherit", opacity: 0.7 }}>Buying for her?</span>
              <h2 id="gift">
                A small thing she&apos;ll use <em>after every session.</em>
              </h2>
            </div>
            <div className="stack">
              <p>
                Ship it straight to her and add a gift note at checkout. We&apos;ll tuck the note in
                and leave the receipt out. Order early: production starts about {product.productionWeeks} weeks after you order.
              </p>
              <a href="#buy" className="btn-light">Send one as a gift</a>
            </div>
          </div>
        </section>

        <section className="faq" aria-labelledby="faq">
          <div className="wrap">
            <h2 id="faq">Questions</h2>
            <div className="faq-list">
              {faqWithDisclaimer().map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {product.brand}</span>
          <span>Questions? <a href={`mailto:${product.contactEmail}`}>{product.contactEmail}</a></span>
        </div>
      </footer>
    </>
  );
}
