import BuyBox from "@/components/BuyBox";
import MadeNote from "@/components/MadeNote";
import { faqWithDisclaimer, formatPrice, product } from "@/lib/product";

function Wordmark() {
  return (
    <>
      Refresh <span>&amp;</span> Go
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
        <div className="wrap">
          <span>Made to order · production begins about {product.productionWeeks} weeks after you order</span>
          <span className="secondary">Secure checkout · Gift notes available</span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap">
          <nav className="nav-left" aria-label="Main">
            <a href="#shop">The comb</a>
            <a href="#gift">Gifting</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="/" className="logo" aria-label={product.brand}><Wordmark /></a>
          <nav className="nav-right" aria-label="Shop">
            <a href="#shop" className="bag" aria-label={`Shop, ${price}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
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
          <div className="wrap">
            <div className="hero-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.src} alt={hero.alt} width={1320} height={648} fetchPriority="high" />
            </div>
            <div className="hero-caption">
              <div>
                <h1 id="hero-title">The Refresh Comb</h1>
                <div className="links">
                  <a href="#shop" className="text-link">Shop now</a>
                  <a href="#gift" className="text-link">Gift for her</a>
                </div>
              </div>
              <p className="tag">Comb and towel in one, for post-workout hair that looks like you planned it.</p>
            </div>
          </div>
        </section>

        <section className="duo" aria-label="Collection">
          <div className="wrap">
            <figure>
              <a href="#shop" className="frame" aria-label="Shop the comb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={hero.src} alt="" width={1320} height={648} loading="lazy" />
              </a>
              <figcaption>
                <span className="label">The comb</span>
                <span className="label muted">{price}</span>
              </figcaption>
            </figure>
            <figure id="gift">
              <a href="#shop" className="frame" aria-label="Shop the comb as a gift">
                <div className="monogram">
                  <div>
                    <div className="mark">R<span>&amp;</span>G</div>
                    <p>
                      Ship it straight to her with a gift note. We tuck the note in and leave the receipt out.
                      Order early: production starts about {product.productionWeeks} weeks after you order.
                    </p>
                  </div>
                </div>
              </a>
              <figcaption>
                <span className="label">The gift</span>
                <span className="label muted">Gift note included</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="product" id="shop" aria-labelledby="product-title">
          <div className="wrap">
            <div className="product-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.src} alt={hero.alt} width={1320} height={648} loading="lazy" />
            </div>
            <div className="product-info">
              <span className="label" style={{ color: "var(--champagne)" }}>{product.brand}</span>
              <h2 id="product-title">{product.name}</h2>
              <div className="price">{price.replace(" CAD", "")}<small>CAD</small></div>
              <p className="lede">{product.description}</p>
              <BuyBox max={product.maxQuantity} />
              <MadeNote />
              <div className="accordion">
                <details open>
                  <summary>Details</summary>
                  <dl className="specs">
                    {product.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
                <details>
                  <summary>Production &amp; delivery</summary>
                  <p>{product.disclaimer} {product.shipping.note}</p>
                </details>
                <details>
                  <summary>Gifting</summary>
                  <p>Use her address as the shipping address and add a gift note at checkout. Prices are never included in the package.</p>
                </details>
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
                <span className="label muted">Today</span>
                <h3>You order</h3>
                <p>Pay securely through Stripe. You&apos;ll get a receipt by email right away.</p>
              </li>
              <li>
                <span className="label muted">About {product.productionWeeks} weeks later</span>
                <h3>We begin making it</h3>
                <p>Every comb is made to order, so production begins a couple of weeks after you buy.</p>
              </li>
              <li>
                <span className="label muted">When it&apos;s ready</span>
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
          <div className="footer-cols">
            <div>
              <h4>Made to order</h4>
              <ul><li>Production begins about {product.productionWeeks} weeks after you order. We email you when it ships.</li></ul>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="#shop">The Refresh Comb</a></li>
                <li><a href="#gift">Gifting</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul><li><a href={`mailto:${product.contactEmail}`}>{product.contactEmail}</a></li></ul>
            </div>
          </div>
          <div className="footer-mark"><Wordmark /></div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {product.brand}</span>
            <span>Payments secured by Stripe</span>
          </div>
        </div>
      </footer>
    </>
  );
}
