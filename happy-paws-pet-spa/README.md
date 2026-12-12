# Happy Paws Pet Spa: website

Production site for Happy Paws Pet Spa, a dog and cat grooming salon at
5131 Florida Ave S #6, Lakeland, FL 33813 (owner: Laura Schulhofer). Built
with Next.js (App Router), TypeScript and Tailwind CSS. It is a standalone
app in this monorepo with its own Vercel project.

The site replaces the WordPress site on happypawsspa.com. The old site's four
URLs (`/`, `/services/`, `/pricing/`, `/contact/`) all exist here under the
same paths, so nothing Google has indexed needs a redirect.

## Running it

```bash
cd happy-paws-pet-spa
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint
```

QA (needs Playwright, which the cloud environment has pre-installed):

```bash
npm run build && npx next start -p 3460 &
QA_BASE=http://localhost:3460 npm run qa
```

`scripts/qa.mjs` opens every page in the sitemap and fails on: a title over
60 characters or a duplicate, a description outside 70 to 160 characters or a
duplicate, anything but one H1, a wrong canonical or og:url, a missing share
image, missing PetGroomer / WebSite / BreadcrumbList / Service / BlogPosting
schema, any AggregateRating or Review schema, FAQ schema that differs from
the visible text, an untracked or wrong phone link, no call link in the first
phone screen, a banned claim, an image without alt text, a broken or
slash-less internal link, an orphan page, or sideways scroll at 320, 390 or
1280px.

## Where things live

- `lib/site-data.ts`: every business fact (name, address, phone, hours,
  prices, services, towns, FAQs, navigation). Change a fact here and every
  page, the schema, the sitemap and `/llms.txt` follow.
- `lib/blog-data.ts`: blog posts as data.
- `lib/photos.ts`: the 20 real client photos Laura sent, with alt text.
- `lib/metadata.ts`, `lib/fit-title.ts`: page titles, descriptions,
  canonicals and share tags.
- `lib/schema.tsx`: JSON-LD (PetGroomer, WebSite, Service, BreadcrumbList,
  FAQPage, BlogPosting, ImageGallery).
- `lib/track.ts`, `components/ConversionTracking.tsx`, `app/api/track`,
  `lib/analytics-store.ts`, `app/analytics-report`: click tracking.
- `components/`: header, footer, sticky phone bar and the page sections.
  The visual pieces are `PriceFinder`, `PriceBars`, `MatScale`, `AreaMap`,
  `HoursWeek`, `GroomRhythm`, `GoogleRating`, `PhotoMarquee` and `PlayClip`.
- `app/(site)/`: one folder per page.

## SEO, AEO and GEO: what is built in

The skeleton is the union of what the other client sites in this repo
already do, plus three additions for AI search.

**Search (SEO)**
- One page per search intent: four service pages, a pricing page, five town
  pages, plus about, reviews, gallery, FAQ, contact and a blog.
- Every page has its own title (60 characters or fewer), description (160 or
  fewer), self-referencing canonical, og:url and a 1200x630 share image.
- One H1 per page, written as service + place.
- URLs end in a slash everywhere; the bare domain 301s to `www`.
- `PetGroomer` and `WebSite` schema on every page; `Service` (with prices) on
  service and town pages; `BreadcrumbList` below the home page; `FAQPage`
  built from the same strings as the visible answers; `BlogPosting` with
  dates; `ImageGallery` on the gallery.
- No `AggregateRating` or `Review` schema. Google does not show stars for
  ratings a business publishes about itself, and marking them up is against
  its guidelines. The rating is shown as text with the date it was read.
- Town pages are written per town (own intro, route, focus, questions) and
  link to live Google directions rather than quoting an unchecked drive time.
- Internal links: the home page links to every service and town; service
  pages list their related posts; posts link back to their service; no page
  has fewer than two inbound links.
- `sitemap.xml` with image entries and a hand-set last-modified date
  (`SITE_UPDATED` in `app/sitemap.ts`; bump it when copy changes).
- Fonts are self-hosted, the stylesheet is inlined, photos are AVIF/WebP,
  and the page works with JavaScript off.

**Answer engines (AEO)**
- Each key page opens with a "Quick answer": the question in a heading and
  the answer in two or three sentences that name the business, the place and
  the price. This is the passage featured snippets and AI overviews lift.
- Prices are real HTML tables, FAQs are real `<details>` in the HTML.
- `max-snippet:-1` and `max-image-preview:large` so Google may quote in full.

**AI assistants (GEO)**
- `robots.txt` names the AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User,
  ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User,
  Google-Extended, Applebot-Extended, CCBot) and allows them.
