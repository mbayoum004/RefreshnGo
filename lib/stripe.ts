import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;

/** Server-side Stripe client. Never import this from a client component. */
export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set. See README.md.");
  }
  client ??= new Stripe(key, { appInfo: { name: "shop" } });
  return client;
}

/** The public URL of the site, used for Stripe redirect URLs. */
export function siteUrl(fallbackOrigin: string): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL || // set automatically by Netlify
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "");
  return (fromEnv || fallbackOrigin).replace(/\/$/, "");
}
