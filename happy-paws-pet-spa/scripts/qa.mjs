// Pre-launch QA for the Happy Paws Pet Spa site. Run against a production build:
//
//   npm run build && npx next start -p 3460 &
//   QA_BASE=http://localhost:3460 npm run qa
//
// Every page in the sitemap is opened in a real browser and checked for the
// SEO skeleton (title, description, one H1, canonical, share image, schema),
// honest structured data (FAQ schema equals visible text, no rating schema),
// internal links (none broken, none orphaned, all with a trailing slash),
// conversion (a call link in the first phone screen) and layout (no sideways
// scroll at 320, 390 and 1280px). Exits non-zero on any failure.
import { chromium } from "playwright";

const BASE = (process.env.QA_BASE ?? "http://localhost:3460").replace(/\/$/, "");
const SITE = "https://www.happypawsspa.com";
const TEL = "tel:+18636444223";
// The main line is a landline. Texts go to the salon's text number only.
const SMS = "sms:+18633936530";
// Vercel Analytics serves its script at /_vercel/insights/* on Vercel only.
const VERCEL_ONLY = /\/_vercel\//;
// Claims the site must never make until Laura confirms them in writing.
const BANNED = [/years? in business/i, /\baward/i, /guarantee/i, /\bcertified\b/i, /licensed and insured/i, /\b#1\b/, /best groomer/i, /\bNDGAA\b/i, /% off/i, /(?<![-\w])free\b/i];

const failures = [];
const fail = (page, msg) => failures.push(`${page}  ${msg}`);

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const PAGES = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
if (PAGES.length < 25) fail("sitemap", `only ${PAGES.length} URLs`);
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) if (!m[1].startsWith(SITE) || !m[1].endsWith("/")) fail("sitemap", `bad URL ${m[1]}`);

const robots = await (await fetch(`${BASE}/robots.txt`)).text();
for (const need of [`Sitemap: ${SITE}/sitemap.xml`, "GPTBot", "ClaudeBot", "PerplexityBot", "OAI-SearchBot", "Disallow: /analytics-report"]) {
  if (!robots.includes(need)) fail("robots.txt", `missing "${need}"`);
}
if (/Disallow: \/\s*$/m.test(robots)) fail("robots.txt", "blocks the whole site");

const llms = await fetch(`${BASE}/llms.txt`);
if (llms.status !== 200 || !(await llms.text()).includes("(863) 644-4223")) fail("llms.txt", "missing or without the phone number");

const missing = await fetch(`${BASE}/no-such-page/`);
if (missing.status !== 404) fail("/no-such-page/", `status ${missing.status}, expected 404`);
if (!/noindex/.test(await missing.text())) fail("/no-such-page/", "404 page is not noindex");

const report = await fetch(`${BASE}/analytics-report`);
if (!/noindex/.test(await report.text())) fail("/analytics-report", "not noindex");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
const page = await ctx.newPage();
const titles = new Map();
const descriptions = new Map();
const linkedFrom = new Map(PAGES.map((p) => [p, new Set()]));
const allLinks = new Set();

