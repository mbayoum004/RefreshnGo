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

/** The shop's public address, used for Stripe's return links and product images. */
export const PRODUCTION_URL = "https://refreshngo.me";

/**
 * Where Stripe sends customers back to. Local development returns to
 * localhost; everywhere else uses the real domain, so a stale Netlify
 * setting can't send customers to an old address.
 */
export function siteUrl(requestOrigin: string): string {
  const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(requestOrigin);
  return isLocal ? requestOrigin : PRODUCTION_URL;
}
