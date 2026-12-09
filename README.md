# Vemars Consultancy website

A mobile-first Next.js App Router website for Vemars Consultancy, styled with Tailwind CSS.

## Run locally

1. Install Node.js 18.17 or later.
2. Run `npm install`.
3. Optionally copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` to Vemars' WhatsApp number in international format (digits only, including the 254 country code).
4. Run `npm run dev` and open the local URL printed by Next.js.

Without a configured WhatsApp number, the contact form and WhatsApp button open WhatsApp with a prefilled message so the visitor can select a recipient.

## Available commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve a production build
- `npm run lint` — run Next.js ESLint checks

The enquiry form prepares a WhatsApp message; it does not store or transmit submissions to a backend.
