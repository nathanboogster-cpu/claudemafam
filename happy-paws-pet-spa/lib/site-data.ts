// Single source of truth for every business fact on the site. Pages, schema,
// the sitemap and /llms.txt all read from here, so a fact is changed once.
//
// Sources (read 2026-12-11): the onboarding form Laura submitted on
// 2026-12-07, her Google listing (measured 2026-12-08), and her previous site
// at happypawsspa.com (Home, Services, Pricing, Contact). Anything not in one
// of those is not on the site. Items still waiting on Laura are listed in
// README.md under "Confirm with Laura".

// Canonical production origin. Defaults to the real domain rather than a
// *.vercel.app fallback (a vercel.app fallback once broke every canonical,
// OG and sitemap URL on another client site for weeks). The env var is
// normalised: no trailing slash, and the bare domain is forced to www.
const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.happypawsspa.com").replace(/\/+$/, "");
export const SITE_URL = rawSiteUrl.replace(/^https?:\/\/happypawsspa\.com$/, "https://www.happypawsspa.com");

// Every URL on the site ends in a slash, matching the URLs Google already has
// for the old site (/services/, /pricing/, /contact/).
export const PATHS = {
  home: "/",
  services: "/services/",
  pricing: "/pricing/",
  serviceAreas: "/service-areas/",
  gallery: "/gallery/",
  reviews: "/reviews/",
  about: "/about/",
  faq: "/faq/",
  blog: "/blog/",
  contact: "/contact/",
  privacy: "/privacy-policy/",
  terms: "/terms/",
} as const;

export const servicePath = (slug: string) => `/services/${slug}/`;
export const areaPath = (slug: string) => `/service-areas/${slug}/`;
export const blogPostPath = (slug: string) => `/blog/${slug}/`;

/** The exact URL used for canonicals, sitemap <loc> and schema @id/url. */
export const canonicalUrl = (path: string) => `${SITE_URL}${path}`;

const PLACE_ID = "ChIJiaccw1c53YgRtpMlwO9TvCg";
const MAPS_QUERY = "Happy+Paws+Pet+Spa%2C+5131+Florida+Ave+S+%236%2C+Lakeland%2C+FL+33813";

