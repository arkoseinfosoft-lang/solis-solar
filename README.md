# Solis Solar — one-page website

A single-page, highly animated site for a premium solar company. Five nav
items (Home, Why Solar, Solutions, Process, Get Quote) all scroll within
one page. Built with React + Vite + Tailwind v4 + Framer Motion, with
Razorpay checkout wired in for a paid "site assessment" booking.

## Run locally

```bash
npm install
npm run dev
```

Open the printed localhost URL. The payment button will show a "not
configured" message locally until you add Razorpay keys (see below) —
everything else works with no setup.

## Payment gateway (Razorpay)

The **"Reserve your site assessment"** card on the Get Quote section
charges a ₹999 booking fee through Razorpay Checkout.

1. Create a free account at https://dashboard.razorpay.com and grab your
   **Key ID** and **Key Secret** (Settings → API Keys). Test-mode keys
   work fine for trying the flow end to end.
2. Locally, copy `.env.example` to `.env` and fill in both values.
3. On Vercel, add the same two variables under
   **Project → Settings → Environment Variables**:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
4. Redeploy. The two serverless functions in `/api` handle order
   creation (`/api/create-order`) and signature verification
   (`/api/verify-payment`) — your secret key never touches the browser.

Until those variables are set, the button will show a friendly inline
message instead of crashing, so the rest of the site is always safe to
demo or deploy.

### Optional: forward leads to n8n

If you set `VITE_LEAD_WEBHOOK_URL` (locally in `.env`, or on Vercel), the
"Send Enquiry" form will also POST its data as JSON to that URL — handy
if you want to pipe leads into an n8n workflow, CRM, or WhatsApp
automation.

## Deploy to Vercel

1. Push this project to a GitHub repo.
2. In Vercel: **New Project → Import** the repo. Framework preset
   "Vite" is auto-detected (also pinned in `vercel.json`), no build
   settings need changing.
3. Add the environment variables above before your first deploy (or
   add them after and redeploy once).
4. Deploy. That's it — `npm run build` outputs to `dist/`, and the two
   files in `/api` are automatically picked up as serverless functions.

## What to customise before going live

- `src/data/content.js` — all copy: stats, benefits, solutions, process
  steps, testimonials, FAQs.
- Brand name "Solis", tagline, colors and phone/email in
  `src/components/Navbar.jsx`, `Hero.jsx` and `Footer.jsx`.
- Colors/fonts live as design tokens in `src/index.css` under `@theme`.
- Booking fee amount: `BOOKING_FEE_INR` in `src/components/Contact.jsx`.
- The illustration in the hero and the sun-arc scroll animation are
  built with CSS/SVG only (no stock photos), so there's nothing to
  license or swap unless you want to add real installation photos —
  drop images into `src/assets/` and reference them where you like.

## Tech notes

- Tailwind v4 is wired in via `@tailwindcss/vite` (no separate
  `tailwind.config.js` needed — tokens live in `src/index.css`).
- Smooth scrolling: native CSS `scroll-behavior: smooth` plus
  `scrollIntoView` on nav clicks; `prefers-reduced-motion` is respected
  throughout.
- The gold dot that travels down the right edge of the page
  (`SunArc.jsx`) is driven by Framer Motion's `useScroll`, mapped to
  overall page scroll progress — it's hidden below the `md` breakpoint
  to keep mobile clean.
