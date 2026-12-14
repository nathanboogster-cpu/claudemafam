import { business, hoursSchema, serviceAreas, SITE_URL } from "./site-data";

// Every town with its own service-area page — kept as real Schema.org
// City entries so structured data matches the pages actually on the site.
const areaServedSchema = serviceAreas.map((a) => ({
  "@type": "City" as const,
  name: `${a.city}, ${a.state}`,
}));

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(qa: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qa.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// NOTE: No AggregateRating/Review schema is added anywhere on this site.
// No current, confirmed star rating or review count was supplied for this
// build (public estimates conflict and go stale), so nothing is injected
// as review/rating structured data. Live reviews are linked out to Google
// as visible page content only — see the Reviews page.

function addressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: business.addressLine1,
    addressLocality: business.addressCity,
    addressRegion: business.addressState,
    postalCode: business.addressZip,
    addressCountry: "US",
  };
}

// Google reads WebSite structured data on the home page to pick the site name
// shown above the URL in search results.
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: business.name,
    alternateName: business.shortName,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

export function localBusinessSchema(pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "PetGroomer",
    "@id": `${SITE_URL}/#business`,
    name: business.name,
    // People search both spellings ("sittin pretty" and "sitting pretty").
    alternateName: [business.shortName, "Sitting Pretty Pet Grooming"],
    url: pageUrl,
    telephone: business.phoneDisplay,
    address: addressSchema(),
    hasMap: business.mapsUrl,
    image: `${SITE_URL}${business.logo}`,
    logo: `${SITE_URL}${business.logo}`,
    description:
      "Full-service, cage-free dog and cat grooming salon in Funkstown, MD with over 40 years of grooming experience, trusted by local veterinarians and serving pet owners throughout the Hagerstown and Halfway area.",
    openingHoursSpecification: hoursSchema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: areaServedSchema,
    sameAs: [business.facebookUrl],
  };
}

export function blogPostingSchema(opts: {
  pageUrl: string;
  headline: string;
  description: string;
  imageUrl: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.headline,
    description: opts.description,
    image: opts.imageUrl,
    datePublished: opts.datePublished,
    dateModified: opts.datePublished,
    url: opts.pageUrl,
    mainEntityOfPage: opts.pageUrl,
    author: {
      "@type": "Organization",
      name: business.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: business.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${business.logo}`,
      },
    },
  };
}

export function serviceSchema(opts: { pageUrl: string; name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: opts.pageUrl,
    areaServed: areaServedSchema,
    provider: {
      "@type": "PetGroomer",
      name: business.name,
      telephone: business.phoneDisplay,
      address: addressSchema(),
    },
  };
}
