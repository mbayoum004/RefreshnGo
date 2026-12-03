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
  name: "The Refresh Comb", // working name, change if you have one
  tagline: "Dry, detangle, and get on with your day.",
  description:
    "A wide-tooth comb wrapped in a soft microfibre towel sleeve. As you comb, the sleeve soaks up water, so your hair dries faster after the gym shower without rough towel-rubbing.",

  // Price in the smallest currency unit (cents). 1500 = $15.00.
  priceCents: 1500,
  currency: "cad",
  maxQuantity: 10,

  // Put your photos in /public and list them here. The first one is the hero.
  images: [
    { src: "/comb-counter.jpg", alt: "The Refresh Comb on a white counter: black wide teeth rising out of a grey microfibre towel sleeve", width: 1448, height: 1086 },
    { src: "/handbag.jpg", alt: "A hand slipping the Refresh Comb into a beige handbag", width: 1448, height: 1086 },
    { src: "/comb-side.jpg", alt: "The Refresh Comb from the side, showing the black handle and the grey microfibre sleeve", width: 1448, height: 1086 },
    { src: "/comb-shelf.jpg", alt: "The Refresh Comb resting on a bathroom counter", width: 1448, height: 1086 },
  ],

  // Short facts shown under the buy button.
  details: [
    { label: "Sleeve", value: "Microfibre towel" },
    { label: "Comb", value: "Wide-tooth" },
    { label: "Guarantee", value: "Money back" },
  ],

  features: [
    {
      title: "Gym bag sized",
      body: "Light and slim enough to live in your bag, so post-workout hair is handled before you leave the locker room.",
    },
    {
      title: "Towel and comb in one",
      body: "The microfibre sleeve draws water out as the wide teeth work through knots. One step instead of two.",
    },
    {
      title: "Ready to give",
      body: "Add a gift note at checkout and we'll tuck it in with the order.",
    },
  ],

  // Preorder and guarantee wording. Shown on the product page, in the FAQ,
  // on the Stripe checkout page, and on the order confirmation page.
  disclaimer:
    "This is a preorder: your comb is made after you order, and we'll email you when it ships.",
  guarantee:
    "Not satisfied? We offer a money-back guarantee.",
  refundPolicy:
    "Because this is a preorder and we haven't made your comb yet, we're flexible: if you change your mind, just email us and we'll refund you. And if you're not satisfied once it arrives, our money-back guarantee has you covered.",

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