export const business = {
  name: "Happy Paws Pet Spa",
  // The registered company that trades as Happy Paws Pet Spa (DBA disclosure).
  legalEntity: "LLSSRS Enterprises, Inc.",
  shortName: "Happy Paws",
  owner: "Laura Schulhofer",
  phoneDisplay: "(863) 644-4223",
  phoneE164: "+18636444223",
  phoneHref: "tel:+18636444223",
  // The main line is a landline and cannot receive texts, so every "Text us"
  // link and button opens a text to the salon's text number instead.
  textDisplay: "(863) 393-6530",
  textE164: "+18633936530",
  smsHref: "sms:+18633936530?&body=Hi%21%20My%20name%20is%20___%20and%20my%20dog%27s%20name%20is%20___",
  email: "info@happypawsspa.com",
  emailHref: "mailto:info@happypawsspa.com",
  addressLine1: "5131 Florida Ave S #6",
  addressSpoken: "5131 Florida Ave S, Suite 6",
  addressCity: "Lakeland",
  addressState: "FL",
  addressZip: "33813",
  neighborhood: "south Lakeland",
  street: "South Florida Avenue",
  county: "Polk County",
  hoursShort: "Tue–Sat 8am–5pm",
  hoursLong: "Tuesday to Saturday, 8am–5pm",
  closedShort: "Closed Sun & Mon",
  logo: "/logo.png",
  ogImage: "/images/og-image.jpg",
  placeId: PLACE_ID,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}&query_place_id=${PLACE_ID}`,
  mapsEmbedUrl: `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}&destination_place_id=${PLACE_ID}`,
  reviewUrl: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
  facebookUrl: "https://www.facebook.com/pages/Happy-Paws-%20Pet-Spa/164527726907321",
  instagramUrl: "https://www.instagram.com/happy_paws_pet_spa/",
} as const;

/** Live Google Maps directions from a town to the salon (real time, real traffic). */
export const directionsFrom = (origin: string) =>
  `${business.directionsUrl}&origin=${encodeURIComponent(origin)}`;

// Read off the Google listing on the date below. Shown as visible text with
// its date; never emitted as AggregateRating/Review schema (Google does not
// show stars for ratings a business publishes about itself).
export const googleRating = {
  rating: 4.6,
  count: 311,
  asOf: "2026-12-08",
  asOfLabel: "December 2026",
  // "Review topics" Google shows on the listing, with the number of reviews
  // that mention each one.
  topics: [
    { label: "Cat grooming", mentions: 18, href: servicePath("cat-grooming") },
    { label: "Yorkie cut", mentions: 6, href: servicePath("dog-grooming") },
    { label: "Lion cut", mentions: 4, href: servicePath("cat-grooming") },
    { label: "Senior dog grooming", mentions: 3, href: servicePath("dog-grooming") },
  ],
} as const;

// Real Google reviews go here, word for word (full text, first name + last
// initial, month and year). The Reviews page and the review slots on the
// service pages fill in automatically. Left empty until someone can copy
// them from the listing: nothing is paraphrased or invented.
export type Review = { name: string; date: string; text: string; topic?: "dog" | "cat" | "doodle" | "small-breed" | "senior" };
export const reviews: Review[] = [];

export const hours = [
  { day: "Monday", short: "Mon", open: null, close: null },
  { day: "Tuesday", short: "Tue", open: "08:00", close: "17:00" },
  { day: "Wednesday", short: "Wed", open: "08:00", close: "17:00" },
  { day: "Thursday", short: "Thu", open: "08:00", close: "17:00" },
  { day: "Friday", short: "Fri", open: "08:00", close: "17:00" },
  { day: "Saturday", short: "Sat", open: "08:00", close: "17:00" },
  { day: "Sunday", short: "Sun", open: null, close: null },
] as const;

// ---------------------------------------------------------------------------
// Prices. Copied from the Pricing page of Laura's previous site. Her own note
// applies to all of them: rates depend on breed, behavior and coat condition,
// and the exact price is quoted when she sees the pet. `from` is the lowest
// figure in the range and drives the charts and the price finder.
// ---------------------------------------------------------------------------
export type PriceRow = { label: string; examples?: string; price: string; from: number; note?: string };
export type PriceGroup = { id: string; name: string; who: string; includes: string; rows: PriceRow[] };

export const dogPriceGroups: PriceGroup[] = [
  {
    id: "full-groom",
    name: "Full grooming",
    who: "Short and long-haired breeds",
    includes:
      "Bath and brush-out, full-body haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim.",
    rows: [
      { label: "Small", examples: "Shih Tzu, Maltese, Yorkie", price: "$80+", from: 80 },
      { label: "Medium", examples: "Cocker Spaniel, Border Collie", price: "$80–90", from: 80 },
      { label: "Large", examples: "Labrador Retriever, hounds", price: "$100+", from: 100 },
      { label: "Extra large", examples: "Husky, German Shepherd", price: "$120+", from: 120, note: "depending on coat length" },
      { label: "Doodles and poodle mixes", price: "$130+", from: 130 },
      { label: "Standard poodles", price: "$135+", from: 135 },
    ],
  },
  {
    id: "face-feet-tail",
    name: "Face, feet and tail",
    who: "Medium and long-haired breeds",
    includes: "Everything in a bath and brush, plus a trim of the face, feet and tail.",
    rows: [
      { label: "Small", examples: "Shih Tzu, Yorkie, Maltese", price: "$75+", from: 75 },
      { label: "Medium", examples: "Cocker Spaniel, Border Collie", price: "$90+", from: 90 },
      { label: "Large", examples: "Golden Retriever, Siberian Husky", price: "$110+", from: 110 },
      { label: "Extra large to giant", examples: "Great Pyrenees, Newfoundland, Giant Schnauzer", price: "$130+", from: 130 },
    ],
  },
  {
    id: "bath-only",
    name: "Bath only",
    who: "Short-haired breeds",
    includes: "A bath and brush for short-haired dogs who don't need a haircut.",
    rows: [
      { label: "Small", examples: "Jack Russell, Chihuahua", price: "$35", from: 35 },
      { label: "Medium", examples: "Beagle, French Bulldog", price: "$45", from: 45 },
      { label: "Large", examples: "Pit Bull, Lab", price: "$55–60", from: 55 },
      { label: "Extra large", examples: "Great Dane, Rottweiler", price: "$80–90+", from: 80 },
      { label: "Giant", examples: "Mastiff, Cane Corso", price: "$90+", from: 90 },
    ],
  },
];

export const catPrices: PriceRow[] = [
  { label: "Cat bath", examples: "all breeds", price: "$60", from: 60 },
  { label: "Cat haircut", examples: "long or short-haired", price: "$110+", from: 110, note: "matting and temperament are considered" },
  { label: "Brush, sanitary and nails", examples: "no bath", price: "$40", from: 40 },
  { label: "Sanitary cut", price: "$15", from: 15 },
  { label: "Nail cap application", price: "$25", from: 25 },
];

export const extras: PriceRow[] = [
  { label: "Nail trim", examples: "added to a groom or bath", price: "$5", from: 5 },
  { label: "Walk-in nails only", examples: "small dogs $20, large dogs $25", price: "$20–25", from: 20 },
  { label: "Teeth brushing", price: "$5", from: 5 },
  { label: "Specialty shampoo", price: "$5", from: 5 },
  { label: "NAGAYU CO2 spa bath", examples: "add-on to any bath", price: "$5", from: 5 },
  { label: "Express groom", price: "$20", from: 20 },
  { label: "De-shed brushout", examples: "by size and coat length", price: "$10–20+", from: 10 },
  { label: "Dematting", examples: "by severity and time", price: "$10+", from: 10 },
  { label: "Flea pill", examples: "small $9, large $18", price: "$9–18", from: 9 },
  { label: "Non-anesthetic dental cleaning", examples: "dogs and cats", price: "$200", from: 200 },
];

export const priceNote =
  "Prices are a guide. Breed, behavior and coat condition change the price, so we quote exactly when we see your pet.";

// ---------------------------------------------------------------------------
// Services (one page per search intent)
// ---------------------------------------------------------------------------
export type Faq = { question: string; answer: string };
export type ServiceSection =
  | { kind: "text"; h2: string; paragraphs: string[] }
  | { kind: "list"; h2: string; intro?: string; items: string[]; outro?: string }
  | { kind: "prices"; h2: string; intro?: string; rows: PriceRow[]; outro?: string }
  | { kind: "includes"; h2: string; intro: string; outro: string }
  | { kind: "matting"; h2: string; paragraphs: string[] }
  | { kind: "steps"; h2: string; outro?: string }
  | { kind: "rhythm"; h2: string; paragraphs: string[] };

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroSub: string;
  quickQuestion: string;
  quickAnswer: string;
  card: { title: string; text: string; linkLabel: string; from?: string };
  heroPhoto: string;
  sidePhotos: string[];
  reviewTopic: Review["topic"];
  sections: ServiceSection[];
  faqs: Faq[];
  schemaDescription: string;
  offerFrom?: number;
};

export const fullGroomIncludes = [
  "Bath and brush-out",
  "Haircut and styling",
  "Ear cleaning",
  "Nail trim",
  "Gland expression",
  "Paw pad trim",
] as const;

export const services: Service[] = [
  {
    slug: "dog-grooming",
    name: "Dog Grooming",
    navLabel: "Dog Grooming",
    h1: "Dog Grooming in Lakeland, FL",
    metaTitle: "Dog Grooming in Lakeland, FL",
    metaDescription:
      "Full dog grooming in Lakeland, FL: bath, haircut, nails, ears and glands in one visit. Small dogs from $80. 4.6 stars on Google. Call (863) 644-4223.",
    heroSub: "One visit, everything done: bath, haircut, nails, ears and glands. Call or text to book.",
    quickQuestion: "How much is a full dog groom in Lakeland?",
    quickAnswer:
      "At Happy Paws Pet Spa a full groom starts at $80 for small dogs, $80–90 for medium dogs, $100 for large dogs and $120 for extra large dogs. It covers the bath, haircut, ear cleaning, nail trim, gland expression and paw pad trim. The final price is confirmed when we see your dog.",
    card: {
      title: "Full Dog Groom",
      text: "Bath, brush, haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim.",
      linkLabel: "See dog grooming details",
      from: "From $80",
    },
    heroPhoto: "yorkie-cut-pink-bow",
    sidePhotos: ["shih-tzu-daisy-bandana", "groomer-golden-retriever", "westie-smiling-bandana"],
    reviewTopic: "dog",
    schemaDescription:
      "Full dog grooming at a salon in south Lakeland, FL: bath and brush-out, breed haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim in one visit.",
    offerFrom: 80,
    sections: [
      {
        kind: "includes",
        h2: "What's in a full groom",
        intro: "Every full groom at Happy Paws Pet Spa includes:",
        outro:
          "You drop off one dog and pick up a clean, comfortable one. No separate appointments for nails or ears.",
      },
      {
        kind: "text",
        h2: "Breed haircuts, done the way you like",
        paragraphs: [
          "We groom to the breed and to you. Some owners want a classic breed cut; others want short and easy for the Florida heat. Yorkie cuts, Shih Tzu puppy cuts, schnauzer cuts, cocker spaniel trims: tell us what you want when you call, or bring a photo.",
          "If you're not sure, we'll suggest a cut that suits your dog's coat and how much brushing you do at home.",
        ],
      },
      {
        kind: "prices",
        h2: "Prices for dog grooming",
        rows: [
          { label: "Small dogs", examples: "Shih Tzu, Maltese, Yorkie", price: "$80+", from: 80 },
          { label: "Medium dogs", examples: "Cocker Spaniel, Border Collie", price: "$80–90", from: 80 },
          { label: "Large dogs", examples: "Labrador Retriever, hounds", price: "$100+", from: 100 },
          { label: "Extra large dogs", examples: "Husky, German Shepherd", price: "$120+", from: 120, note: "depending on coat length" },
          { label: "Doodles and poodles", price: "$130+", from: 130 },
        ],
        outro:
          "Short-haired dog that only needs a bath? Bath-only starts at $35 for small dogs. Prices are a guide. Breed, behavior and coat condition change the price, and we confirm it when we see your dog.",
      },
      {
        kind: "matting",
        h2: "Matted coat? Here's what happens",
        paragraphs: [
          "Small mats are usually brushed out at no extra charge. More matting is charged by the extra time it takes, from about $10.",
          "If your dog is badly matted, we won't spend hours pulling at the coat, because that hurts. We shave the coat short enough to get under the mats, and it grows back clean. We'll tell you before we start.",
        ],
      },
      {
        kind: "list",
        h2: "Add-ons",
        items: [
          "Teeth brushing $5",
          "Specialty shampoo $5",
          "NAGAYU CO2 spa bath $5",
          "De-shedding brushout $10–20+ (for labs, huskies and shepherds that shed)",
          "Flea pill, $9 for small dogs and $18 for large dogs",
          "Non-anesthetic dental cleaning $200",
        ],
        outro: "Ask for any of these when you book.",
      },
      {
        kind: "text",
        h2: "Nervous or older dog?",
        paragraphs: [
          "Tell us when you call. Let us know about anything that bothers your dog, like nail trims, dryers or being handled around the face, and any health issues, so we can plan the groom around them.",
        ],
      },
      {
        kind: "steps",
        h2: "How to book a dog groom",
        outro: "We're open Tuesday to Saturday, 8am–5pm.",
      },
    ],
    faqs: [
      {
        question: "How often should my dog be groomed?",
        answer:
          "Most dogs with longer coats that keep growing, like Shih Tzus, doodles and poodles, do best every 4 to 8 weeks. Short-haired dogs can go longer between baths. We'll suggest a schedule when you pick up.",
      },
      {
        question: "Do you groom large dogs?",
        answer: "Yes. We groom dogs of every size, from Chihuahuas to Great Danes and Newfoundlands.",
      },
      {
        question: "Can I get just a nail trim?",
        answer: "Yes. Walk-in nail trims are $20 for small dogs and $25 for large dogs.",
      },
    ],
  },
  {
    slug: "cat-grooming",
    name: "Cat Grooming",
    navLabel: "Cat Grooming",
    h1: "Cat Grooming in Lakeland, FL",
    metaTitle: "Cat Grooming in Lakeland, FL",
    metaDescription:
      "Cat baths, lion cuts and full haircuts in Lakeland, FL. Long and short-haired cats, nail caps and dematting. 4.6 stars on Google. Call (863) 644-4223.",
    heroSub:
      "Plenty of groomers won't take cats. We do: baths, lion cuts and full haircuts for long and short-haired cats.",
    quickQuestion: "Who grooms cats in Lakeland, FL?",
    quickAnswer:
      "Happy Paws Pet Spa on South Florida Avenue grooms cats as well as dogs. A cat bath is $60 for any breed, a full haircut such as a lion cut starts at $110, and nail caps are $25. Haircut prices depend on matting and temperament. Call (863) 644-4223 or text (863) 393-6530 to book.",
    card: {
      title: "Cat Grooming",
      text: "Baths, lion cuts and full haircuts for long and short-haired cats.",
      linkLabel: "See cat grooming",
      from: "Baths $60",
    },
    heroPhoto: "white-persian-cat-groomed",
    sidePhotos: ["tuxedo-cat-dragon-cut", "long-haired-cat-after-groom"],
    reviewTopic: "cat",
    schemaDescription:
      "Cat grooming at a salon in south Lakeland, FL: cat baths, lion cuts, full haircuts, sanitary cuts, nail trims and nail cap application for long and short-haired cats.",
    offerFrom: 60,
    sections: [
      {
        kind: "list",
        h2: "What we do for cats",
        items: [
          "Full cat haircut package: bath, brush, haircut and styling, ear cleaning, gland expression and nail trim (paw pad trim on request)",
          "Lion cuts and shave-downs for matted or long coats",
          "Cat baths for all breeds",
          "Sanitary cuts, nail caps and nail trims",
          "Brush, sanitary and nails without a bath",
        ],
      },
      {
        kind: "prices",
        h2: "Cat grooming prices",
        rows: catPrices,
        outro: "Haircut prices depend on matting and temperament. We confirm the price when we see your cat.",
      },
      {
        kind: "matting",
        h2: "Matted cat?",
        paragraphs: [
          "Same honest rule as our dogs: small mats are usually brushed out at no extra charge, heavier mats are charged by the time they take, and a badly matted coat gets a short cut so we don't pull at your cat's skin.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you groom cats that hate baths?",
        answer:
          "Tell us about your cat when you call. Pricing for haircuts takes temperament into account, and we'll tell you what we can do.",
      },
      {
        question: "Do you put on nail caps?",
        answer: "Yes, cat nail cap application is $25.",
      },
      {
        question: "How much is a lion cut for a cat?",
        answer:
          "Cat haircuts, including lion cuts, start at $110 for long or short-haired cats. Matting and temperament are considered in the price, and we confirm it when we see your cat.",
      },
    ],
  },
  {
    slug: "doodle-poodle-grooming",
    name: "Doodle & Poodle Grooming",
    navLabel: "Doodles & Poodles",
    h1: "Doodle & Poodle Grooming in Lakeland, FL",
    metaTitle: "Doodle & Poodle Grooming in Lakeland, FL",
    metaDescription:
      "Doodle and poodle grooming in Lakeland, FL: full brush-out, bath and scissored cut. From $130. Rated 4.6 on Google. Call (863) 644-4223 to book.",
    heroSub: "Curly coats need more time and more brushing. We give them both.",
    quickQuestion: "How much does doodle grooming cost in Lakeland?",
    quickAnswer:
      "At Happy Paws Pet Spa, doodles and poodle mixes start at $130 and standard poodles at $135. That covers the brush-out, bath, haircut and styling, ears, nails, glands and paw pads. Matting adds time and cost, and we tell you before we start.",
    card: {
      title: "Doodles & Poodles",
      text: "Brushed out, bathed and scissored into a clean, even cut.",
      linkLabel: "See doodle and poodle grooming",
      from: "From $130",
    },
    heroPhoto: "white-doodle-teddy-bear-cut",
    sidePhotos: ["poodle-topknot-long-ears", "apricot-doodle-round-face", "tricolor-doodle-puppy-groom"],
    reviewTopic: "doodle",
    schemaDescription:
      "Doodle and poodle grooming at a salon in south Lakeland, FL: full brush-out, bath, scissored haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim.",
    offerFrom: 130,
    sections: [
      {
        kind: "text",
        h2: "What's included",
        paragraphs: [
          "Everything in our full groom (bath, brush-out, haircut and styling, ears, nails, glands and paw pads), with the extra time curly coats need. Hand scissoring is one of the services we offer.",
        ],
      },
      {
        kind: "prices",
        h2: "Doodle and poodle prices",
        rows: [
          { label: "Doodles and poodle mixes", price: "$130+", from: 130 },
          { label: "Standard poodles", price: "$135+", from: 135 },
        ],
        outro: "Matting adds time and cost; we tell you before we start.",
      },
      {
        kind: "rhythm",
        h2: "Keeping a doodle coat mat-free",
        paragraphs: [
          "Doodle coats mat close to the skin, especially behind the ears, under the collar and in the armpits. Brushing all the way to the skin between visits, plus regular grooms, is what lets you keep the coat long.",
          "If mats are already tight, we'll recommend a shorter cut so your dog stays comfortable, and the coat grows back.",
        ],
      },
    ],
    faqs: [
      {
        question: "How often should a doodle be groomed?",
        answer: "Most doodles do best every 4 to 8 weeks, with brushing at home in between.",
      },
      {
        question: "Can you keep my doodle's coat long?",
        answer: "If the coat is brushed out and not matted, yes. Tell us the length you want when you call.",
      },
    ],
  },
  {
    slug: "puppy-grooming",
    name: "Puppy Grooming",
    navLabel: "Puppy Grooming",
    h1: "Puppy Grooming in Lakeland, FL",
    metaTitle: "Puppy Grooming in Lakeland, FL",
    metaDescription:
      "A calm first groom for your puppy in Lakeland, FL. Bath, brush, nails and a tidy trim. 4.6 stars on Google. Call (863) 644-4223 to book.",
    heroSub: "Start early, keep it calm, and grooming becomes easy for life.",
    quickQuestion: "When should a puppy have its first groom?",
    quickAnswer:
      "Ask your vet when your puppy's vaccines are complete, then book a first visit. At Happy Paws Pet Spa in Lakeland a first puppy visit is a bath and brush, nail trim, ear cleaning and a light tidy, so your puppy learns that grooming is no big deal. Price depends on breed and size.",
    card: {
      title: "Puppy Grooming",
      text: "A calm first visit so your puppy learns grooming is no big deal.",
      linkLabel: "See puppy grooming",
    },
    heroPhoto: "shih-tzu-puppy-topknot-bow",
    sidePhotos: ["tricolor-doodle-puppy-groom", "shih-tzu-teddy-bear-face"],
    reviewTopic: "small-breed",
    schemaDescription:
      "Puppy grooming at a salon in south Lakeland, FL: a calm first visit with a bath and brush, nail trim, ear cleaning and a light tidy trim.",
    sections: [
      {
        kind: "text",
        h2: "Why start grooming early",
        paragraphs: [
          "Puppies who get used to baths, dryers, nail trims and having their paws and face handled grow into dogs who are easy to groom. A good first visit matters more than a perfect haircut.",
        ],
      },
      {
        kind: "text",
        h2: "What a puppy groom includes",
        paragraphs: [
          "A first visit is a bath and brush, nail trim, ear cleaning and a tidy trim around the face, feet and rear. Price depends on breed and size; call for a quote.",
        ],
      },
      {
        kind: "text",
        h2: "Helping your puppy at home",
        paragraphs: [
          "Touch their paws and ears often, brush a few minutes a day, and give a treat after. Tell us when you call if anything already scares your puppy.",
        ],
      },
    ],
    faqs: [
      {
        question: "When should my puppy have their first groom?",
        answer: "Ask your vet when your puppy's vaccines are complete, then call us to book.",
      },
      {
        question: "How much does a puppy groom cost?",
        answer: "It depends on your puppy's breed and size. Call (863) 644-4223 or text (863) 393-6530 and we'll give you a quote.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// ---------------------------------------------------------------------------
// Towns. Each page is written for that town: its own angle, its own route
// notes and its own questions. Lakeland itself has no town page, because the
// home page and the dog grooming page already answer "Lakeland" searches.
//
// `driveMinutes` stays unset until someone reads the real figure off Google
// Maps from 5131 Florida Ave S #6. Until then each page links to live Google
// directions from that town instead of quoting a time we haven't checked.
// Haines City and Tampa were on Laura's form but are well over half an hour
// away, so they get a page only if she confirms customers come from there.
// ---------------------------------------------------------------------------
export type ServiceArea = {
  slug: string;
  city: string;
  state: "FL";
  county: string;
  direction: string;
  driveMinutes?: number;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  gettingHere: string[];
  focus: { h2: string; paragraphs: string[]; links: { label: string; href: string }[] };
  faqs: Faq[];
  nearby: string[];
  photo: string;
  // Position on the stylised service-area map (0–100 across, 0–100 down),
  // projected from each town's real latitude and longitude.
  map: { x: number; y: number };
};

export const salonMapPosition = { x: 44.9, y: 51 };

export const serviceAreas: ServiceArea[] = [
  {
    slug: "bartow-fl",
    city: "Bartow",
    state: "FL",
    county: "Polk County",
    direction: "southeast of the salon",
    h1: "Dog Grooming Near Bartow, FL",
    metaTitle: "Dog Grooming Near Bartow, FL",
    metaDescription:
      "Bartow dog and cat grooming at our south Lakeland salon on South Florida Ave. Full grooms from $80, 4.6 stars on Google. Call (863) 644-4223.",
    intro:
      "Bartow doesn't have to mean a long drive for a good groom. Our salon is on South Florida Avenue in south Lakeland, the side of town that faces Bartow, so you don't have to cross the city to reach us.",
    gettingHere: [
      "Bartow, the Polk County seat, sits southeast of the salon. We're at 5131 Florida Ave S, Suite 6.",
      "Open live directions from Bartow below to see today's route and drive time. Times vary with traffic.",
    ],
    focus: {
      h2: "What Bartow owners book",
      paragraphs: [
        "A full dog groom covers the bath, haircut, nails, ears and glands in one visit, from $80 for small dogs. We also groom cats, and doodles and poodles that need extra brushing time.",
      ],
      links: [
        { label: "Full dog grooming", href: servicePath("dog-grooming") },
        { label: "Cat grooming", href: servicePath("cat-grooming") },
        { label: "Doodle and poodle grooming", href: servicePath("doodle-poodle-grooming") },
      ],
    },
    faqs: [
      {
        question: "Do you come to Bartow?",
        answer:
          "No, we're a salon, not a mobile groomer. Bartow customers drop off at our Lakeland salon at 5131 Florida Ave S, Suite 6.",
      },
      {
        question: "Can I drop off on my way to work in Bartow?",
        answer: "We open at 8am Tuesday to Saturday. Call (863) 644-4223 or text (863) 393-6530 to set a drop-off time.",
      },
    ],
    nearby: ["mulberry-fl", "winter-haven-fl", "auburndale-fl"],
    photo: "shih-tzu-daisy-bandana",
    map: { x: 62.6, y: 75.4 },
  },
  {
    slug: "auburndale-fl",
    city: "Auburndale",
    state: "FL",
    county: "Polk County",
    direction: "northeast of the salon",
    h1: "Dog Grooming Near Auburndale, FL",
    metaTitle: "Dog Grooming Near Auburndale, FL",
    metaDescription:
      "Auburndale dog and cat grooming at our Lakeland salon on South Florida Ave. Breed cuts, doodles and cats. 4.6 stars on Google. Call (863) 644-4223.",
    intro:
      "From Auburndale, our salon is to the southwest, on South Florida Avenue in south Lakeland. Cat grooming is the topic our Google reviews mention most, so if your cat needs a bath or a lion cut, this is a salon that does them.",
    gettingHere: [
      "The Polk Parkway (State Road 570) runs from the Auburndale side of the county around south Lakeland and has an exit at South Florida Avenue, the road we're on.",
      "Open live directions from Auburndale below to see today's route and drive time. Times vary with traffic.",
    ],
    focus: {
      h2: "Cat grooming worth the drive",
      paragraphs: [
        "Many groomers don't take cats. We do baths, lion cuts and full haircuts for long and short-haired cats, plus sanitary cuts and nail caps. A cat bath is $60 for any breed and haircuts start at $110.",
      ],
      links: [
        { label: "Cat grooming and prices", href: servicePath("cat-grooming") },
        { label: "All starting prices", href: PATHS.pricing },
      ],
    },
    faqs: [
      {
        question: "Is there a dog groomer near Auburndale, FL?",
        answer:
          "Yes. Happy Paws Pet Spa is a dog and cat grooming salon at 5131 Florida Ave S, Suite 6, in south Lakeland, southwest of Auburndale. The Polk Parkway (State Road 570) has an exit at South Florida Avenue, the road we're on. A full dog groom starts at $80 for small dogs.",
      },
      {
        question: "Do you groom cats for Auburndale families?",
        answer: "Yes: baths, lion cuts and full haircuts for long and short-haired cats, at our Lakeland salon.",
      },
      {
        question: "How do I book from Auburndale?",
        answer: "Call (863) 644-4223 or text (863) 393-6530. We're open Tuesday to Saturday, 8am–5pm.",
      },
    ],
    nearby: ["winter-haven-fl", "bartow-fl"],
    photo: "white-persian-cat-groomed",
    map: { x: 71, y: 20.9 },
  },
  {
    slug: "mulberry-fl",
    city: "Mulberry",
    state: "FL",
    county: "Polk County",
    direction: "south of the salon",
    h1: "Dog Grooming Near Mulberry, FL",
    metaTitle: "Dog Grooming Near Mulberry, FL",
    metaDescription:
      "Mulberry dog grooming at our south Lakeland salon, straight up South Florida Ave (SR 37). Full grooms from $80. 4.6 stars. Call (863) 644-4223.",
    intro:
      "Our salon sits on South Florida Avenue in south Lakeland. That's State Road 37, the same road that runs through Mulberry, so the drive is one road north.",
    gettingHere: [
      "Take State Road 37 north out of Mulberry. In Lakeland it becomes South Florida Avenue, and we're at number 5131, Suite 6.",
      "Open live directions from Mulberry below to see today's drive time. Times vary with traffic.",
    ],
    focus: {
      h2: "Big dogs and dogs that shed",
      paragraphs: [
        "Short-haired dog that just needs to be clean? Bath-only starts at $35 for small dogs and $55–60 for large dogs. For labs, huskies and shepherds that shed, add a de-shedding brushout, $10–20 and up depending on size and coat.",
      ],
      links: [
        { label: "Dog grooming and add-ons", href: servicePath("dog-grooming") },
        { label: "Bath-only prices by size", href: `${PATHS.pricing}#bath-only` },
      ],
    },
    faqs: [
      {
        question: "Do you groom big dogs?",
        answer: "Yes, every size up to giant breeds such as Mastiffs and Cane Corsos.",
      },
      {
        question: "What are your hours?",
        answer: "Tuesday to Saturday, 8am–5pm. We're closed Sunday and Monday.",
      },
    ],
    nearby: ["bartow-fl", "plant-city-fl"],
    photo: "groomer-golden-retriever",
    map: { x: 42.6, y: 75.7 },
  },
  {
    slug: "winter-haven-fl",
    city: "Winter Haven",
    state: "FL",
    county: "Polk County",
    direction: "east of the salon",
    h1: "Dog Grooming Near Winter Haven, FL",
    metaTitle: "Dog Grooming Near Winter Haven, FL",
    metaDescription:
      "Winter Haven dog and cat grooming at our Lakeland salon on South Florida Ave. Doodles, breed cuts and cats. 4.6 stars on Google. Call (863) 644-4223.",
    intro:
      "Winter Haven is east of our salon, across Polk County. The trip makes most sense for a coat that takes real time: a doodle, a poodle, or a cat.",
    gettingHere: [
      "We're on South Florida Avenue in south Lakeland, at 5131 Florida Ave S, Suite 6.",
      "Open live directions from Winter Haven below to see today's route and drive time. Times vary with traffic.",
    ],
    focus: {
      h2: "Doodles and poodles",
      paragraphs: [
        "Curly coats need a full brush-out before the bath and a scissored finish after. Doodles and poodle mixes start at $130 and standard poodles at $135. Most doodles do best every 4 to 8 weeks, so it's worth booking the next visit when you pick up.",
      ],
      links: [
        { label: "Doodle and poodle grooming", href: servicePath("doodle-poodle-grooming") },
        { label: "Cat grooming", href: servicePath("cat-grooming") },
      ],
    },
    faqs: [
      {
        question: "How do I book from Winter Haven?",
        answer: "Call (863) 644-4223 or text (863) 393-6530 with your pet's breed, size and what you'd like done.",
      },
      {
        question: "How often should I bring my doodle in?",
        answer: "Most doodles do best every 4 to 8 weeks, with brushing at home in between.",
      },
    ],
    nearby: ["auburndale-fl", "bartow-fl"],
    photo: "white-doodle-teddy-bear-cut",
    map: { x: 79.6, y: 34.8 },
  },
  {
    slug: "plant-city-fl",
    city: "Plant City",
    state: "FL",
    county: "Hillsborough County",
    direction: "west of the salon",
    h1: "Dog Grooming Near Plant City, FL",
    metaTitle: "Dog Grooming Near Plant City, FL",
    metaDescription:
      "Plant City dog and cat grooming at our south Lakeland salon on South Florida Ave. Full grooms from $80. 4.6 stars on Google. Call (863) 644-4223.",
    intro:
      "From Plant City, our salon is east of you, across the Polk County line in south Lakeland.",
    gettingHere: [
      "Interstate 4 east meets the Polk Parkway (State Road 570) on the west side of Lakeland, and the parkway has an exit at South Florida Avenue, the road we're on.",
      "Open live directions from Plant City below to see today's route and drive time. Times vary with traffic.",
    ],
    focus: {
      h2: "Small-breed cuts and tidy-ups",
      paragraphs: [
        "We groom a lot of small breeds: Shih Tzus, Yorkies, Maltese and more. A full groom for a small dog starts at $80. If the body coat is fine and you only want the face, feet and tail tidied, that trim starts at $75 for small dogs and includes the bath and brush.",
      ],
      links: [
        { label: "Dog grooming", href: servicePath("dog-grooming") },
        { label: "Face, feet and tail prices", href: `${PATHS.pricing}#face-feet-tail` },
      ],
    },
    faqs: [
      {
        question: "Do you do just a face, feet and tail trim?",
        answer: "Yes, from $75 for small dogs. It includes everything in a bath and brush.",
      },
      {
        question: "Do you take walk-ins for nails?",
        answer: "Yes. Walk-in nail trims are $20 for small dogs and $25 for large dogs.",
      },
    ],
    nearby: ["mulberry-fl", "bartow-fl"],
    photo: "yorkie-cut-pink-bow",
    map: { x: 21.1, y: 35.9 },
  },
];