for (const path of PAGES) {
  const errors = [];
  const onConsole = (m) => m.type() === "error" && !VERCEL_ONLY.test(m.text()) && !/404 \(Not Found\)|ERR_|google/i.test(m.text()) && errors.push(m.text());
  page.on("console", onConsole);
  const res = await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  if (res.status() !== 200) fail(path, `status ${res.status()}`);

  const d = await page.evaluate(() => {
    const meta = (sel) => document.querySelector(sel)?.getAttribute("content") ?? "";
    const main = document.querySelector("main") ?? document.body;
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
      ogUrl: meta('meta[property="og:url"]'),
      ogImage: meta('meta[property="og:image"]'),
      ogTitle: meta('meta[property="og:title"]'),
      twitterCard: meta('meta[name="twitter:card"]'),
      robots: meta('meta[name="robots"]'),
      lang: document.documentElement.lang,
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
      // textContent, not innerText: closed <details> answers are in the HTML.
      text: document.body.textContent.replace(/\s+/g, " "),
      mainText: main.innerText,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
      // The photo strip repeats its photos once for the loop; the repeat is
      // hidden from assistive tech and carries empty alt text on purpose.
      imgsNoAlt: [...document.querySelectorAll("img")].filter((i) => !i.alt && !i.closest('[aria-hidden="true"]')).map((i) => i.src),
      telFirstScreen: [...document.querySelectorAll('a[href^="tel:"]')].some((a) => {
        const r = a.getBoundingClientRect();
        return r.width > 0 && r.top >= 0 && r.bottom <= window.innerHeight;
      }),
      tels: [...document.querySelectorAll('a[href^="tel:"]')].map((a) => ({ href: a.getAttribute("href"), track: a.getAttribute("data-track"), loc: a.getAttribute("data-loc") })),
      smsLinks: [...document.querySelectorAll('a[href^="sms:"]')].map((a) => a.getAttribute("href")),
      bodyText: document.body.innerText,
      eagerImages: document.querySelectorAll('img[loading="eager"]').length,
    };
  });
  page.off("console", onConsole);
  if (errors.length) fail(path, `console errors: ${errors.slice(0, 2).join(" | ")}`);

  const url = SITE + path;
  if (!d.title) fail(path, "no title");
  if (d.title.length > 60) fail(path, `title is ${d.title.length} chars: ${d.title}`);
  if (titles.has(d.title)) fail(path, `title duplicates ${titles.get(d.title)}`);
  titles.set(d.title, path);
  if (d.description.length < 70 || d.description.length > 160) fail(path, `description is ${d.description.length} chars`);
  if (descriptions.has(d.description)) fail(path, `description duplicates ${descriptions.get(d.description)}`);
  descriptions.set(d.description, path);
  if (d.h1.length !== 1) fail(path, `${d.h1.length} H1s`);
  if (d.canonical !== url) fail(path, `canonical is ${d.canonical}`);
  if (d.ogUrl !== url) fail(path, `og:url is ${d.ogUrl}`);
  if (!d.ogImage.startsWith(SITE)) fail(path, `og:image is "${d.ogImage}"`);
  if (d.ogTitle !== d.title) fail(path, "og:title differs from the title");
  if (d.twitterCard !== "summary_large_image") fail(path, "no large twitter card");
  if (/noindex/.test(d.robots)) fail(path, "is noindex");
  if (d.lang !== "en") fail(path, "html lang is not en");
  if (d.imgsNoAlt.length) fail(path, `${d.imgsNoAlt.length} images without alt text`);
  if (!d.telFirstScreen) fail(path, "no call link in the first phone screen");
  for (const t of d.tels) {
    if (t.href !== TEL) fail(path, `wrong tel link ${t.href}`);
    if (t.track !== "hp_call_click" || !t.loc) fail(path, `untracked tel link (${t.loc})`);
  }
  if (!d.smsLinks.length) fail(path, "no text link");
  for (const href of d.smsLinks) if (href !== SMS) fail(path, `wrong sms link ${href}`);
  if (/text(ing)?( us)?( at| to)? \(863\) 644-4223/i.test(d.bodyText)) fail(path, "tells people to text the landline");
  if (/\$70\b/.test(d.bodyText)) fail(path, "still shows the old $70 small groom price");
  for (const re of BANNED) if (re.test(d.mainText)) fail(path, `banned claim: ${re}`);

  // Structured data
  const types = [];
  const nodes = [];
  for (const raw of d.jsonld) {
    try {
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk);
        if (n && typeof n === "object") {
          if (n["@type"]) types.push(...[].concat(n["@type"]));
          nodes.push(n);
          Object.values(n).forEach(walk);
        }
      };
      walk(JSON.parse(raw));
    } catch {
      fail(path, "JSON-LD does not parse");
    }
  }
  for (const need of ["PetGroomer", "WebSite"]) if (!types.includes(need)) fail(path, `no ${need} schema`);
  if (path !== "/" && !types.includes("BreadcrumbList")) fail(path, "no BreadcrumbList schema");
  for (const banned of ["AggregateRating", "Review"]) if (types.includes(banned)) fail(path, `${banned} schema is not allowed`);
  if (path.startsWith("/services/") && path !== "/services/" && !types.includes("Service")) fail(path, "no Service schema");
  if (path.startsWith("/service-areas/") && path !== "/service-areas/" && !types.includes("Service")) fail(path, "no Service schema");
  if (path.startsWith("/blog/") && path !== "/blog/" && !types.includes("BlogPosting")) fail(path, "no BlogPosting schema");
  if (types.filter((t) => t === "FAQPage").length > 1) fail(path, "more than one FAQPage");
  for (const n of nodes.filter((x) => x["@type"] === "Question")) {
    const norm = (s) => s.replace(/\s+/g, " ").trim();
    if (!d.text.includes(norm(n.name))) fail(path, `FAQ question not visible: ${n.name}`);
    if (!d.text.includes(norm(n.acceptedAnswer.text))) fail(path, `FAQ answer not visible: ${n.name}`);
  }

  // Links
  for (const href of d.links) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const clean = href.split("#")[0];
    if (!clean) continue;
    if (!clean.endsWith("/") && !/\.[a-z0-9]+$/i.test(clean)) fail(path, `internal link without a trailing slash: ${href}`);
    allLinks.add(clean);
    if (clean !== path && linkedFrom.has(clean)) linkedFrom.get(clean).add(path);
  }

  // Layout
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) fail(path, `scrolls sideways by ${overflow}px at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
}

for (const [target, sources] of linkedFrom) {
  // Legal pages are linked from the footer on every page; everything else
  // needs links from the body of at least two other pages.
  if (sources.size < 2) fail(target, `orphan: linked from ${sources.size} other pages`);
}
for (const href of allLinks) {
  const res = await fetch(BASE + href, { redirect: "manual" });
  if (res.status !== 200) fail(href, `internal link returns ${res.status}`);
}

await browser.close();

console.log(`Checked ${PAGES.length} pages and ${allLinks.size} internal links.`);
if (failures.length) {
  console.log(`\n${failures.length} FAILURES`);
  for (const f of failures) console.log(" - " + f);
  process.exit(1);
}
console.log("All checks passed.");
