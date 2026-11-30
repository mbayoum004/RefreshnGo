import BuyBox from "@/components/BuyBox";
import MadeNote from "@/components/MadeNote";
import { faqWithDisclaimer, formatPrice, product } from "@/lib/product";

function Wordmark() {
  // "refresh and go" with the "and" in the accent colour
  return (
    <>
      refresh <span>and</span> go
    </>
  );
}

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
      <div className="announce">
        <div className="wrap">Made to order · Production begins about {product.productionWeeks} weeks after you order</div>
      </div>

      <header className="site-header">
        <div className="wrap">
          <a href="/" className="logo" aria-label={product.brand}><Wordmark /></a>
          <nav className="nav" aria-label="Main">
            <a href="#shop" className="text-link">The comb</a>
            <a href="#gift" className="text-link">Gifting</a>
            <a href="#faq" className="text-link">FAQ</a>
            <a href="#shop" className="bag" aria-label={`Shop, ${price}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M6 8h12l-1 13H7L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              Shop
            </a>
          </nav>
        </div>
      </header>

      {checkout === "canceled" && (
        <div className="notice" role="status">
          <div className="wrap">Checkout was canceled and you weren&apos;t charged. Your comb is still here when you&apos;re ready.</div>
        </div>
      )}

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="inner">
              <span className="eyebrow">The Refresh Comb</span>
              <h1 id="hero-title">
                Post-workout hair, <em>handled.</em>
              </h1>
              <p>Comb and towel in one. Dry and detangle in the locker room, then get on with your day.</p>
              <a href="#shop" className="btn">Shop the comb · {price.replace(" CAD", "")}</a>
            </div>
          </div>
          <div className="hero-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.src} alt={hero.alt} width={1320} height={648} fetchPriority="high" />
          </div>
        </section>

        <section className="product" id="shop" aria-labelledby="product-title">
          <div className="wrap">
            <h2 className="section-title">Towel-dry, detangle, done.</h2>
            <div className="product-grid">
              <div className="product-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={hero.src} alt="" width={1320} height={648} loading="lazy" />
                <span className="badge">Made to order</span>
                <span className="number" aria-hidden="true"><small>N.</small>01</span>
              </div>
              <div className="product-info">
                <span className="eyebrow" style={{ color: "var(--accent)" }}>{product.brand}</span>
                <h2 id="product-title">{product.name}</h2>
                <p className="lede">{product.description}</p>
                <div className="price">{price.replace(" CAD", "")}<small>CAD</small></div>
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
            </div>
          </div>
        </section>

        <section className="tiles" aria-label="Made for after the gym">
          <div className="wrap">
            <div className="tile tile-ink">
              <div className="tile-copy">
                <span className="eyebrow">After every session</span>
                <h2>Soft on hair. <em>Quick on time.</em></h2>
                <p>The microfibre sleeve soaks up water as the wide teeth work through knots, so there&apos;s no rough towel-rubbing and no waiting around with wet hair.</p>
              </div>
            </div>
            <div className="tile tile-blush on-light" id="gift">
              <div className="tile-copy">
                <span className="eyebrow">The gift guide</span>
                <h2>Buying for her? <em>Make it this.</em></h2>
                <p>
                  Ship it straight to her and add a gift note at checkout. We tuck the note in and leave the receipt out.
                  Order early: production starts about {product.productionWeeks} weeks after you order.
                </p>
                <a href="#shop" className="btn-outline">Send as a gift</a>
              </div>
            </div>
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

        <section className="steps-section" aria-labelledby="how">
          <div className="wrap">
            <h2 id="how" className="section-title">How your order works</h2>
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

        <section className="faq" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <h2 id="faq-title" className="section-title">Questions</h2>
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
          <div className="footer-top">
            <div className="footer-mark"><Wordmark /></div>
            <a href="#shop" className="btn-outline">Shop the comb</a>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {product.brand}</span>
            <span>Questions? <a href={`mailto:${product.contactEmail}`}>{product.contactEmail}</a></span>
          </div>
        </div>
      </footer>
    </>
  );
}
