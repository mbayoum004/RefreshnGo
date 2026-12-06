import BuyBox from "@/components/BuyBox";
import MadeNote from "@/components/MadeNote";
import ProductGallery from "@/components/ProductGallery";
import ScrollEffects from "@/components/ScrollEffects";
import { cloth, faqWithDisclaimer, formatPrice, product } from "@/lib/product";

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
  const showcase = product.images.find((i) => i.src === "/comb-counter.jpg") ?? product.images[0];
  const price = formatPrice(product.priceCents);
  const clothPrice = formatPrice(cloth.priceCents);

  return (
    <>
      <div className="announce">
        <div className="wrap">
          <span>Preorder now · Money-back guarantee</span>
          <span className="secondary">Secure checkout · Gift notes available</span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap">
          <nav className="nav-left" aria-label="Main">
            <a href="#shop">The brush</a>
            <a href="#results">Results</a>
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
          <div className="wrap">Checkout was canceled and you weren&apos;t charged. Your brush is still here when you&apos;re ready.</div>
        </div>
      )}

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <span className="label hero-eyebrow">Introducing The Refresh Brush</span>
            <h1 id="hero-title" className="hero-mark">
              <span className="hero-word">Refresh</span>
              <span className="hero-pair"><span className="hero-amp">&amp;</span> <span className="hero-word">Go</span></span>
            </h1>
            <p className="hero-tag">The defrizzing hairbrush, for smooth hair that looks like you planned it.</p>
            <div className="hero-links">
              <a href="#shop" className="btn">Preorder · {price.replace(" CAD", "")}</a>
              <a href="#gift" className="text-link">Gift for her</a>
            </div>
          </div>
          <a href="#showcase" className="scroll-cue" aria-label="Scroll to see the brush"><span /></a>
        </section>

        <section className="showcase" id="showcase" aria-label="The Refresh Brush" data-scrub>
          <div className="showcase-sticky">
            <p className="showcase-line">Brush. Smooth. <em>Go.</em></p>
            <div className="showcase-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="showcase-img" src={showcase.src} alt={showcase.alt} width={showcase.width} height={showcase.height} loading="eager" />
            </div>
            <p className="showcase-caption">
              <span className="label">The Refresh Brush</span>
              Frizz, handled.
            </p>
          </div>
        </section>

        <section className="results" id="results" aria-labelledby="results-title">
          <div className="wrap">
            <span className="label" style={{ color: "var(--champagne)" }} data-reveal>Real results</span>
            <h2 id="results-title" data-reveal>From frizz <em>to finished.</em></h2>
            <p className="results-intro" data-reveal>Same hair, before and after the Refresh Brush.</p>
            <div className="results-pair">
              {([["Before", product.results.before], ["After", product.results.after]] as const).map(([label, img]) => (
                <figure key={label} data-reveal>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
                  <figcaption className="label">{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="product" id="shop" aria-labelledby="product-title">
          <div className="wrap">
            <ProductGallery images={product.images} />
            <div className="product-info" data-reveal>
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
                  <summary>Preorder &amp; refunds</summary>
                  <p>{product.disclaimer} {product.refundPolicy}</p>
                </details>
                <details>
                  <summary>Gifting</summary>
                  <p>Use her address as the shipping address and add a gift note at checkout. Prices are never included in the package.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section className="story" aria-labelledby="story-title">
          <div className="wrap">
            <div className="story-copy" data-reveal>
              <span className="label" style={{ color: "var(--champagne)" }}>From your bag to everywhere</span>
              <h2 id="story-title">Made to live <em>in your bag.</em></h2>
              <ul className="feature-list">
                {product.features.map((f) => (
                  <li key={f.title}>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {product.video.src && (
          <section className="film" id="video" aria-label="Video">
            <div className="wrap" data-reveal>
              <video
                width={576}
                height={1024}
                src={product.video.src}
                poster={product.video.poster}
                autoPlay
                muted
                loop
                playsInline
                disablePictureInPicture
                aria-label="The Refresh Brush in action"
                preload="metadata"
              />
              <p>{product.video.caption}</p>
            </div>
          </section>
        )}

        <section className="steps-section" aria-labelledby="how">
          <div className="wrap">
            <h2 id="how" className="section-title">How your order works</h2>
            <ol className="steps" data-reveal>
              <li>
                <span className="label muted">Today</span>
                <h3>You order</h3>
                <p>Pay securely through Stripe. You&apos;ll get a receipt by email right away.</p>
              </li>
              <li>
                <span className="label muted">Next</span>
                <h3>We make it</h3>
                <p>Your brush is made after you preorder. Changed your mind before then? Email us and we&apos;ll refund you.</p>
              </li>
              <li>
                <span className="label muted">When it&apos;s ready</span>
                <h3>It ships to you</h3>
                <p>We email you as soon as it&apos;s on its way. {product.shipping.note}</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="gift" id="gift" aria-labelledby="gift-title">
          <div className="wrap" data-reveal>
            <span className="label" style={{ color: "var(--champagne)" }}>The gift</span>
            <h2 id="gift-title">Buying for her? <em>Make it this.</em></h2>
            <p>
              Ship it straight to her and add a gift note at checkout. We tuck the note in and leave the receipt out.
              {product.guarantee}
            </p>
            <a href="#shop" className="btn">Send as a gift · {price.replace(" CAD", "")}</a>
          </div>
        </section>

        <section className="cloth" id="cloth" aria-labelledby="cloth-title">
          <div className="wrap">
            <div className="cloth-visual" data-reveal aria-hidden="true">
              <svg viewBox="0 0 400 300" role="presentation">
                <defs>
                  <linearGradient id="cloth-a" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#f6efe2" />
                    <stop offset="1" stopColor="#e6d7bb" />
                  </linearGradient>
                  <linearGradient id="cloth-b" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#efe4cf" />
                    <stop offset="1" stopColor="#dcc8a4" />
                  </linearGradient>
                </defs>
                <ellipse cx="200" cy="246" rx="140" ry="14" fill="#2a241f" opacity=".06" />
                <rect x="70" y="150" width="260" height="90" rx="16" fill="url(#cloth-b)" />
                <rect x="80" y="104" width="240" height="84" rx="16" fill="url(#cloth-a)" />
                <rect x="90" y="60" width="220" height="80" rx="16" fill="#f8f3ea" stroke="#e6d7bb" />
                <path d="M110 100h180" stroke="#d4b06a" strokeWidth="1" opacity=".5" />
              </svg>
            </div>
            <div className="cloth-info" data-reveal>
              <span className="label" style={{ color: "var(--champagne)" }}>Also from {product.brand}</span>
              <h2 id="cloth-title">{cloth.name}</h2>
              <div className="price">{clothPrice.replace(" CAD", "")}<small>CAD</small></div>
              <p className="lede">{cloth.description}</p>
              <BuyBox max={cloth.maxQuantity} item="cloth" label="Order the cloth" />
              <div className="accordion">
                <details>
                  <summary>Details</summary>
                  <dl className="specs">
                    {cloth.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
                <details>
                  <summary>Preorder &amp; refunds</summary>
                  <p>{cloth.disclaimer} {cloth.refundPolicy}</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section className="faq" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <h2 id="faq-title" className="section-title">Questions</h2>
            <div className="faq-list" data-reveal>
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
              <h4>Money-back guarantee</h4>
              <ul><li>Not satisfied? We&apos;ll refund you. Preorders can be refunded any time before we make your brush.</li></ul>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="#shop">The Refresh Brush</a></li>
                <li><a href="#cloth">{cloth.name}</a></li>
                <li><a href="#gift">Gifting</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4>Customer support</h4>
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
      <ScrollEffects />
    </>
  );
}
