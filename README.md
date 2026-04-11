# Software Landing Template

Reusable Next.js template for project release websites that:

- explains the project
- highlights that the software is open source
- links to the public GitHub repository
- offers a paid Stripe checkout on the website
- still points people to the free public GitHub release

## What is included

- Next.js App Router site
- config-driven landing page content in `lib/site-config.ts`
- Stripe Checkout session route in `app/api/checkout/route.ts`
- success and cancel pages
- Stripe webhook fulfillment route in `app/api/stripe/webhook/route.ts`
- optional download email delivery through Resend

## Template behavior

This template is intentionally built around an open-source-first model:

- users can pay on the website for a smoother support-and-download flow
- users can also get the same release for free from GitHub
- the success page can start a configured direct download automatically after payment through `/download`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the example env file:

```bash
cp .env.example .env.local
```

3. Add your Stripe keys to `.env.local`.

4. Configure at least one direct download URL in `.env.local`.

5. Update `lib/site-config.ts` with:

- project name
- tagline and description
- public repo URL
- GitHub release URL
- license
- optional content sections

6. Start the site:

```bash
npm run dev
```

## Pricing

The default paid download price is `$3 USD`.

Change it with:

```env
NEXT_PUBLIC_DOWNLOAD_PRICE_USD=3
```

## Themes

Set the default landing page theme with:

```env
SITE_THEME=neon-editorial
```

Hide the in-page theme switcher with:

```env
SHOW_THEME_SWITCHER=false
```

## Stripe notes

- `STRIPE_SECRET_KEY` is required for website checkout.
- `STRIPE_WEBHOOK_SECRET` is required for webhook verification.
- `DOWNLOAD_URL_DEFAULT` enables direct download after payment for any platform.
- `DOWNLOAD_URL_MACOS`, `DOWNLOAD_URL_WINDOWS`, and `DOWNLOAD_URL_LINUX` are optional platform-specific overrides.
- `RESEND_API_KEY` and `DOWNLOAD_EMAIL_FROM` are optional, but together they enable a follow-up email that sends the public download link after successful payment.
- Without the optional email provider, users still get the immediate success-page auto-download and fallback link.

If no direct download URL is configured for the detected platform, the success page falls back to the public release page instead of attempting an automatic download.

The landing page now checks the visitor platform before checkout. If the paid flow is not configured for that platform, the paid button is disabled and the checkout API also rejects payment attempts as a server-side backstop.

## Files to customize first

- `lib/site-config.ts`
- `.env.local`
- `app/page.tsx` if you want to reshape the layout or sections

## Routes

- `/` landing page
- `/download` platform-aware direct-download redirect
- `/success` post-checkout success page
- `/cancel` post-checkout cancel page
- `/api/checkout` Stripe Checkout session creator
- `/api/stripe/webhook` Stripe webhook endpoint
