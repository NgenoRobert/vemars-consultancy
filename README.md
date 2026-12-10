# Vemars Consultancy website

A mobile-first Next.js App Router website for Vemars Consultancy, styled with Tailwind CSS.

## Run locally

1. Install Node.js 18.17 or later.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Next.js.

The WhatsApp links and enquiry form open a prefilled message to Vemars at +254 788 888 496.

## Consultation enquiries

The form sends requests to `info@vemarsconsultancy.co.ke` through Resend. Configure these environment variables locally and in Vercel:

- `RESEND_API_KEY` — a Resend API key
- `RESEND_FROM_EMAIL` — a sender address on a domain verified with Resend, for example `Vemars Consultancy <website@vemarsconsultancy.co.ke>`

Copy `.env.example` to `.env.local` for local development. Set the same variables in the Vercel project's environment settings for production. The form offers WhatsApp and email fallbacks if delivery is unavailable. Do not commit API keys.

## Website analytics

The site includes Vercel Web Analytics. Enable Web Analytics in the Vercel project dashboard to see page views and visitors. Custom events track successful consultation requests and WhatsApp clicks without sending form details to analytics.

## Available commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve a production build
- `npm run lint` — run Next.js ESLint checks

The enquiry form sends submissions to the firm through Resend; it does not store submissions in a website database.
