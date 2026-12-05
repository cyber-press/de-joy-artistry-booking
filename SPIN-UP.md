# Spin-Up Guide — PressCreates Booking & Store Template

This repo is a reusable template for service businesses that take booking
requests and sell products: nail techs and beauty salons (`industry: "nails"`)
and private chefs, meal prep and catering (`industry: "chef"`). The live demo
is DE_JOY ARTISTRY on Render. Everything a new client needs is below.

## The one-file rule

`src/config.ts` is the only file you edit for a standard spin:

- `industry` — `"nails"` or `"chef"` (drives the whole booking flow: steps,
  packages, options, wording, and the starter catalogue)
- `brandName`, `brandShort`, `brandSuffix` — the client's brand
- `ownerName` — the person customers chat with (used across the site copy)
- `businessType`, `city`, `country` — titles and footer
- `whatsappNumber` (digits only, with country code) and `whatsappDisplay`
- `theme` — the brand palette (applied at startup; keep the `:root` defaults
  in `src/styles.css` in sync so first paint matches)

Booking requests end as a WhatsApp message to that number. No online payment
is taken for bookings; the owner confirms personally. That is the product.

## Spin steps, in order

1. **Copy the repo** into a new repo for the client (GitHub → use as template
   or duplicate). Never spin two clients off one repo.
2. **Edit `src/config.ts`** (brand, owner, WhatsApp, industry, palette).
3. **Update `index.html`**: page title, meta description, Open Graph tags and
   the JSON-LD block (name, business type, telephone). This file is static
   and cannot read the config.
4. **Rewrite the home and services copy** in `src/main.tsx` for the client
   (hero, standards, experience sections). Brand name, owner and palette are
   already config-driven; the prose is the demo's and must be rewritten.
5. **Set the catalogue.** The live catalogue is seeded by
   `server/schema.sql` (the INSERT INTO products block) and afterwards
   managed in the admin. Edit the seed to the client's products, or leave the
   starter catalogue and replace products in the admin after setup. Product
   photos: use the client's own photos. The demo's remote editorial images
   are placeholders, not licensed assets.
6. **Create the backend on Render** (per client, in the client's own
   workspace where possible):
   - PostgreSQL database (free tier expires after 30 days; use a paid
     instance for anything a client depends on).
   - One free Render database per workspace: if the workspace already has
     one, use a free Neon project instead (sign in with GitHub, region US
     East, direct connection string, and set `DATABASE_SSL=true` instead of
     `false`). The chef demo runs this way and its Neon database has no
     expiry.
   - Web service from the client's repo (Docker). Environment:
     `NODE_ENV=production`, `DATABASE_URL` (internal URL),
     `DATABASE_SSL=false`, `DATABASE_POOL_SIZE=10`,
     `UPLOAD_DIR=/var/data/uploads`, `SETUP_TOKEN` (generate a strong one,
     keep it in the service's Environment tab only).
   - Optional: `PAYSTACK_SECRET_KEY` / `FLUTTERWAVE_SECRET_KEY` when the
     client is ready for card payments. Without keys, checkout completes by
     manual bank transfer, which matches the review-first model.
7. **Owner setup.** Open the site, go to `/admin`, and complete the one-time
   owner account form with the SETUP_TOKEN and the owner's email and a
   15+ character password. Then set the store name, announcement, contact
   email, WhatsApp and bank transfer instructions in Admin → Settings.
8. **Domain.** Add the client's domain in Render → web service → Settings →
   Custom Domains, then create the DNS records Render shows at the client's
   registrar (CNAME for `www`; CNAME at `@` where supported, otherwise an A
   record to the IP Render gives). Wait for "Verified" and the certificate
   before announcing the address.
9. **Go-live checks.** As a signed-out visitor: home, services, booking flow
   end to end (the WhatsApp message must show the client's brand, the right
   step labels and the owner's number), store, one product page, checkout by
   bank transfer, order tracking with the reference, and the admin login.

## Industry presets

- **nails** — steps: Service, Shape, Length, Design, Date, Details. Colour
  swatches on the design step. Starter catalogue: press-ons and nail care.
- **chef** — steps: Package, Guests, Style, Menu, Date, Details. The finish
  step becomes Dietary needs. Starter catalogue: meal plans, trays,
  experiences, desserts.

To add an industry, add a preset object in `src/config.ts` with the same
shape and point `booking` at it. Nothing else changes.

## Known limits (tell the client up front)

- Free Render web services sleep when idle (first load can take ~1 minute)
  and have no persistent disk: photos uploaded in the admin do not survive
  restarts on the free plan. Paid instances fix both.
- Free Render databases are deleted 30 days after creation.
- Render allows only one free Postgres database per workspace; a second spin
  uses Neon (free, no expiry shown).
- Sit-down restaurant features are NOT in this template yet: table
  reservations with time slots and party size, menu modifiers, and delivery
  windows are separate add-on modules.
- Bookings create no server-side record by design; the record is the
  WhatsApp conversation. Orders from the store are recorded in the admin.

## Reservations (chef preset)

The chef preset includes a `reservations` block in `src/config.ts` (dining-room image, time slots, seating, occasions). When present, the Book page gains a "Reserve a table" tab: a sub-page at `/book?view=reservations` with date, time-slot chips, party size, seating and occasion, ending in a WhatsApp reservation request the owner confirms personally. It is a request flow, not live table inventory: there is no seating chart or instant confirmation. The header's Reservations link (chef only) points at that tab. Its design follows the platform pattern (OpenTable/Resy/Tock): photo-led header, date and party size in one essentials bar, meal-grouped time buttons, date and a prime time prefilled, and a no-payment trust line beside the send button.