export const getArea = (slug: string) => serviceAreas.find((a) => a.slug === slug);

// ---------------------------------------------------------------------------
// FAQs. The visible answer and the FAQPage schema read the same strings.
// ---------------------------------------------------------------------------
export const homeFaqs: Faq[] = [
  {
    question: "How much does a dog groom cost?",
    answer:
      "A full groom starts at $80 for small dogs, $80–90 for medium dogs, $100 and up for large dogs and $130 and up for doodles and poodles. The final price depends on breed, coat and behavior, and we confirm it when we see your dog.",
  },
  {
    question: "Do you groom cats?",
    answer:
      "Yes. We do cat baths, lion cuts and full haircuts for long and short-haired cats, plus cat nail caps.",
  },
  {
    question: "What if my dog is matted?",
    answer:
      "Small mats are usually brushed out at no extra charge. Heavier matting is charged by the extra time it takes. If the coat is badly matted, we shave it short instead, because brushing out severe mats is uncomfortable for your pet.",
  },
  {
    question: "How do I book?",
    answer: "Call (863) 644-4223 or text (863) 393-6530. We're open Tuesday to Saturday, 8am–5pm.",
  },
];

export const generalFaqs: Faq[] = [
  { question: "What are your hours?", answer: "Tuesday to Saturday, 8am–5pm. Closed Sunday and Monday." },
  { question: "Where are you?", answer: "5131 Florida Ave S, Suite 6, Lakeland, FL 33813, on South Florida Avenue in south Lakeland." },
  {
    question: "Do you offer non-anesthetic dental cleaning?",
    answer: "Yes, for dogs and cats, $200. Call to ask whether it suits your pet.",
  },
  {
    question: "Are prices fixed?",
    answer:
      "Our prices are a guide. Breed, behavior and coat condition change the price, and we confirm it when we see your pet.",
  },
  {
    question: "Do you come to my home?",
    answer: "No. We're a salon, not a mobile groomer. You drop your pet off with us on South Florida Avenue and pick up when we call or text.",
  },
];

