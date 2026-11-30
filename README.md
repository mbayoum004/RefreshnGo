# Refresh and Go: shop site

A one-product storefront for **The Refresh Comb**, built with Next.js and Stripe Checkout.

- Customers pay on Stripe's hosted checkout page. Card details never touch this site.
- The Stripe secret key lives only on the server, in environment variables.
- The price comes from the server, so nobody can change it from their browser.
- Stripe tells the site about paid orders through a signed webhook, and the site checks the signature.
- The "made to order, production starts about 2 weeks after you order" notice appears on the product page, in the FAQ, on Stripe's checkout page, and on the thank-you page.

## Change the product, price and copy

Everything lives in **`lib/product.ts`**: brand, product name, price (in cents, currently `1500` = $15.00 CAD), description, details, FAQ, shipping countries and contact email. Search that file for `PLACEHOLDER` and fill in what's left:

- Return policy
- Delivery time after shipping
- Contact email (currently `hello@example.com`)

Photos go in `public/`. Add them to the `images` list in `lib/product.ts`; the first one is the main photo.

Styling is in `app/globals.css`. The colours are defined at the top of the file.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
cp .env.example .env.local   # then paste your Stripe test keys into .env.local
npm run dev                  # opens on http://localhost:3000
```

To test the webhook locally, install the [Stripe CLI](https://docs.stripe.com/stripe-cli) and run:

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

It prints a `whsec_...` secret. Put it in `.env.local` as `STRIPE_WEBHOOK_SECRET` and restart `npm run dev`.

Test card: `4242 4242 4242 4242`, any future date, any CVC, any postal code.

## Set up Stripe

1. Create an account at [dashboard.stripe.com](https://dashboard.stripe.com) and choose **Canada** as the country.
2. Go to **Developers → API keys**. Copy the **Secret key** (`sk_test_...` while testing). This is `STRIPE_SECRET_KEY`. Never paste it into any file that gets committed.
3. In **Settings → Payment methods**, turn on Apple Pay and Google Pay if you want them.
4. In **Settings → Public details**, set your business name, support email and statement descriptor. These show on checkout and on customers' bank statements.
5. Optional: under **Settings → Checkout and Payment Links**, add your terms of service and refund policy links.
6. Optional: if you'd rather manage the price in Stripe, create a product with a one-time price in **Product catalog**, copy its `price_...` ID, and set it as `STRIPE_PRICE_ID`. The site then charges that price instead of the one in `lib/product.ts` (keep both the same so the page shows the right number).

Shipping fees: Checkout currently collects a Canadian shipping address but charges no shipping. To charge shipping, create a shipping rate in **Product catalog → Shipping rates** and add `shipping_options: [{ shipping_rate: "shr_..." }]` in `app/api/checkout/route.ts`.

Sales tax: to have Stripe add GST/HST at checkout, set up [Stripe Tax](https://dashboard.stripe.com/tax) (your business address, plus a registration for each province you collect in), then set `STRIPE_AUTOMATIC_TAX=true` in Netlify and redeploy. The $15 price is before tax. Leave it `false` until Tax is set up, or checkout will fail.

## Hosting: why Netlify

The site needs a small server part (to create Stripe checkouts and receive webhooks), so GitHub Pages can't run it; Pages only serves static files. Netlify's free plan runs it, allows commercial use, deploys automatically every time you push to GitHub, and makes adding your own domain easy. (Vercel works just as well technically, but its free Hobby plan is for non-commercial use only, so a shop would need its $20/month Pro plan.)

## Deploy to Netlify (about 10 minutes)

1. Sign in at [netlify.com](https://app.netlify.com) with GitHub.
2. Click **Add new site → Import an existing project → GitHub**, and pick `RefreshnGo`. Netlify detects Next.js; leave the build settings as they are.
3. Before deploying, open **Add environment variables** and add:
   - `STRIPE_SECRET_KEY`: your Stripe secret key
   - `NEXT_PUBLIC_SITE_URL`: your site address, e.g. `https://refreshngo.netlify.app` (update it when you add your domain)
   - `STRIPE_WEBHOOK_SECRET`: leave for now, you'll add it in step 5
4. Click **Deploy**. Netlify gives you a `something.netlify.app` address; you can rename it under **Site configuration → Change site name**.
5. In Stripe, go to **Developers → Webhooks → Add endpoint**:
   - Endpoint URL: `https://YOUR-SITE/api/webhook`
   - Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`
   - Copy the **Signing secret** (`whsec_...`), add it in Netlify under **Site configuration → Environment variables** as `STRIPE_WEBHOOK_SECRET`, then redeploy (**Deploys → Trigger deploy → Deploy site**).
6. Place a test order with the 4242 card and check that it appears in Stripe under **Payments**.

From then on, every push to the `main` branch on GitHub redeploys the site automatically.

## Add your own domain

1. Buy a domain from any registrar (Namecheap, Porkbun, Cloudflare, or Netlify itself). A `.ca` or `.com` usually costs $15–25 CAD a year.
2. In Netlify, open **Domain management → Add a domain** and enter it.
3. Either let Netlify manage DNS (it shows four nameservers; paste them into your registrar's nameserver settings), or keep your registrar's DNS and add the records Netlify shows you. Netlify sets up HTTPS on its own once DNS is working, usually within an hour.
4. Update `NEXT_PUBLIC_SITE_URL` in Netlify to the new address and redeploy.
5. In Stripe, edit the webhook endpoint URL to use the new domain. The signing secret stays the same.

## Going live

When you're ready to take real money, activate your Stripe account, switch the dashboard out of test mode, and repeat steps 3 and 5 of the deploy section with the **live** key (`sk_live_...`) and a new live webhook secret. Then redeploy.

## Where orders show up

Every paid order is in the Stripe dashboard under **Payments**, with the shipping address, phone and gift note. The webhook in `app/api/webhook/route.ts` also logs each paid order (visible in Netlify under **Logs → Functions**). If you later want an automatic email or a spreadsheet row per order, that's the place to add it.

## Security checklist

- Keep `.env.local` out of git (it's already in `.gitignore`).
- Only ever put the **secret** key in Netlify's environment variables, never in code.
- If a key ever leaks, roll it in Stripe under **Developers → API keys**.
