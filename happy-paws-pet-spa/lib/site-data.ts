// Central, single source of truth for every verified Happy Paws Pet Spa fact
// used across the site. Sources, all checked 2026-12-08:
// - Laura Schulhofer's onboarding form (2026-12-07): services, towns, hours,
//   booking by call or text, "show the prices", 20 photos.
// - happypawsspa.com: Pricing page (updated 2026-09-14, the newest source for
//   prices), Services page (what every haircut includes), Contact page.
// - The Google Business Profile (Tongfluence has manager access): name,
//   address, phone, category, 4.6 rating from 311 reviews, women-owned.
// - Laura on the sales call (2026-12-07): she grooms very old dogs and dogs
//   other salons have turned away when she can handle them; cats too.
// Do not add an unverified fact: no founding year, staff names, awards,
// certifications (the NDGAA / National Cat Groomers badges on the old site
// say nothing about what they certify), "guarantees" or medical claims.

const RAW_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://happypawsspa.com").replace(/\/+$/, "");
export const SITE_URL = RAW_SITE_URL.replace(/^https?:\/\/www\.happypawsspa\.com$/i, "https://happypawsspa.com");

export const business = {
  name: "Happy Paws Pet Spa",
  shortName: "Happy Paws",
  owner: "Laura Schulhofer",
  phoneDisplay: "(863) 644-4223",
  phoneHref: "tel:+18636444223",
  smsHref: "sms:+18636444223",
  phoneE164: "+18636444223",
  email: "info@happypawsspa.com",
  // Address exactly as on the Google Business Profile, for NAP consistency.
  addressLine1: "5131 Florida Ave S #6",
  addressCity: "Lakeland",
  addressState: "FL",
  addressZip: "33813",
  addressFull: "5131 Florida Ave S #6, Lakeland, FL 33813",
  geo: { latitude: 27.971888, longitude: -81.9628785 },
  mapsLinkQuery:
    "https://www.google.com/maps/search/?api=1&query=Happy%20Paws%20Pet%20Spa%2C%205131%20Florida%20Ave%20S%20%236%2C%20Lakeland%2C%20FL%2033813",
  reviewsLink: "https://search.google.com/local/reviews?placeid=ChIJiaccw1c53YgRtpMlwO9TvCg",
  googleRating: "4.6",
  googleReviewCount: "300+",
  socials: {
    facebook: "https://www.facebook.com/pages/Happy-Paws-%20Pet-Spa/164527726907321",
    instagram: "https://www.instagram.com/happy_paws_pet_spa/",
  },
} as const;

