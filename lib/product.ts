/**
 * Everything about the shop lives here. Edit this file to change the
 * product name, price, copy and photos. Values marked PLACEHOLDER are
 * stand-ins and must be replaced before launch.
 *
 * The price shown on the site and the price charged by Stripe both come
 * from this file (or from STRIPE_PRICE_ID if you set it), so the browser
 * can never change what a customer pays.
 */
export const product = {
  brand: "Refresh and Go",
  name: "The Refresh Brush", // working name, change if you have one
  tagline: "The defrizzing hairbrush that smooths frizz on the go.",
  description:
    "A hairbrush made to defrizz. Brush it through and it smooths frizz and flyaways, so your hair looks put together wherever the day takes you.",

  // Price in the smallest currency unit (cents). 1500 = $15.00.
  priceCents: 1500,
  currency: "cad",
  maxQuantity: 10,

  // Put your photos in /public and list them here. The first one is the hero.
  images: [
    { src: "/comb-counter.jpg", alt: "The Refresh Brush on a white counter: a defrizzing hairbrush with black bristles and a grey head", width: 1448, height: 1086 },
    { src: "/comb-side.jpg", alt: "The Refresh Brush from the side, showing its black handle", width: 1448, height: 1086 },
    { src: "/comb-shelf.jpg", alt: "The Refresh Brush resting on a bathroom counter", width: 1448, height: 1086 },
  ],

  // Before and after photos for the "Real results" section.
  results: {
    before: { src: "/results-before.webp", alt: "Before: frizzy, flyaway hair", width: 960, height: 1200 },
    after: { src: "/results-after.webp", alt: "After brushing with the Refresh Brush: smooth, glossy waves", width: 960, height: 1200 },
  },

  // The video section appears on the site once src is set.
  // Put the MP4 in /public and set src to its path, e.g. "/refresh-brush.mp4".
  video: {
    src: "/refresh-brush.mp4",
    poster: "/refresh-brush-poster.webp",
    caption: "See the Refresh Brush in action.",
  },

  // Short facts shown under the buy button.
  details: [
    { label: "Type", value: "Defrizzing hairbrush" },
    { label: "Handle", value: "Matte black" },
    { label: "Guarantee", value: "Money back" },
  ],

  features: [
    {
      title: "Bag sized",
      body: "Light and slim enough to live in your bag, so frizz is handled wherever you are.",
    },
    {
      title: "Defrizz in a few strokes",
      body: "Brush it through to smooth frizz and flyaways. No heat, no plugs, no fuss.",
    },
    {
      title: "Ready to give",
      body: "Add a gift note at checkout and we'll tuck it in with the order.",
    },
  ],

  // Preorder and guarantee wording. Shown on the product page, in the FAQ,
  // on the Stripe checkout page, and on the order confirmation page.
  disclaimer:
    "This is a preorder: your brush is made after you order, and we'll email you when it ships.",
  guarantee:
    "Not satisfied? We offer a money-back guarantee.",
  refundPolicy:
    "Because this is a preorder and we haven't made your brush yet, we're flexible: if you change your mind, just email us and we'll refund you. And if you're not satisfied once it arrives, our money-back guarantee has you covered.",

  shipping: {
    // ISO country codes Stripe Checkout will accept shipping addresses for.
    countries: ["CA"] as const, // add "US" etc. to ship further
    note: "We'll send tracking by email as soon as it's on its way.",
  },

  faq: [
    {
      q: "When will my order arrive?",
      a: "", // filled from the disclaimer below
    },
    {
      q: "Can I send it as a gift?",
      a: "Yes. Enter the recipient's address as the shipping address and add a gift note at checkout. The note goes in the package; prices don't.",
    },
    {
      q: "What's your return policy?",
      a: "", // filled from refundPolicy below
    },
    {
      q: "How do I reach customer support?",
      a: "", // filled from contactEmail below
    },
    {
      q: "Is checkout secure?",
      a: "Payments are handled by Stripe. Your card details go straight to Stripe and never touch our servers.",
    },
  ],

  contactEmail: "hello@example.com", // PLACEHOLDER
};

export function formatPrice(cents: number, currency = product.currency) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100) + " " + currency.toUpperCase();
}

export function faqWithDisclaimer() {
  const filled: Record<string, string> = {
    "When will my order arrive?": `${product.disclaimer} ${product.shipping.note}`,
    "What's your return policy?": product.refundPolicy,
    "How do I reach customer support?": `Email ${product.contactEmail} with your order email and we'll get back to you, usually within a day. We're happy to help with order changes, refunds or anything else.`,
  };
  return product.faq.map((f) => (filled[f.q] ? { ...f, a: filled[f.q] } : f));
}

/**
 * The second product: a microfibre cloth, sold on its own with its own
 * buy section and Stripe checkout. Edit its name, price and copy here.
 * Preorder, guarantee and refund wording is shared with the brush above.
 */
export const cloth = {
  name: "The Refresh Cloth", // working name, change if you have one
  tagline: "Soft microfibre, made to travel.",
  description:
    "A soft, quick-drying microfibre cloth. Gentle on hair and light enough to fold into your bag next to your brush.",

  // Price in the smallest currency unit (cents). 500 = $5.00.
  priceCents: 500,
  maxQuantity: 10,

  details: [
    { label: "Material", value: "Microfibre" },
    { label: "Guarantee", value: "Money back" },
  ],

  disclaimer:
    "This is a preorder: we'll email you when your cloth ships.",
  refundPolicy:
    "Because this is a preorder, we're flexible: if you change your mind before it ships, just email us and we'll refund you. And if you're not satisfied once it arrives, our money-back guarantee has you covered.",
};

/** What the checkout can sell. The browser picks one of these keys; the server sets the price. */
export const shopItems = {
  brush: { name: product.name, priceCents: product.priceCents, maxQuantity: product.maxQuantity, disclaimer: product.disclaimer },
  cloth: { name: cloth.name, priceCents: cloth.priceCents, maxQuantity: cloth.maxQuantity, disclaimer: cloth.disclaimer },
} as const;

export type ShopItem = keyof typeof shopItems;

export function isShopItem(value: unknown): value is ShopItem {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(shopItems, value);
}