export const faqGroups = [
  { title: "Prices and booking", faqs: [homeFaqs[0], generalFaqs[3], homeFaqs[3], generalFaqs[0], generalFaqs[1], generalFaqs[4]] },
  { title: "Dog grooming", faqs: [homeFaqs[2], ...services[0].faqs] },
  { title: "Doodles, poodles and puppies", faqs: [...services[2].faqs, services[3].faqs[0]] },
  { title: "Cat grooming", faqs: [homeFaqs[1], ...services[1].faqs] },
  { title: "Dental cleaning", faqs: [generalFaqs[2]] },
];

export const bookingSteps = [
  {
    title: "Call or text",
    text: "Call (863) 644-4223 or text (863) 393-6530. Tell us your pet's breed, size and what they need.",
  },
  { title: "Drop off", text: "Drop off at 5131 Florida Ave S, Suite 6, in south Lakeland." },
  { title: "Pick up", text: "We'll let you know when your pet is ready. Pick up a clean, comfortable pet." },
] as const;

export const nav = [
  { label: "Services", href: PATHS.services, children: services.map((s) => ({ label: s.navLabel, href: servicePath(s.slug) })) },
  { label: "Pricing", href: PATHS.pricing },
  {
    label: "Service Areas",
    href: PATHS.serviceAreas,
    children: serviceAreas.map((a) => ({ label: `${a.city}, ${a.state}`, href: areaPath(a.slug) })),
  },
  { label: "Gallery", href: PATHS.gallery },
  { label: "Reviews", href: PATHS.reviews },
  { label: "About", href: PATHS.about },
  { label: "FAQ", href: PATHS.faq },
  { label: "Blog", href: PATHS.blog },
] as const;