- `/llms.txt` gives an assistant the facts, prices and page list in one
  request, generated from `lib/site-data.ts`.
- Facts are stated the same way on every page (name, address, phone, hours),
  which is what assistants cross-check against the Google listing.

**Conversion**
- Call and Text buttons in the first screen of every page, a sticky Call /
  Text bar on phones, and a call button in the header.
- Every phone, text, directions and email link carries `data-track` and
  `data-loc`; clicks go to Vercel Analytics, `window.dataLayer` and the
  site's own Redis counter. The report is at
  `/analytics-report?key=<ANALYTICS_REPORT_SECRET>`.

## The video clips

The three short loops (`public/videos/`) are the ones from Laura's previous
site, shown the same way it showed them, inside a small window frame:

| Clip | Page | Source |
|---|---|---|
| `golden-retriever-playing-fetch` | Home | `Video-1.m4v` on the old site; origin not recorded |
| `puppy-playing-on-beach` | Services | Pexels video 2716 |
| `doodle-carried-after-groom` | Pricing | Pexels video 2796078 |

They are stock clips, not Laura's customers, so the site never describes
them as her clients. Each was re-encoded to a silent 960x540 MP4 of about
1 MB. Only the poster image loads with the page; the video is fetched when
it scrolls into view, pauses when it scrolls away, has a pause button, and
does not autoplay for visitors who ask for reduced motion. To use real
salon footage instead, drop a new MP4 and a WebP poster with the same file
names into `public/videos/`, or add an entry to `clips` in
`components/PlayClip.tsx`.

## Confirm with Laura before launch

1. **Prices.** All prices are copied from the Pricing page of her old site.
   Two were inconsistent there: flea pill ($8–16, $10–20 and $9/$18 all
   appear; the site uses $9 small / $18 large) and dematting ($5+ and $10+;
   the site uses $10+).
2. **Towns.** Bartow, Auburndale, Mulberry, Winter Haven and Plant City have
   pages. Haines City and Tampa were on her form but are well over half an
   hour away; add them to `serviceAreas` only if she says customers come
   from there.
3. **Drive times.** None are published. To add one, read it off Google Maps
   from the town to the salon and set `driveMinutes` on that town.
4. **Badges.** The NDGAA and National Cat Groomers logos from the old site
   are left off until she says what they certify and that they are current.
5. **Puppy visit and vaccines.** The puppy page describes a first groom in
   general terms. Confirm what her puppy visit includes and her vaccine rule.
6. **About page.** It states only what is verified (owner name, address,
   what the salon does). Her own story, how long she has been grooming and
   who is on the team can be added once she supplies them.
7. **Reviews.** `reviews` in `lib/site-data.ts` is empty, so the site shows
   the Google rating (4.6 from 311, read 2026-12-08) and links to Google.
   Paste real five-star reviews there word for word (first name and last
   initial, month and year) and the review cards appear on the Reviews,
   service and town pages. Never paraphrase or invent one.
8. **Map position.** The schema has no latitude/longitude because none has
   been verified. Add `geo` in `lib/schema.tsx` from the Google listing.

## Launch checklist

1. **Create the Vercel project** from this repo with Root Directory
   `happy-paws-pet-spa` (framework: Next.js). The repo's `vercel.json` here
   already skips builds when the folder is unchanged and on `claude/*`
   branches.
2. **Environment variables** in that project:
   - `KV_REST_API_URL` and `KV_REST_API_TOKEN` (add Upstash for Redis from
     the project's Storage tab) for the click counter.
   - `ANALYTICS_REPORT_SECRET`: any long random string, for the report URL.
   - `LEAD_WEBHOOK_URL`: a GoHighLevel inbound webhook that receives the
     contact form. Until it is set, the form opens the visitor's email app
     with the message filled in, so nothing is lost.
   - `NEXT_PUBLIC_SITE_URL` is not needed; it defaults to
     `https://www.happypawsspa.com`.
3. **Domain.** Add `www.happypawsspa.com` and `happypawsspa.com` to the
   project and point DNS at Vercel. Then add the project's
   `<name>.vercel.app` alias to the host list in `next.config.ts` so the
   Vercel address 301s to the real domain.
4. **Search Console.** Verify the `sc-domain:happypawsspa.com` property by
   DNS, add the agency service account, and submit
   `https://www.happypawsspa.com/sitemap.xml`. The site is already listed in
   `scripts/gsc-index-check.mjs`.
5. **Google Business Profile.** Set the website link to
   `https://www.happypawsspa.com/` and make sure the name, address, phone
   and hours match `lib/site-data.ts` exactly.
6. Run the QA script against the live URL: `QA_BASE=https://www.happypawsspa.com npm run qa`.
