import { business, faqs, hours, photos, serviceAreas, SITE_URL } from "./site-data";

// NOTE: No AggregateRating or Review markup. Google ignores self-served
// review markup for LocalBusiness, and no review has been cleared for reuse.
// The rating is shown as plain text, linked to the live Google reviews.

const BUSINESS_ID = `${SITE_URL}/#business`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: business.addressLine1,
  addressLocality: business.addressCity,
  addressRegion: business.addressState,
  postalCode: business.addressZip,
  addressCountry: "US",
} as const;

function cities(names: readonly string[]) {
  return names.map((name) => ({ "@type": "City", name: `${name}, FL` }));
}

// Google reads WebSite structured data on the home page to pick the site name
// shown above the URL in search results.
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: business.name,
    url: `${SITE_URL}/`,
    publisher: { "@id": BUSINESS_ID },
  };
}

export function localBusinessSchema() {
  const images = Object.values(photos)
    .slice(0, 3)
    .map((p) => `${SITE_URL}${p.src}`);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: business.name,
    description: "Dog and cat grooming salon in Lakeland, FL: full grooms, baths, cat haircuts, dematting, nail trims and non-anesthetic dental cleaning.",
    url: `${SITE_URL}/`,
    telephone: business.phoneE164,
    email: business.email,
    priceRange: "$$",
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: business.geo.latitude, longitude: business.geo.longitude },
    hasMap: business.mapsLinkQuery,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: hours.schemaDays,
        opens: hours.opens,
        closes: hours.closes,
      },
    ],
    logo: `${SITE_URL}/images/logo.png`,
    ...(images.length ? { image: images } : {}),
    areaServed: cities(serviceAreas),
    knowsAbout: ["Dog grooming", "Cat grooming", "Doodle grooming", "Senior dog grooming", "Pet dematting"],
    sameAs: [business.socials.facebook, business.socials.instagram],
  };
}

export function serviceSchema(opts: {
  pageUrl: string;
  name: string;
  description: string;
  areaServed?: readonly string[];
  offers?: readonly { label: string; price: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: opts.pageUrl,
    areaServed: cities(opts.areaServed ?? serviceAreas),
    provider: { "@id": BUSINESS_ID },
    ...(opts.offers && opts.offers.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: opts.name,
            itemListElement: opts.offers
              .map((o) => ({ o, min: Number((o.price.match(/\d+/) ?? [])[0]) }))
              .filter(({ min }) => Number.isFinite(min) && min > 0)
              .map(({ o, min }) => ({
                "@type": "Offer",
                name: o.label,
                priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice: min },
              })),
          },
        }
      : {}),
  };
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

export function faqSchema(qa: readonly { question: string; answer: string }[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qa.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(opts: { pageUrl: string; title: string; description: string; datePublished: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: opts.pageUrl,
    mainEntityOfPage: opts.pageUrl,
    datePublished: opts.datePublished,
    image: `${SITE_URL}/images/og-image.jpg`,
    author: { "@type": "Organization", name: business.name, url: `${SITE_URL}/` },
    publisher: { "@id": BUSINESS_ID },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
