# Catering Service & Event Management Website

A production-ready Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion website for a **Catering Service and Event Management Business**, featuring an editorial dark aesthetic inspired by Le Borrel's visual atmosphere—reimagined natively for Indian & multi-cuisine hospitality.

> **Launch Checklist:** Replace placeholder business contact details in `.env.local`, replace stock photography references in `lib/images.ts` (or `/public/images/`), and replace placeholder testimonial/team slots with verified content before publishing.

---

## Key Features

- **Three Live Colour Themes (CSS Variables + Theme Switcher)**
  - **Midnight Orchid (Primary):** `#17121D`, `#39243A`, `#B99AC4`, `#C98B68`, `#F4EEE7`
  - **Berry Afterglow:** `#241923`, `#D48AA4`, `#E9C4CB`, `#F0B18D`, `#F7F0EB`
  - **Cocoa & Champagne:** `#241C17`, `#C59A76`, `#E6BF91`, `#E8DFCA`, `#F7F1E8`
- **8 Dedicated Pages**
  1. `/` — Home (Full-screen hero, 6 image-led services, story interlude, 6 signature catering showcases, filterable portfolio + lightbox, Why Choose Us, clearly labelled testimonial placeholders, Instagram showcase, final CTA)
  2. `/about` — About Us (Story, core values, leadership bio placeholders)
  3. `/services` — Services (Detailed breakdown of Wedding Catering, Event Management, Corporate Events, Birthday Celebrations, Private Parties, and Outdoor Catering + FAQ)
  4. `/menus` — Catering Menus (Interactive South Indian, North Indian & Multi-Cuisine menu explorer + 6 dining formats)
  5. `/event-management` — Event Management (Wedding, corporate, and private orchestration + 4-phase process)
  6. `/gallery` — Event & Culinary Gallery (Category filters + keyboard-accessible Lightbox modal + video reel placeholder)
  7. `/packages` — Customisable Packages (4 flexible package directions without fake pricing + FAQs)
  8. `/contact` — Contact & Quotation (9-field validated enquiry form, WhatsApp handoff, Google Maps embed, Instagram, FAQs)
- **Enquiry & Conversion System**
  - Floating WhatsApp contact button (`NEXT_PUBLIC_WHATSAPP_NUMBER`)
  - Validated quotation form (`POST /api/enquiry`) with optional Supabase persistence and instant WhatsApp summary handoff
  - SEO metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, and `prefers-reduced-motion` support

---

## Local Installation

Requirements: **Node.js 20.9+** and **npm**.

```bash
cd catering-event-studio
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

---

## Environment Variables

Configure `.env.local` (locally) and **Project Settings → Environment Variables** (on Vercel):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_BUSINESS_NAME` | Registered business name displayed in header, footer, and SEO titles |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number in international digits only (e.g. `9198XXXXXXXX`) |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Formatted phone number shown on Contact and Footer |
| `NEXT_PUBLIC_EMAIL` | Official business enquiry email address |
| `NEXT_PUBLIC_CITY` | Primary city / service region |
| `NEXT_PUBLIC_ADDRESS` | Studio / kitchen street address |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Full Instagram profile URL |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | Instagram `@handle` |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Google Maps Share → Embed a map `src` URL |
| `NEXT_PUBLIC_SITE_URL` | Production canonical domain (e.g. `https://yourdomain.com`) |
| `NEXT_PUBLIC_SUPABASE_URL` | *(Optional)* Supabase project URL for storing enquiries |
| `SUPABASE_SERVICE_ROLE_KEY` | *(Optional)* Supabase service role key (server-side only, never exposed to client) |

### Optional Supabase Table Schema

If you enable Supabase persistence in `/api/enquiry`, create an `enquiries` table:

```sql
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  phone text not null,
  email text not null,
  event_category text not null,
  event_date date not null,
  event_location text not null,
  guest_count text not null,
  catering_requirements text not null,
  additional_message text
);
```

---

## Replacing Stock Photography

All image URLs are centralised in [`lib/images.ts`](lib/images.ts).

1. Compress approved business photographs to `.webp` or `.jpg`.
2. Save them inside `public/images/` (e.g., `public/images/wedding-hero.webp`).
3. Update the corresponding `src` and `alt` entries in `lib/images.ts` (e.g., `src: '/images/wedding-hero.webp'`), and remove the `label` stock notice once replaced.

---

## Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## GitHub & Vercel Deployment (with Custom Domain & HTTPS)

1. **Push to GitHub**
   - Commit the `catering-event-studio` project to a GitHub repository.
2. **Import into Vercel**
   - Log in to [Vercel](https://vercel.com), click **Add New → Project**, and import your GitHub repository.
   - If the repository root is the parent folder containing `catering-event-studio/`, set **Root Directory** to `catering-event-studio`. Otherwise keep `./`.
   - Framework Preset is automatically detected as **Next.js**.
3. **Set Production Environment Variables**
   - Under **Settings → Environment Variables**, add all variables from `.env.example` for **Production** (and Preview if desired).
4. **Automatic Deployments**
   - Every push to your `main` branch automatically triggers a production build and deployment on Vercel; pull requests generate isolated preview URLs.
5. **Attach Your Custom Domain (HTTPS)**
   - Go to **Settings → Domains**, add your separately purchased domain (e.g. `yourdomain.com` and `www.yourdomain.com`).
   - Update your domain registrar's DNS records (`A` / `CNAME`) as instructed by Vercel.
   - Vercel automatically provisions and renews **SSL/TLS (HTTPS)** certificates once DNS propagates.
