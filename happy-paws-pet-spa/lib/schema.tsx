import {
  business,
  canonicalUrl,
  catPrices,
  dogPriceGroups,
  extras,
  hours,
  PATHS,
  serviceAreas,
  servicePath,
  services,
  SITE_URL,
  type Faq,
  type PriceRow,
  type Service,
} from "./site-data";
import { photoList, type Photo } from "./photos";

// NOTE: no AggregateRating or Review schema anywhere on this site. Google does
// not show stars for ratings a local business publishes about itself, and its
// review-snippet rules treat self-published ratings as ineligible. The Google
// rating is shown as dated, visible text only.

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// "<" is escaped so no string from site-data can close the script tag early.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const lakeland = { "@type": "City", name: "Lakeland, FL" } as const;

// Lakeland plus every town that has its own page, so the structured data
// matches the pages that exist.
const areaServed = [
  lakeland,
  ...serviceAreas.map((a) => ({ "@type": "City" as const, name: `${a.city}, ${a.state}` })),
];

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: business.addressLine1,
    addressLocality: business.addressCity,
    addressRegion: business.addressState,
    postalCode: business.addressZip,
    addressCountry: "US",
  };
}

const offer = (row: PriceRow, prefix = "") => ({
  "@type": "Offer",
  name: `${prefix}${row.label}${row.examples ? ` (${row.examples})` : ""}`,
  priceCurrency: "USD",
  priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice: row.from },
});

/** Every listed starting price, grouped the way the Pricing page groups them. */
export function offerCatalog() {
  return {
    "@type": "OfferCatalog",
    name: "Grooming services and starting prices",
    itemListElement: [
      ...dogPriceGroups.map((g) => ({
        "@type": "OfferCatalog",
        name: `Dog ${g.name.toLowerCase()}`,
        itemListElement: g.rows.map((r) => offer(r)),
      })),
      { "@type": "OfferCatalog", name: "Cat grooming", itemListElement: catPrices.map((r) => offer(r)) },
      { "@type": "OfferCatalog", name: "Add-ons and extras", itemListElement: extras.map((r) => offer(r)) },
    ],
  };
}

// The business entity. Emitted on every page from the site layout, with the
// same @id, so every Service and article can point back to it.
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "PetGroomer",
    "@id": BUSINESS_ID,
    name: business.name,
    alternateName: business.shortName,
    url: `${SITE_URL}/`,
    telephone: business.phoneE164,
    email: business.email,
    description:
      "Women-owned dog and cat grooming salon on South Florida Avenue in south Lakeland, FL. Full dog grooms, breed haircuts, doodle and poodle grooming, puppy grooming, cat baths, lion cuts and cat haircuts.",
    address: postalAddress(),
    hasMap: business.mapsUrl,
    image: photoList.slice(0, 6).map((p) => canonicalUrl(p.src)),
    logo: canonicalUrl(business.logo),
    priceRange: "$35-$200",
    currenciesAccepted: "USD",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: hours.filter((h) => h.open).map((h) => h.day),
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed,
    knowsAbout: [
      "Dog grooming",
      "Cat grooming",
      "Lion cuts for cats",
      "Doodle grooming",
      "Poodle grooming",
      "Puppy grooming",
      "Breed haircuts",
      "Dematting",
      "De-shedding",
    ],
    hasOfferCatalog: offerCatalog(),
    sameAs: [business.mapsUrl, business.facebookUrl, business.instagramUrl],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: business.phoneE164,
      contactType: "reservations",
      areaServed: "US",
      availableLanguage: "English",
    },
  };
}

// Google reads WebSite data on the home page to choose the site name shown
// above the URL in results.
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: business.name,
    alternateName: business.shortName,
    url: `${SITE_URL}/`,
    inLanguage: "en-US",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

const priceRowsOf = (service: Service) =>
  service.sections.flatMap((s) => (s.kind === "prices" ? s.rows : []));

/** A service page. Pass `city` on a town page to scope it to that town. */
export function serviceSchema(service: Service, opts: { path?: string; city?: string } = {}) {
  const rows = priceRowsOf(service);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(opts.path ?? servicePath(service.slug))}#service`,
    serviceType: service.name,
    name: opts.city ? `${service.name} near ${opts.city}, FL` : `${service.name} in Lakeland, FL`,
    description: service.schemaDescription,
    url: canonicalUrl(opts.path ?? servicePath(service.slug)),
    provider: { "@id": BUSINESS_ID },
    areaServed: opts.city ? [{ "@type": "City", name: `${opts.city}, FL` }] : areaServed,
    audience: { "@type": "Audience", audienceType: service.slug === "cat-grooming" ? "Cat owners" : "Dog owners" },
    ...(rows.length > 0 && {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: Math.min(...rows.map((r) => r.from)),
        offerCount: rows.length,
        offers: rows.map((r) => offer(r)),
      },
    }),
  };
}

/** The Pricing page: one Service per main service, each with its offers. */
export function pricingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Grooming prices at Happy Paws Pet Spa",
    url: canonicalUrl(PATHS.pricing),
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: canonicalUrl(servicePath(s.slug)),
    })),
  };
}

export function blogPostingSchema(opts: {
  path: string;
  headline: string;
  description: string;
  image: Photo;
  datePublished: string;
  dateModified?: string;
  about?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl(opts.path)}#article`,
    headline: opts.headline,
    description: opts.description,
    image: { "@type": "ImageObject", url: canonicalUrl(opts.image.src), width: opts.image.w, height: opts.image.h },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    url: canonicalUrl(opts.path),
    mainEntityOfPage: canonicalUrl(opts.path),
    inLanguage: "en-US",
    isAccessibleForFree: true,
    author: { "@id": BUSINESS_ID },
    publisher: { "@id": BUSINESS_ID },
    isPartOf: { "@id": WEBSITE_ID },
    contentLocation: lakeland,
    ...(opts.about && { about: opts.about }),
  };
}

export function imageGallerySchema(photos: Photo[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Dog and cat grooming photos from Happy Paws Pet Spa",
    url: canonicalUrl(PATHS.gallery),
    about: { "@id": BUSINESS_ID },
    image: photos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: canonicalUrl(p.src),
      caption: p.alt,
      width: p.w,
      height: p.h,
      contentLocation: lakeland,
    })),
  };
}

/** About and Contact pages point at the same business entity. */
export function profilePageSchema(type: "AboutPage" | "ContactPage", path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url: canonicalUrl(path),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    mainEntity: { "@id": BUSINESS_ID },
  };
}
