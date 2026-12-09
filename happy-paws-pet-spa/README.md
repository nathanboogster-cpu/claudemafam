# Happy Paws Pet Spa — Website

Site for Happy Paws Pet Spa, a woman-owned dog and cat grooming salon at
5131 Florida Ave S #6, Lakeland, FL 33813 (owner Laura Schulhofer;
happypawsspa.com). Built with Next.js (App Router), TypeScript and Tailwind
CSS on the same skeleton as the I Love Dogs app: same page anatomy, schema
builders, metadata helper, click tracking and QA script. It is a **separate,
standalone app** with its own Vercel project.

## Deploying as its own Vercel project (owner approval required)

1. In Vercel (Tongfluence team), create a **new project** from this repository.
2. Set **Root Directory** to `happy-paws-pet-spa`. Framework preset: Next.js.
3. Check the preview URL, then attach `happypawsspa.com` (canonical, no www)
   and `www.happypawsspa.com` (redirect to the bare domain).
4. **DNS is on hold until Nathaniel approves the switch.** Tongfluence has
   GoDaddy "Products & Domains" delegate access (granted on the 2026-12-08
   onboarding call). Laura also owns `happypaws.net`; point it at the same
   project as a redirect once live.
5. Optional, for the click report: add Upstash for Redis (Storage tab) and set
   `ANALYTICS_REPORT_SECRET`, then open `/analytics-report?key=<secret>`.

Never deploy this app into another client's Vercel project. Add the folder to
`scripts/vercel-ignore-root.sh` (done) and to the table in the root CLAUDE.md
once the Vercel project exists.

## Local development and QA

```bash
cd happy-paws-pet-spa
npm install
npm run build && npx next start -p 3100
QA_BASE=http://localhost:3100 npm run qa
```

Fonts (Inter, Playfair Display, Montserrat) are self-hosted from `app/fonts`,
so builds make no requests to Google Fonts.

## Where the facts come from

Every fact is in `lib/site-data.ts`:

- **Onboarding form** (GoHighLevel, 2026-12-07): services, the seven towns
  after Lakeland, hours Tue–Sat 8–5, booking by call or text, "show prices",
  20 photos.
- **Old site, happypawsspa.com:** the Pricing page (updated 2026-09-14) is the
  source of every price; the Services page lists what every haircut includes.
  The old URLs `/`, `/services/`, `/pricing/` and `/contact/` are kept.
- **Google Business Profile** (manager access): name, address exactly as on
  Google, phone, 4.6 rating from 311 reviews, women-owned, review topics (cat
  grooming, Yorkie cuts, lion cuts, senior dogs).
- **Sales and onboarding calls (Fathom, 2026-12-07 and 2026-12-08):** keep the
  yellow-and-white look; real grooming photos; a page per service and per
  town, including Tampa; Laura grooms very old dogs and dogs other salons
  turned away when she can handle them; cats too.

Not on the site because nothing verifies it: founding year, staff names,
awards, certifications (the NDGAA / National Cat Groomers badges on the old
site say nothing about what they certify), guarantees, review quotes.

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Targets "dog grooming Lakeland FL": hero with Call + Text, starting prices, services, what every haircut includes, senior dogs, process, trust, areas, FAQ |
| `/services/` | Hub for the 11 service pages (`/services/<slug>/`) |
| `/pricing/` | Full price list from the old Pricing page, with anchors per group |
| `/dog-grooming-<town>-fl/` | Mulberry, Bartow, Plant City, Auburndale, Winter Haven, Haines City, Tampa |
| `/service-area/` | Hub with a drive-time table |
| `/gallery/`, `/about/`, `/faq/`, `/contact/`, `/blog/` | Supporting pages; 9 blog posts, one per town plus two service guides |
| `/llms.txt` | Plain-text summary for AI assistants |

Town drive times are Google Maps directions to the salon looked up on
2026-12-08 in the evening; daytime traffic is slower, and every page says
times vary. Haines City (~42 min) and Tampa (~36 min late evening, longer at
rush hour) are over the usual 30-minute rule; they have pages because Laura
listed them on the form and asked for Tampa on the sales call.

## Photos

`public/images/*.jpg`: Laura's 20 onboarding-form photos, resized to 1600px
and re-encoded (EXIF/GPS stripped). Alt text in `lib/site-data.ts` describes
only what is visible; breeds are named only where the coat makes them obvious.
Groomers in three photos are not named. Logo: `public/images/logo.png` from
the old site (200×83, the only copy available; ask Laura for a larger one).

## Needs owner input before launch

1. **Hours.** Form and old site say Tue–Sat 8–5; Google changed the profile to
   8–4. Confirm, then fix whichever is wrong.
2. **Prices.** The form said "show the prices I listed" but listed none; the
   site uses the old Pricing page. Confirm they're current.
3. A larger logo file.
4. Whether to mention "serving Lakeland since 2012" (said on the call, not
   confirmed).