// Onboarding form and the Contact page agree: Tuesday to Saturday, 8 to 5.
export const hours = {
  short: "Tue–Sat 8am–5pm",
  long: "Tuesday to Saturday, 8:00 AM to 5:00 PM. Closed Sunday and Monday.",
  rows: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
    { day: "Thursday", time: "8:00 AM – 5:00 PM" },
    { day: "Friday", time: "8:00 AM – 5:00 PM" },
    { day: "Saturday", time: "8:00 AM – 5:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  schemaDays: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "08:00",
  closes: "17:00",
} as const;

export type NavItem = { label: string; href: string };

// /services/, /pricing/ and /contact/ are the old WordPress URLs and are kept
// as they are, so the site keeps what Google has already indexed.
export const PATHS = {
  home: "/",
  services: "/services/",
  pricing: "/pricing/",
  serviceArea: "/service-area/",
  about: "/about/",
  faq: "/faq/",
  contact: "/contact/",
  gallery: "/gallery/",
  blog: "/blog/",
} as const;

// ---------------------------------------------------------------------------
// Prices, exactly as on the old site's Pricing page (2026-09-14). The page
// calls them estimates that depend on breed, behavior and coat condition.
// ---------------------------------------------------------------------------
export const priceNote =
  "All prices are estimates. They depend on breed, size, behavior and coat condition, and we quote the exact price once we see your pet.";

export type PriceRow = { label: string; example?: string; price: string };
export type PriceGroup = { id: string; title: string; intro: string; rows: PriceRow[] };

export const priceGroups: PriceGroup[] = [
  {
    id: "full-grooming",
    title: "Full Grooming",
    intro:
      "Everything in a bath and brush or a face, feet and tail, plus a full-body haircut and styling and ear hair pulling. Every haircut also includes ear cleaning, gland expression, nail trimming, foot pad trimming and dematting.",
    rows: [
      { label: "Small breeds", example: "Shih Tzu, Maltese, Yorkie", price: "$70+" },
      { label: "Medium breeds", example: "Cocker Spaniel, Border Collie", price: "$80–90" },
      { label: "Large breeds", example: "Labrador Retriever, hounds", price: "$100+" },
      { label: "Extra-large breeds", example: "Husky, German Shepherd, depending on coat length", price: "$120+" },
      { label: "Doodles and poodles", price: "$130+" },
      { label: "Standard poodles", price: "$135+" },
    ],
  },
  {
    id: "face-feet-tail",
    title: "Face, Feet & Tail",
    intro:
      "For medium- to long-haired breeds: everything in a bath and brush, plus a face, feet and tail trim. The clean face and feet style for poodles and other breeds that usually wear it.",
    rows: [
      { label: "Small breeds", example: "Shih Tzu, Yorkie, Maltese", price: "$75+" },
      { label: "Medium breeds", example: "Cocker Spaniel, Border Collie", price: "$90+" },
      { label: "Large breeds", example: "Golden Retriever, Siberian Husky", price: "$110+" },
      { label: "Extra-large to giant breeds", example: "Great Pyrenees, Newfoundland, Giant Schnauzer", price: "$130+" },
    ],
  },
  {
    id: "bath",
    title: "Bath & Brush",
    intro: "For short-haired breeds: a bath and brush-out, with no haircut.",
    rows: [
      { label: "Small breeds", example: "Jack Russell, Chihuahua", price: "$35" },
      { label: "Medium breeds", example: "Beagle, French Bulldog", price: "$45" },
      { label: "Large breeds", example: "Pit bull, Lab", price: "$55–60" },
      { label: "Extra-large breeds", example: "Rottweiler", price: "$80–90+" },
      { label: "Giant breeds", example: "Great Dane, Mastiff, Cane Corso", price: "$90+" },
      { label: "NAGAYU CO2 spa bath add-on", example: "Any bath, any breed", price: "$5" },
    ],
  },
  {
    id: "cats",
    title: "Cat Grooming",
    intro: "Cats of every breed. For haircuts, matting and temperament are part of the price.",
    rows: [
      { label: "Cat bath", example: "All breeds", price: "$60" },
      { label: "Cat haircut", example: "Long or short hair", price: "$110+" },
      { label: "Brush, sanitary trim and nails (no bath)", price: "$40" },
      { label: "Cat sanitary trim", price: "$15" },
      { label: "Cat nail cap application", price: "$25" },
    ],
  },
  {
    id: "extras",
    title: "Extras & Walk-Ins",
    intro: "Add-ons to any groom, plus walk-in nail trims.",
    rows: [
      { label: "Nail trim (with a groom)", price: "$5" },
      { label: "Nails-only walk-in", example: "Small dogs / large dogs", price: "$20 / $25" },
      { label: "Teeth brushing", price: "$5" },
      { label: "Gentle Dental non-anesthetic dental cleaning", price: "$200" },
      { label: "De-shed brush-out", example: "Depends on size and coat length", price: "$10–20+" },
      { label: "Dematting", example: "Depends on severity and time", price: "$10+" },
      { label: "Specialty shampoo", price: "$5" },
      { label: "Zoom Groom or Express", price: "$20" },
      { label: "Flea pill", example: "Small / large", price: "$9 / $18" },
    ],
  },
];

// What every haircut includes (old site, Services page).
export const haircutIncludes = [
  "Bath and brush",
  "Haircut and styling",
  "Ear cleaning",
  "Gland expression",
  "Nail trimming",
  "Foot pad trimming",
  "Dematting",
] as const;

// ---------------------------------------------------------------------------
// Towns. Laura's onboarding form lists Lakeland first, then these seven. The
// home page targets Lakeland; each other town gets a page. Drive times are
// Google Maps driving directions to 5131 Florida Ave S, looked up 2026-12-08
// in the evening, so daytime traffic will often be slower. Geography lines
// (county, direction) are public facts, not business claims. Every page says
// there is ONE salon, in Lakeland, and never implies grooming at home.
// ---------------------------------------------------------------------------
export const homeCity = "Lakeland";

export const townPages = [
  {
    city: "Mulberry",
    slug: "/dog-grooming-mulberry-fl/",
    miles: "5.5",
    minutes: "10",
    route: "N Church Ave and Florida Ave S",
    intro:
      "Mulberry is just south of Lakeland in Polk County, and our salon on Florida Ave S is one of the closest full-service groomers for Mulberry dogs and cats.",
    angle:
      "At about 10 minutes away, Mulberry is one of the easiest drives to the salon, so a quick bath between haircuts is easy to fit in.",
    extra:
      "Short trips suit nails-only walk-ins too: $20 for small dogs and $25 for large dogs, Tuesday to Saturday.",
    faqs: [
      {
        question: "How far is the salon from Mulberry?",
        answer: "About 5.5 miles, roughly 10 minutes via N Church Ave and Florida Ave S, according to Google Maps. Times vary with traffic.",
      },
      {
        question: "Can I walk in for a nail trim from Mulberry?",
        answer: "Yes. Nails-only walk-ins are $20 for small dogs and $25 for large dogs, Tuesday to Saturday, 8 to 5.",
      },
    ],
  },
  {
    city: "Bartow",
    slug: "/dog-grooming-bartow-fl/",
    miles: "11.8",
    minutes: "19",
    route: "US-98 N and County Road 540A",
    intro:
      "Bartow, the Polk County seat, is south-east of Lakeland, and Bartow dog and cat owners make the short drive to our salon on Florida Ave S.",
    angle:
      "We groom dogs of every size, from small breeds to giant breeds, and cats too, so one salon can take care of the whole household.",
    extra:
      "Full grooms start at $70 for small breeds, and every haircut includes the bath and brush, ear cleaning, gland expression, nails, foot pads and dematting.",
    faqs: [
      {
        question: "How far is the salon from Bartow?",
        answer: "About 11.8 miles, roughly 19 minutes via US-98 N and County Road 540A, according to Google Maps. Times vary with traffic.",
      },
      {
        question: "Do you groom large and giant breeds?",
        answer: "Yes. Baths for extra-large breeds start at $80–90 and giant breeds at $90+. Full grooms for extra-large breeds start at $120+.",
      },
    ],
  },
  {
    city: "Plant City",
    slug: "/dog-grooming-plant-city-fl/",
    miles: "13.3",
    minutes: "18",
    route: "the Polk Parkway (FL-570)",
    intro:
      "Plant City is west of Lakeland, just across the county line in Hillsborough County, and Plant City pet owners reach our salon on Florida Ave S by the Polk Parkway.",
    angle:
      "Doodles and poodles are some of the dogs we groom most. Their coats keep growing, so they need a haircut on a steady routine.",
    extra: "Doodle and poodle grooms start at $130+, and standard poodles at $135+.",
    faqs: [
      {
        question: "How far is the salon from Plant City?",
        answer: "About 13.3 miles, roughly 18 minutes via the Polk Parkway (FL-570), according to Google Maps. Times vary with traffic.",
      },
      {
        question: "How much is a doodle groom?",
        answer: "Doodle and poodle full grooms start at $130+, and standard poodles at $135+. The exact price depends on size, coat condition and behavior.",
      },
    ],
  },
  {
    city: "Auburndale",
    slug: "/dog-grooming-auburndale-fl/",
    miles: "17.0",
    minutes: "24",
    route: "the Polk Parkway (FL-570)",
    intro:
      "Auburndale sits east of Lakeland, between Lakeland and Winter Haven in Polk County, and Auburndale owners bring their dogs and cats to our salon on Florida Ave S.",
    angle:
      "Cat grooming is one of the things people mention most in our Google reviews. Cat baths are $60 and cat haircuts start at $110+.",
    extra:
      "For cats who need less than a full groom, a brush, sanitary trim and nails with no bath is $40.",
    faqs: [
      {
        question: "How far is the salon from Auburndale?",
        answer: "About 17 miles, roughly 24 minutes via the Polk Parkway (FL-570), according to Google Maps. Times vary with traffic.",
      },
      {
        question: "Do you groom cats?",
        answer: "Yes, cats of every breed. A cat bath is $60, a cat haircut starts at $110+, and a brush, sanitary trim and nails with no bath is $40.",
      },
    ],
  },
  {
    city: "Winter Haven",
    slug: "/dog-grooming-winter-haven-fl/",
    miles: "18.0",
    minutes: "28",
    route: "the Polk Parkway (FL-570)",
    intro:
      "Winter Haven, the Chain of Lakes city east of Lakeland in Polk County, is one of the towns whose dog and cat owners come to our salon on Florida Ave S.",
    angle:
      "Older dogs are welcome. We groom very old dogs, and we take our time with them.",
    extra:
      "If your senior dog only needs a freshen-up, a face, feet and tail trim (from $75+ for small breeds) is shorter than a full haircut.",
    faqs: [
      {
        question: "How far is the salon from Winter Haven?",
        answer: "About 18 miles, roughly 28 minutes via the Polk Parkway (FL-570), according to Google Maps. Times vary with traffic.",
      },
      {
        question: "Do you groom senior dogs?",
        answer: "Yes. We groom very old dogs. Tell us about your dog's age and any health issues when you call, so we can plan the groom around them.",
      },
    ],
  },
  {
    city: "Haines City",
    slug: "/dog-grooming-haines-city-fl/",
    miles: "29.6",
    minutes: "42",
    route: "US-17 S and the Polk Parkway (FL-570)",
    intro:
      "Haines City is in north-east Polk County, and Haines City pet owners make the trip to our salon on Florida Ave S in Lakeland.",
    angle:
      "It's one of our longer drives, so a full groom, which takes care of the haircut, nails, ears and glands in one visit, makes the trip worth it.",
    extra:
      "Call or text ahead and we'll give you a time, so you're not waiting around after a 40-minute drive.",
    faqs: [
      {
        question: "How far is the salon from Haines City?",
        answer: "About 29.6 miles, roughly 42 minutes via US-17 S and the Polk Parkway (FL-570), according to Google Maps. Times vary with traffic.",
      },
      {
        question: "Can I book by text?",
        answer: "Yes. Call or text (863) 644-4223 to book. We're open Tuesday to Saturday, 8 to 5.",
      },
    ],
  },
  {
    city: "Tampa",
    slug: "/dog-grooming-tampa-fl/",
    miles: "35",
    minutes: "36",
    route: "I-4 E",
    intro:
      "Tampa is west of Lakeland along I-4 in Hillsborough County. Our salon is in Lakeland, and Tampa pet owners who want a groomer they can stick with make the drive.",
    angle:
      "Doodles, poodles, cats and senior dogs are some of the pets owners bring us from farther away.",
    extra:
      "Late in the evening the drive is about 36 minutes, but at rush hour I-4 can take much longer, so call or text and we'll suggest a drop-off time.",
    faqs: [
      {
        question: "How far is the salon from Tampa?",
        answer: "About 35 miles via I-4 E. Google Maps showed roughly 36 minutes late in the evening; at busy times of day it takes longer.",
      },
      {
        question: "Do you have a location in Tampa?",
        answer: "No. We have one salon, at 5131 Florida Ave S #6 in Lakeland. Every groom happens there.",
      },
    ],
  },
] as const;

export type TownPage = (typeof townPages)[number];

export const serviceAreas = [homeCity, ...townPages.map((t) => t.city)] as const;
export const serviceAreaList = `${serviceAreas.slice(0, -1).join(", ")} and ${serviceAreas[serviceAreas.length - 1]}`;
export const serviceAreaGeneral = "Polk County and the I-4 corridor";

// ---------------------------------------------------------------------------
// Service pages (/services/<slug>/). Every price and inclusion comes from the
// old site's Pricing and Services pages. `photo` is a key in `photos` below.
// ---------------------------------------------------------------------------
export const servicePages = [
  {
    slug: "full-dog-grooming",
    name: "Full Dog Grooming",
    schemaName: "Dog Grooming",
    seoTitle: "Full Dog Grooming in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "Full dog grooming in Lakeland, FL from $70: bath, haircut and styling, ears, glands, nails, foot pads and dematting. Happy Paws Pet Spa. Call (863) 644-4223.",
    hook: "Is your dog's coat long, shaggy or starting to tangle?",
    intro:
      "A full groom is our complete service: a bath and brush, then a full-body haircut and styling. Every haircut also includes ear cleaning, gland expression, nail trimming, foot pad trimming and dematting.",
    included: [...haircutIncludes, "Ear hair pulling"],
    goodToKnow: [
      "Prices start at $70+ for small breeds, $80–90 for medium, $100+ for large and $120+ for extra-large breeds.",
      "Matting and behavior affect the price, so we quote the exact cost once we see your dog.",
      "Tell us the length and style you'd like when you book. Breed cuts are one of the things we do every day.",
    ],
    fromPrice: "$70+",
    priceGroup: "full-grooming",
    guideSlug: "how-often-to-groom-your-dog-bartow",
    photo: "hero",
  },
  {
    slug: "dog-bath",
    name: "Dog Bath & Brush",
    schemaName: "Dog Bathing",
    seoTitle: "Dog Bath & Brush in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "Dog baths in Lakeland, FL from $35 for short-haired breeds, with an optional NAGAYU CO2 spa bath for $5. Happy Paws Pet Spa. Call (863) 644-4223.",
    hook: "Does your short-haired dog just need a good clean?",
    intro:
      "Our bath and brush is for short-haired breeds that don't need a haircut: a full bath and a brush-out to lift loose hair. Add our NAGAYU CO2 spa bath to any bath for $5.",
    included: [
      "A full bath",
      "A brush-out to lift loose hair",
      "Optional NAGAYU CO2 spa bath, $5 on any bath",
      "Optional nail trim ($5) or teeth brushing ($5)",
    ],
    goodToKnow: [
      "Bath prices: small $35, medium $45, large $55–60, extra-large $80–90+, giant breeds $90+.",
      "Heavy shedders can add a de-shed brush-out ($10–20+, depending on size and coat).",
      "If your dog's skin is red, flaky or itchy, check with your vet as well.",
    ],
    fromPrice: "$35",
    priceGroup: "bath",
    guideSlug: "bath-or-full-groom-mulberry",
    photo: "bath",
  },
  {
    slug: "cat-grooming",
    name: "Cat Grooming",
    schemaName: "Cat Grooming",
    seoTitle: "Cat Grooming in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "Cat grooming in Lakeland, FL: cat baths $60, cat haircuts and lion cuts from $110, sanitary trims and nail caps. Happy Paws Pet Spa. Call (863) 644-4223.",
    hook: "Looking for a groomer who actually grooms cats?",
    intro:
      "We groom cats of every breed, long-haired and short-haired, and cat grooming is one of the things people mention most in our Google reviews. Baths, haircuts including lion cuts, sanitary trims, nail caps and dematting.",
    included: [
      "Bath and brush",
      "Haircut and styling, including lion cuts",
      "Ear cleaning",
      "Gland expression",
      "Nail trimming",
      "Dematting",
      "Foot pad trimming, on request",
    ],
    goodToKnow: [
      "Cat bath $60. Cat haircut $110+, long or short hair. Brush, sanitary trim and nails with no bath, $40.",
      "Cat sanitary trim $15. Cat nail cap application $25.",
      "Matting and temperament are part of a cat haircut's price, so tell us about your cat when you call.",
    ],
    fromPrice: "$60",
    priceGroup: "cats",
    guideSlug: "cat-grooming-auburndale",
    photo: "cat",
  },
  {
    slug: "doodle-poodle-grooming",
    name: "Doodle & Poodle Grooming",
    schemaName: "Doodle Grooming",
    seoTitle: "Doodle & Poodle Grooming in Lakeland, FL | Happy Paws",
    description:
      "Doodle and poodle grooming in Lakeland, FL from $130, standard poodles from $135, with a full haircut, ears, nails and dematting. Call (863) 644-4223.",
    hook: "Is your doodle's coat tangling or losing its shape?",
    intro:
      "Doodles and poodles have curly or wavy coats that keep growing, so they need a full haircut on a steady routine. Every doodle and poodle groom is a full groom, with a clean face and feet if you like that style.",
    included: [...haircutIncludes, "A clean face and feet, if that's the style you want"],
    goodToKnow: [
      "Doodle and poodle full grooms start at $130+. Standard poodles start at $135+.",
      "Curly coats mat close to the skin, behind the ears, under the legs and around the collar. Brushing there between visits keeps grooms shorter and cheaper.",
      "Tell us the length you'd like when you book: a short, easy-care clip or a fuller teddy-bear look.",
    ],
    fromPrice: "$130+",
    priceGroup: "full-grooming",
    guideSlug: "doodle-coat-care-plant-city",
    photo: "doodle",
  },
  {
    slug: "breed-haircuts",
    name: "Breed Haircuts & Hand Scissoring",
    schemaName: "Breed-Specific Dog Haircut",
    seoTitle: "Breed Haircuts & Yorkie Cuts in Lakeland, FL | Happy Paws",
    description:
      "Breed-specific dog haircuts in Lakeland, FL, including Yorkie, Shih Tzu and Maltese cuts and hand scissoring, from $70 for small breeds. Call (863) 644-4223.",
    hook: "Want your dog to look like their breed, not just shorter?",
    intro:
      "We do specific breed haircuts, from Yorkie and Shih Tzu cuts to the clean face and feet of a poodle, with hand scissoring to finish the shape. Yorkie cuts are one of the things our Google reviewers mention most.",
    included: [
      "A breed haircut, or the style you ask for",
      "Hand scissoring to shape the face, feet and finish",
      "Everything in a full groom: bath and brush, ears, glands, nails, foot pads and dematting",
    ],
    goodToKnow: [
      "Small-breed full grooms (Shih Tzu, Maltese, Yorkie) start at $70+.",
      "A photo of the cut you like helps. Bring one or text it before your appointment.",
      "Only want the face, feet and tail tidied? That's a shorter service, from $75+ for small long-haired breeds.",
    ],
    fromPrice: "$70+",
    priceGroup: "full-grooming",
    guideSlug: "yorkie-shih-tzu-maltese-haircuts",
    photo: "smallBreed",
  },
  {
    slug: "puppy-grooming",
    name: "Puppy Grooming",
    schemaName: "Puppy Grooming",
    seoTitle: "Puppy Grooming in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "Puppy grooming in Lakeland, FL: a gentle first bath, nails and trim to get your puppy used to the salon, priced by size. Happy Paws Pet Spa. Call (863) 644-4223.",
    hook: "Is your puppy due for their very first groom?",
    intro:
      "We groom puppies with the same services as grown dogs, priced by size. For a first visit, a bath and brush with a nail trim keeps things short. When your puppy's coat needs shaping, a face, feet and tail trim or a full groom is next.",
    included: [
      "A bath and brush (from $35 for small breeds)",
      "A nail trim ($5 with a bath)",
      "A face, feet and tail trim or full haircut when the coat is ready",
    ],
    goodToKnow: [
      "Many owners book a first groom once their puppy has had its vaccinations. Ask your vet if you're not sure.",
      "Handling your puppy's paws, ears and mouth at home makes every future groom easier.",
      "Doodle and poodle puppies need regular grooming for life, so starting young helps.",
    ],
    fromPrice: "$35",
    priceGroup: "bath",
    guideSlug: "puppys-first-groom",
    photo: "puppy",
  },
  {
    slug: "senior-dog-grooming",
    name: "Senior & Special-Needs Dog Grooming",
    schemaName: "Senior Dog Grooming",
    seoTitle: "Senior Dog Grooming in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "Grooming for senior dogs and dogs other salons have turned away, in Lakeland, FL. We groom very old dogs and take our time. Call (863) 644-4223.",
    hook: "Has another salon said no to your older or difficult dog?",
    intro:
      "We groom very old dogs, and we take our time with them. We also see dogs that other salons have turned away. If we can handle your dog safely, we'll groom them, and if we can't, we'll tell you honestly.",
    included: [
      "Any of our services: bath and brush, face, feet and tail, or a full groom",
      "Time to go at your dog's pace",
      "An honest answer up front about whether we're the right fit",
    ],
    goodToKnow: [
      "Tell us your dog's age, health issues and anything that has gone wrong at other groomers when you call.",
      "Behavior is part of the price, so we quote the exact cost once we meet your dog.",
      "Grooming isn't vet care. If your dog has lumps, sores or pain, check with your vet first.",
    ],
    fromPrice: "$35",
    priceGroup: "full-grooming",
    guideSlug: "grooming-senior-dogs-winter-haven",
    photo: "senior",
  },
  {
    slug: "de-shedding",
    name: "De-Shedding Brush-Out",
    schemaName: "Dog De-Shedding Treatment",
    seoTitle: "Dog De-Shedding in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "A de-shed brush-out for heavy shedders in Lakeland, FL, $10–20+ with any bath or groom, depending on size and coat. Happy Paws Pet Spa. (863) 644-4223.",
    hook: "Is your dog's fur all over the floor, the car and the sofa?",
    intro:
      "A de-shed brush-out works the loose undercoat out at the salon, so less of it ends up around your home. Add it to any bath or groom.",
    included: [
      "A brush-out of the loose undercoat",
      "Added to any bath or full groom",
      "Priced by your dog's size and coat length",
    ],
    goodToKnow: [
      "De-shed brush-outs are $10–20+, depending on size and coat length.",
      "Shaving a double coat isn't always a good idea, because the coat helps protect the skin. Ask us first.",
      "If shedding comes with bald patches, sores or itching, see your vet.",
    ],
    fromPrice: "$10–20+",
    priceGroup: "extras",
    guideSlug: "shaving-double-coats-florida-tampa",
    photo: "deshed",
  },
  {
    slug: "dematting",
    name: "Dematting",
    schemaName: "Pet Dematting",
    seoTitle: "Dog & Cat Dematting in Lakeland, FL | Happy Paws Pet Spa",
    description:
      "Dematting for dogs and cats in Lakeland, FL from $10, priced by the time it takes. Small mats are often free. Happy Paws Pet Spa. Call (863) 644-4223.",
    hook: "Has your pet's coat turned into knots you can't brush out?",
    intro:
      "Once hair tangles, it keeps getting worse and starts pulling tight on the skin, which is uncomfortable. We remove mats and tangles from dogs and cats, and dematting is part of every haircut.",
    included: [
      "Mat and tangle removal for dogs and cats",
      "Priced by the extra time it takes, from $10",
      "Small mats are often free",
    ],
    goodToKnow: [
      "We need to see your pet to judge the matting and give a price.",
      "If matting is severe, working the mats out can be unpleasant for your pet. Then the kinder option is to shave close enough to get under them.",
      "Brushing to the skin between visits, especially behind the ears and under the legs, prevents most mats.",
    ],
    fromPrice: "$10+",
    priceGroup: "extras",
    guideSlug: "doodle-coat-care-plant-city",
    photo: "dematting",
  },
  {
    slug: "nail-trims",
    name: "Nail Trims & Walk-Ins",
    schemaName: "Dog Nail Trimming",
    seoTitle: "Dog Nail Trims & Walk-Ins in Lakeland, FL | Happy Paws",
    description:
      "Dog nail trims in Lakeland, FL: $5 with any groom, or walk in for nails only, $20 small dogs and $25 large dogs. Tue–Sat 8–5. Call (863) 644-4223.",
    hook: "Can you hear your dog's nails clicking on the floor?",
    intro:
      "Nail trimming is part of every haircut, $5 with a bath, and you can walk in for a nails-only trim Tuesday to Saturday, 8 to 5.",
    included: [
      "Nail trimming with every haircut",
      "$5 added to any bath",
      "Nails-only walk-ins: $20 for small dogs, $25 for large dogs",
    ],
    goodToKnow: [
      "If you can hear clicking on hard floors, or the nails touch the ground when your dog stands still, they're due.",
      "Cats can have nail caps applied for $25.",
      "If a nail is cracked, bleeding, or your dog is limping, call your vet.",
    ],
    fromPrice: "$5",
    priceGroup: "extras",
    guideSlug: "walk-in-nail-trims-haines-city",
    photo: "nails",
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Brushing & Non-Anesthetic Dental",
    schemaName: "Pet Teeth Cleaning",
    seoTitle: "Dog & Cat Teeth Cleaning in Lakeland, FL | Happy Paws",
    description:
      "Teeth brushing ($5) and Gentle Dental non-anesthetic dental cleaning ($200) for dogs and cats in Lakeland, FL. Happy Paws Pet Spa. Call (863) 644-4223.",
    hook: "Is your pet's breath telling you something?",
    intro:
      "We offer teeth brushing with any groom, and a Gentle Dental non-anesthetic dental cleaning for dogs and cats.",
    included: [
      "Teeth brushing, $5 with any bath or groom",
      "Gentle Dental non-anesthetic dental cleaning, $200",
      "For dogs and cats",
    ],
    goodToKnow: [
      "A non-anesthetic cleaning at a salon doesn't replace a dental exam at your vet.",
      "Very bad breath, red or bleeding gums, loose teeth or trouble eating are reasons to see your vet first.",
      "Brushing at home with a pet toothpaste helps between visits.",
    ],
    fromPrice: "$5",
    priceGroup: "extras",
    guideSlug: "how-often-to-groom-your-dog-bartow",
    photo: "smile",
  },
] as const;

export type ServicePage = (typeof servicePages)[number];

export const servicePath = (slug: string) => `${PATHS.services}${slug}/`;

export const serviceNav: NavItem[] = [
  { label: "All Services", href: PATHS.services },
  { label: "Prices", href: PATHS.pricing },
  ...servicePages.map((s) => ({ label: s.name, href: servicePath(s.slug) })),
];

export const areaNavLinks: NavItem[] = [
  { label: "All Service Areas", href: PATHS.serviceArea },
  { label: "Lakeland", href: PATHS.home },
  ...townPages.map((t) => ({ label: t.city, href: t.slug })),
];

export const companyNav: NavItem[] = [
  { label: "Home", href: PATHS.home },
  { label: "About", href: PATHS.about },
  { label: "Prices", href: PATHS.pricing },
  { label: "Gallery", href: PATHS.gallery },
  { label: "Blog", href: PATHS.blog },
  { label: "FAQ", href: PATHS.faq },
  { label: "Contact", href: PATHS.contact },
];

// Trust points, every one sourced (see the header comment).
export const trustPoints = [
  {
    title: `${business.googleRating} stars, ${business.googleReviewCount} Google reviews`,
    body: "Hundreds of Lakeland-area pet owners have reviewed us on Google.",
  },
  {
    title: "Dogs and cats",
    body: "Cats of every breed, not just dogs. Cat grooming is one of the things our reviewers mention most.",
  },
  {
    title: "Senior and difficult dogs",
    body: "We groom very old dogs and dogs other salons have turned away, when we can do it safely.",
  },
  {
    title: "Prices up front",
    body: "Our price list is on this site, so you know roughly what to expect before you call.",
  },
  {
    title: "Woman-owned",
    body: `Happy Paws is owned by ${business.owner}.`,
  },
  {
    title: "Walk-in nail trims",
    body: "Nails-only walk-ins, Tuesday to Saturday: $20 for small dogs and $25 for large dogs.",
  },
] as const;

export const processSteps = [
  {
    title: "Call or text",
    body: `Call or text ${business.phoneDisplay}. Tell us your pet's breed, size and what they need.`,
  },
  {
    title: "Drop off",
    body: `Bring your pet to the salon at ${business.addressFull}, Tuesday to Saturday.`,
  },
  {
    title: "The groom",
    body: "Bath, brush and the haircut or extras you chose, with ears, glands, nails and dematting on every haircut.",
  },
  {
    title: "Pick up",
    body: "We let you know when your pet is ready to go home.",
  },
] as const;

// FAQ answers are plain text so visible copy and FAQPage schema match.
export const faqs = [
  {
    question: "How much does dog grooming cost in Lakeland?",
    answer:
      "Full grooms start at $70+ for small breeds, $80–90 for medium, $100+ for large, $120+ for extra-large, $130+ for doodles and poodles and $135+ for standard poodles. Baths for short-haired breeds start at $35. Prices are estimates and depend on breed, behavior and coat condition.",
  },
  {
    question: "What's included in a haircut?",
    answer:
      "Every haircut includes a bath and brush, haircut and styling, ear cleaning, gland expression, nail trimming, foot pad trimming and dematting.",
  },
  {
    question: "Do you groom cats?",
    answer:
      "Yes, cats of every breed. Cat baths are $60, cat haircuts (long or short hair, including lion cuts) start at $110+, and a brush, sanitary trim and nails with no bath is $40.",
  },
  {
    question: "Do you take walk-ins?",
    answer: "For nail trims, yes: nails-only walk-ins are $20 for small dogs and $25 for large dogs. For baths and grooms, call or text to book.",
  },
  {
    question: "What are your hours?",
    answer: "Tuesday to Saturday, 8:00 AM to 5:00 PM. We're closed Sunday and Monday.",
  },
  {
    question: "How do I book?",
    answer: "Call or text (863) 644-4223. We don't take online bookings.",
  },
  {
    question: "Where are you located?",
    answer: "5131 Florida Ave S #6, Lakeland, FL 33813.",
  },
  {
    question: "Do you groom senior dogs or dogs other groomers turned away?",
    answer:
      "Yes. We groom very old dogs, and we see dogs that other salons have turned away. If we can handle your dog safely we'll groom them, and if not we'll tell you honestly. Behavior is part of the price.",
  },
  {
    question: "What if my pet is matted?",
    answer:
      "Small mats are often free. Larger ones are $10 and up, depending on the time they take. If matting is severe, shaving close to get under the mats is kinder than working them out, and we'll talk it through with you first.",
  },
  {
    question: "Do you offer teeth cleaning?",
    answer:
      "Yes. Teeth brushing is $5 with any groom, and a Gentle Dental non-anesthetic dental cleaning is $200. It doesn't replace a dental exam at your vet.",
  },
  {
    question: "Which towns do you serve?",
    answer: `Our one salon is in Lakeland. Pet owners come to us from ${serviceAreaList}.`,
  },
] as const;

// ---------------------------------------------------------------------------
// Photos: Laura's own photos from the onboarding form (2026-12-07), EXIF/GPS
// stripped, capped at 1600px. Alt text describes only what is visible; breeds
// are named only where the coat makes them obvious.
// ---------------------------------------------------------------------------
export type Photo = { src: string; width: number; height: number; alt: string };

export const galleryPhotos: Photo[] = [
  { src: "/images/groomer-with-fluffy-white-dog.jpg", width: 1600, height: 1200, alt: "A Happy Paws groomer with a freshly groomed fluffy white dog standing on the grooming table" },
  { src: "/images/small-white-fluffy-dog.jpg", width: 1200, height: 1600, alt: "A small white fluffy dog with a rounded face trim sitting on the grooming table" },
  { src: "/images/pomeranian-teddy-face-bandana.jpg", width: 1200, height: 1600, alt: "A Pomeranian with a round teddy-bear face trim wearing a stars-and-stripes bandana" },
  { src: "/images/long-haired-colorpoint-cat.jpg", width: 1600, height: 1200, alt: "A long-haired cream and gray cat lying on the grooming table after a groom" },
  { src: "/images/groomer-with-golden-dog.jpg", width: 1200, height: 1600, alt: "A Happy Paws groomer finishing a golden long-haired dog on the grooming table" },
  { src: "/images/yorkie-with-bow.jpg", width: 1200, height: 1600, alt: "A Yorkie with a long, brushed-out coat and a red bow sitting on the grooming table" },
  { src: "/images/yorkie-short-trim-bandana.jpg", width: 1200, height: 1600, alt: "A small dog with a short body trim and fluffy legs wearing a blue floral bandana" },
  { src: "/images/groomer-scissoring-apricot-dog.jpg", width: 1200, height: 1600, alt: "A Happy Paws groomer hand-scissoring an apricot curly-coated dog with a teddy-bear face" },
  { src: "/images/apricot-doodle-teddy-face.jpg", width: 1200, height: 1600, alt: "An apricot curly-coated dog with a rounded teddy-bear face trim" },
  { src: "/images/fluffy-white-cat.jpg", width: 1600, height: 1200, alt: "A fluffy white long-haired cat with a full brushed-out coat" },
  { src: "/images/orange-pomeranian-bandana.jpg", width: 1200, height: 1600, alt: "An orange Pomeranian with a round face trim wearing a plaid bandana" },
  { src: "/images/black-white-cat-lion-cut.jpg", width: 1600, height: 1200, alt: "A black and white cat with a short body clip, a full mane and a scalloped trim along its back" },
  { src: "/images/shih-tzu-long-ears.jpg", width: 1600, height: 1200, alt: "A Shih Tzu with a short face trim, long ears and a daisy bandana" },
  { src: "/images/small-white-dog-with-bow.jpg", width: 1200, height: 1600, alt: "A small white dog with a rounded trim and a bow, sitting on the counter at the salon" },
  { src: "/images/long-white-coat-with-bows.jpg", width: 1200, height: 1600, alt: "A small dog with a long, silky white coat and bows in its topknot" },
  { src: "/images/cream-curly-dog.jpg", width: 1600, height: 1200, alt: "A cream curly-coated dog lying down after a groom" },
  { src: "/images/white-poodle-orange-bandana.jpg", width: 1200, height: 1600, alt: "A white poodle-type dog with a rounded head trim wearing an orange bandana" },
  { src: "/images/westie-bandana.jpg", width: 1200, height: 1600, alt: "A white terrier with a fresh trim wearing a bandana on the grooming table" },
  { src: "/images/apricot-poodle-topknot.jpg", width: 1200, height: 1600, alt: "An apricot poodle with a sculpted topknot and long ears" },
  { src: "/images/tricolor-doodle-groomed.jpg", width: 1200, height: 1600, alt: "A black, white and tan curly-coated dog with a tidy all-over trim on the grooming table" },
];

// Which photo each page uses.
export const photos: Record<string, Photo> = {
  hero: galleryPhotos[0], // groomer-with-fluffy-white-dog
  about: galleryPhotos[7], // groomer-scissoring-apricot-dog
  groom: galleryPhotos[19], // tricolor-doodle-groomed
  bath: galleryPhotos[17], // westie-bandana
  cat: galleryPhotos[11], // black-white-cat-lion-cut
  doodle: galleryPhotos[8], // apricot-doodle-teddy-face
  smallBreed: galleryPhotos[5], // yorkie-with-bow
  puppy: galleryPhotos[1], // small-white-fluffy-dog
  senior: galleryPhotos[12], // shih-tzu-long-ears
  deshed: galleryPhotos[4], // groomer-with-golden-dog
  dematting: galleryPhotos[9], // fluffy-white-cat
  nails: galleryPhotos[2], // pomeranian-teddy-face-bandana
  smile: galleryPhotos[16], // white-poodle-orange-bandana
};

// Every indexable URL, for the sitemap.
export const allPaths: string[] = [
  ...Object.values(PATHS),
  ...servicePages.map((s) => servicePath(s.slug)),
  ...townPages.map((t) => t.slug),
];
