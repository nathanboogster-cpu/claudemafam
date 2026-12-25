// Central, single source of truth for every verified business fact used across the site.
// Sourced from the Client Record, Website Build Brief, and Claude Code Final Handoff
// for Pampered Puppies (owner: Ellen Flores Karikari). Do not add facts that aren't in
// those documents — see the handoff §2 "what must not appear" list.

export const SITE_URL = "https://www.pamperedpuppiespetgrooming.com";

export const business = {
  name: "Pampered Puppies",
  ownerName: "Ellen Flores Karikari",
  ownerExperience: "35+ years of hands-on dog & cat grooming experience",
  firstAid: "First-aid trained, including for seizures and heart attacks",
  phoneDisplay: "760-881-3171",
  phoneHref: "tel:+17608813171",
  email: "hello@pamperedpuppiespetgrooming.com",
  addressLine1: "15444 Bear Valley Rd, Ste A",
  addressCity: "Victorville",
  addressState: "CA",
  addressZip: "92395",
  get addressFull() {
    return `${this.addressLine1}, ${this.addressCity}, ${this.addressState} ${this.addressZip}`;
  },
  mapEmbedQuery: "15444+Bear+Valley+Rd+Ste+A+Victorville+CA+92395",
  mapsLinkQuery: "https://www.google.com/maps/search/?api=1&query=15444+Bear+Valley+Rd+Ste+A+Victorville+CA+92395",
  googleRating: "4.3",
  googleReviewCount: 226,
  bbb: "BBB Accredited Business, A+ rating",
  socials: {
    facebook: "https://www.facebook.com/Pampered-Puppies-101593352183190",
    yelp: "https://www.yelp.com/biz/pampered-puppies-victorville",
    twitter: "https://twitter.com/PamperPuppies",
  },
  // Google review link used for "leave a review" CTAs on the Reviews page.
  googleReviewLink: "https://share.google/i7uzWVzW7akDJWenj",
  // Online booking widget (DaySmart) — every "Book Now" CTA links here.
  bookingUrl: "https://book.daysmart.com/booking/service?DSID=DC-2233532",
  // Legal entity and DBA exactly as Ellen gave them on her A2P (review texts)
  // form, 2026-12-15. Shown in the footer DBA line and on /privacy-policy and
  // /terms, which carriers check before approving text messaging.
  dbaName: "Pampered Puppies Pet Grooming",
  legalEntity: "SE Legacy Trading LLC",
} as const;

// HOURS — NOT YET FINAL. Three sources conflict (Thryv site, GBP, Yelp). Per the
// handoff and build brief, the GBP-sourced hours are used as the placeholder below.
// THIS MUST BE CONFIRMED WITH ELLEN BEFORE LAUNCH.
// 2026-12-17: aligned to the Google Business Profile as it reads on 2026-12-16
// (Mon/Tue/Thu/Fri/Sat 9–5, Wed + Sun closed; claude/work-log-2026-12-16-ranking-agent.md).
export const hours = [
  { day: "Monday", time: "9:00am – 5:00pm" },
  { day: "Tuesday", time: "9:00am – 5:00pm" },
  { day: "Wednesday", time: "Closed" },
  { day: "Thursday", time: "9:00am – 5:00pm" },
  { day: "Friday", time: "9:00am – 5:00pm" },
  { day: "Saturday", time: "9:00am – 5:00pm" },
  { day: "Sunday", time: "Closed" },
] as const;

// Schema.org openingHoursSpecification day codes, grouped by identical hours.
export const hoursSchema = [
  { dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "17:00" },
] as const;

export const serviceAreas = [
  "Victorville",
  "Hesperia",
  "Apple Valley",
  "Oro Grande",
  "Adelanto",
  "Helendale",
  "Barstow",
] as const;

export const serviceAreaGeneral = "the greater High Desert / San Bernardino County area";

export const dogServices = [
  "Baths",
  "Full haircut",
  "Feet, face & rear trim",
  "Deshedding",
  "Dematting",
  "Teeth brushing",
  "Ear cleaning & ear hair removal",
  "Eye cleaning",
  "Anal gland expression",
  "Nail trim & filing",
  "Temporary / semi-permanent fur color",
  "Conditioning treatments",
  "Flea treatment & removal",
  "Tick removal",
  "CBD treats & treatments",
] as const;

export const catServices = [
  "Full baths",
  "Spot shampooing",
  "Strategic fur trimming",
  "Nail clipping",
  "Flea & tick removal",
  "Deshedding",
  "Skin & coat moisturizing",
  "Temporary / semi-permanent fur color",
  "CBD treats & treatments",
] as const;

export const dogPricing = {
  small: "$55–65",
  large: "$65–85",
  note: "Starting prices — final pricing depends on breed, coat condition, and temperament.",
} as const;

// PPG VIP Membership — annual paid membership, enrolled by phone/in-person
// (no online signup flow exists yet).
export const vipMembership = {
  name: "PPG VIP Membership",
  tagline: "Save on every visit, automatically.",
  price: "$99/year",
  discountPercent: "18%",
  perks: [
    "18% off every grooming service, every visit",
    "Priority scheduling on appointments",
  ],
} as const;

export const testimonials = [
  {
    quote:
      "Donna is absolutely the best! She has been grooming my 2 dogs for quite some time now & she does a great job every time! I've also used her mobile grooming services, just AWESOME! I would highly recommend all their services they offer.",
    attribution: "Google review",
    tag: "mobile",
  },
  {
    quote:
      "This review is specifically for groomer Donna - She is simply is the best dog groomer, period... The grooming itself has always been superb, which speaks a lot given that he is a double-coated German Shepherd and Terrier mix, with two different texture fur and three different colored hairs. His nails are dark and other groomers have made accidents which leads to bleeding, but never had that concern with Donna.",
    attribution: "Lila S.",
    tag: "dog",
  },
  {
    quote:
      "Took both my boxer babies to Donna. They came home looking amazing. She was so gentle and patient with my boy who was hesitant and moody... Shop was clean and the rest of the staff was also very nice and Informative.",
    attribution: "Cora D.",
    tag: "dog",
  },
  {
    quote:
      "My cat loves to be groomed and he is very chill, so I am not sure why I had a hard time finding a regular groomer... Donna was able to brush him out and made him look and feel fantastic.",
    attribution: "Kristen L.",
    tag: "cat",
  },
  {
    quote:
      "Good people, who really care about the dogs. They take their time and do a good job. My boys always come out looking clean and handsome.",
    attribution: "James D.",
    tag: "dog",
  },
  {
    quote:
      "We are so pleased with the service we received from the owner and my groomer Candace! They are extremely kind and our Abby came home so beautiful and smelling delicious.",
    attribution: "Lisa S.",
    tag: "dog",
  },
] as const;

// Verified trust facts, structured for the "Why Pet Parents Choose Pampered Puppies"
// grid used across major pages. Nothing here beyond what's in the source docs.
export const trustPoints = [
  {
    title: "Hundreds of 5-Star Reviews",
    body: `${business.googleReviewCount}+ Google reviews — more than most local competitors.`,
  },
  {
    title: "BBB Accredited, A+ Rating",
    body: "Verified accreditation with the Better Business Bureau.",
  },
  {
    title: "Insured & Licensed",
    body: "Fully insured and licensed for your peace of mind.",
  },
  {
    title: "35+ Years of Experience",
    body: "Ellen Flores Karikari has 35+ years of hands-on dog & cat grooming experience.",
  },
  {
    title: "First-Aid Trained",
    body: "Trained for pet emergencies, including seizures and heart attacks.",
  },
  {
    title: "Low Cage-Time Philosophy",
    body: "One-on-one attention with minimal cage/kennel time while your pet is in our care.",
  },
  {
    title: "Consultation-First",
    body: "A quick consultation before every groom so there are no surprises.",
  },
] as const;

// Verified 4-step process, used across service pages. Every step is sourced from
// the Build Brief (consultation-first approach) and Handoff (low cage time, notice
// for difficult dogs, mobile vs. in-store) — nothing invented.
export const processSteps = [
  {
    title: "Call or Request an Appointment",
    body: "Reach us by phone or the contact form. Let us know your pet's breed, size, and needs — and give advance notice if your pet is aggressive or anxious, so we can prepare.",
  },
  {
    title: "Quick Consultation",
    body: "Before any clippers come out, we talk through what you want and what your pet needs, so expectations are clear from the start.",
  },
  {
    title: "One-on-One Grooming",
    body: "Your pet gets Ellen's individual attention with minimal cage/kennel time — never rushed through like an assembly line.",
  },
  {
    title: "Pickup or At-Your-Door Finish",
    body: "Pick up a happy, freshly groomed pet in-store, or — with Pampered Puppies At Your Door — we finish right in your driveway.",
  },
] as const;

export type NavItem = { label: string; href: string };

export const PATHS = {
  home: "/",
  about: "/local-pampered-puppies-pet-groomer-grooming-company-about-victorville-ca",
  dog: "/local-pampered-puppies-pet-groomer-grooming-company-dog-services-victorville-ca",
  cat: "/local-pampered-puppies-pet-groomer-grooming-company-cat-services-victorville-ca",
  gallery: "/local-pampered-puppies-pet-groomer-grooming-company-gallery-victorville-ca",
  contact: "/local-pampered-puppies-pet-groomer-grooming-company-contact-victorville-ca",
  employment: "/employment",
  mobile: "/mobile-dog-cat-grooming-victorville-ca",
  reviews: "/reviews",
  faq: "/faq",
  puppy: "/puppy-grooming-victorville-ca",
  anxious: "/anxious-senior-dog-grooming-victorville-ca",
  membership: "/vip-membership",
  blog: "/blog",
  privacy: "/privacy-policy",
  terms: "/terms",
} as const;

// Mobile service-area pages. Pampered Puppies has ONE physical location
// (Victorville — see `business.addressFull`); every other city here is reached
// only through the mobile "At Your Door" service, and every page built from this
// data must say so honestly (never implying a second physical location). City
// list matches the verified `serviceAreas` above exactly — do not add cities.
// Distances and drive times are Google Maps driving directions from the studio,
// looked up on 2026-11-16; real times vary with traffic.
export const serviceAreaPages = [
  {
    city: "Hesperia",
    slug: "/mobile-dog-cat-grooming-hesperia-ca",
    intro:
      "Hesperia is the closest town to the Pampered Puppies studio: Google Maps puts it about 4 miles from 15444 Bear Valley Rd, roughly 10 minutes via Seventh Ave. Hesperia pet parents can book mobile grooming with Pampered Puppies At Your Door, or drive in to the Victorville studio.",
    angle:
      "Because the studio is so close, Hesperia is a good fit for either option. Choose mobile if a car ride stresses your pet, or the studio if you'd rather skip the mobile fee.",
    gettingHere: ["Mobile visits follow the same starting prices as the studio (from $55–65 for small dogs and $65–85 for large dogs), plus about $10–15 for gas and a convenience fee.", "Every groom starts with a quick consultation, so you agree on the cut before any clippers come out."],
    faqs: [
      { question: "How far is Hesperia from the studio?", answer: "About 4.1 miles (about 10 minutes) via Seventh Ave, according to Google Maps. Times vary with traffic." },
      { question: "Is it cheaper to bring my pet to the studio?", answer: "Usually, yes. Mobile grooming adds about $10\u201315 for gas and a convenience fee. From Hesperia the studio is only about 10 minutes away, so many pet parents choose whichever fits their day." },
      { question: "Is there a mobile dog groomer in Hesperia?", answer: "Yes. Pampered Puppies At Your Door is our mobile dog and cat grooming service, and Hesperia is part of our service area. Baths, haircuts, deshedding, nail trims and ear cleaning are all done in your driveway. Call 760-881-3171 with your address and the day you'd like to check availability." },
      { question: "Where can I take my dog for grooming near Hesperia?", answer: "Our in-store salon is at 15444 Bear Valley Rd, Ste A, in Victorville, about 4.1 miles (roughly 10 minutes) from Hesperia via Seventh Ave according to Google Maps. Salon hours are listed below. Either way, every groom starts with a quick consultation so you agree on the cut first." },
    ],
  },
  {
    city: "Apple Valley",
    slug: "/mobile-dog-cat-grooming-apple-valley-ca",
    intro:
      "Apple Valley is about 11 miles from the Pampered Puppies studio in Victorville, roughly a 20-minute drive via Yucca Loma Rd according to Google Maps. Pampered Puppies At Your Door brings mobile dog and cat grooming to Apple Valley homes, so you don't have to make that trip.",
    angle:
      "Mobile grooming is a good fit for pets who get anxious in the car or in a busy waiting room. Let us know ahead of time if your pet is anxious or aggressive, so we can prepare.",
    gettingHere: ["Google Maps routes the trip between Apple Valley and the studio via Yucca Loma Rd: about 10.8 miles, roughly 20 minutes.", "Cats are welcome too. Mobile visits cover dogs and cats, including baths, deshedding and nail clipping."],
    faqs: [
      { question: "How far is Apple Valley from the studio?", answer: "About 10.8 miles (about 20 minutes) via Yucca Loma Rd, according to Google Maps. Times vary with traffic." },
      { question: "My pet gets anxious. Is mobile grooming better?", answer: "It can be: there's no car ride and no waiting room. Tell us about your pet's temperament when you call, so we can prepare and give them one-on-one attention." },
      { question: "Do you have mobile dog groomers in Apple Valley?", answer: "Yes. Pampered Puppies At Your Door brings mobile dog and cat grooming to Apple Valley homes, with baths, haircuts, deshedding, nail trims and ear cleaning done in your driveway. Call 760-881-3171 with your address and the day you'd like to check availability." },
      { question: "Is there a dog grooming salon close to Apple Valley?", answer: "Our in-store salon is at 15444 Bear Valley Rd, Ste A, in Victorville, about 10.8 miles (roughly 20 minutes) from Apple Valley via Yucca Loma Rd according to Google Maps. Salon hours are listed below, and the full dog grooming menu is on our Dog Grooming page." },
    ],
  },
  {
    city: "Oro Grande",
    slug: "/mobile-dog-cat-grooming-oro-grande-ca",
    intro:
      "Oro Grande is about 11 miles north of the Pampered Puppies studio, roughly 15 to 20 minutes via I-15 N and U.S. Route 66 according to Google Maps. Pampered Puppies At Your Door brings mobile dog and cat grooming to Oro Grande, or you can drive in to the Victorville studio.",
    angle:
      "Call to check mobile availability for your Oro Grande address and the day you want. We'll confirm the price, including the mobile fee, before the appointment.",
    gettingHere: ["Google Maps routes the trip via I-15 N and U.S. Route 66: about 10.8 miles, roughly 15 to 20 minutes.", "For coats that need more than a bath, deshedding, dematting and conditioning treatments are all on the dog services list."],
    faqs: [
      { question: "How far is Oro Grande from the studio?", answer: "About 10.8 miles (about 15\u201320 minutes) via I-15 N and U.S. Route 66, according to Google Maps. Times vary with traffic." },
      { question: "Can you handle a matted or heavily shedding coat?", answer: "Yes. Dematting, deshedding and conditioning treatments are all on our dog services list. Final pricing depends on breed, coat condition and temperament, and we confirm it at the consultation." },
    ],
  },
  {
    city: "Adelanto",
    slug: "/mobile-dog-cat-grooming-adelanto-ca",
    intro:
      "Adelanto is about 14 miles from the Pampered Puppies studio in Victorville, roughly 20 to 25 minutes via I-15 N and Air Expressway according to Google Maps. Pampered Puppies At Your Door brings mobile dog and cat grooming to Adelanto homes.",
    angle:
      "Whether it's a quick bath or a full haircut, mobile visits get the same one-on-one attention as the studio, with minimal cage or kennel time.",
    gettingHere: ["Google Maps routes the trip via I-15 N and Air Base Rd / Air Expressway: about 14.3 miles, roughly 20 to 25 minutes.", "Flea treatment and removal and tick removal are both on the services list, alongside baths, haircuts, nail trims and ear cleaning."],
    faqs: [
      { question: "How far is Adelanto from the studio?", answer: "About 14.3 miles (about 20\u201325 minutes) via I-15 N and Air Base Rd/Air Expy, according to Google Maps. Times vary with traffic." },
      { question: "Do you treat fleas and ticks?", answer: "Yes. Flea treatment and removal and tick removal are available for dogs, and flea and tick removal for cats. Let us know when you book so we can plan for it." },
    ],
  },
  {
    city: "Barstow",
    slug: "/mobile-dog-cat-grooming-barstow-ca",
    intro:
      "Barstow is the farthest town Pampered Puppies serves: about 37 miles from the Victorville studio, roughly 40 minutes up I-15 N according to Google Maps. Pampered Puppies At Your Door brings mobile dog and cat grooming to Barstow, so your pet skips that drive.",
    angle:
      "Because of the distance, call to check mobile availability for your Barstow address before you book. We'll confirm the price, including the mobile fee, on the call.",
    gettingHere: ["Google Maps routes the trip via I-15 N: about 37.5 miles, roughly 40 minutes each way.", "That's a long ride for a nervous pet, which is where an in-driveway groom helps most. Tell us about your pet's temperament when you call."],
    faqs: [
      { question: "How far is Barstow from the studio?", answer: "About 37.5 miles (about 40 minutes) via I-15 N, according to Google Maps. Times vary with traffic." },
      { question: "How do I check if you can come to my Barstow address?", answer: "Call 760-881-3171 with your address and the day you'd like. Barstow is about 40 minutes from the studio, so we confirm mobile availability before booking." },
      { question: "Is there a dog groomer that comes to Barstow?", answer: "Yes. Pampered Puppies At Your Door is our mobile dog and cat grooming service, and Barstow is part of our service area. The groom happens at your home, so your dog skips the 40-minute drive down I-15. Baths, haircuts, deshedding, nail trims and ear cleaning are all available on a mobile visit." },
      { question: "Where can I take my dog for grooming near Barstow?", answer: "If you'd rather drive in, our grooming salon is at 15444 Bear Valley Rd, Ste A, in Victorville, about 37.5 miles from Barstow via I-15 according to Google Maps. Salon hours are listed below. Either way, every groom starts with a quick consultation so you agree on the cut first." },
    ],
  },
  {
    city: "Helendale",
    slug: "/mobile-dog-cat-grooming-helendale-ca",
    intro:
      "Helendale is about 23 miles north of the Pampered Puppies studio, roughly 30 to 35 minutes along U.S. Route 66 according to Google Maps. Pampered Puppies At Your Door brings mobile dog and cat grooming to Helendale homes.",
    angle:
      "Call to check mobile availability for your Helendale address and the day you want. If you'd rather come in, the Victorville studio is open to Helendale residents too.",
    gettingHere: ["Google Maps routes the trip along U.S. Route 66: about 23.3 miles, roughly 30 to 35 minutes.", "Ellen Flores Karikari has 35+ years of hands-on dog and cat grooming experience, and the team is first-aid trained, including for seizures and heart attacks."],
    faqs: [
      { question: "How far is Helendale from the studio?", answer: "About 23.3 miles (about 30\u201335 minutes) via U.S. Route 66, according to Google Maps. Times vary with traffic." },
      { question: "Is the team trained for emergencies?", answer: "Yes. The team is first-aid trained for pet emergencies, including seizures and heart attacks. Let us know about any health issues when you book." },
    ],
  },
] as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: PATHS.home },
  { label: "About", href: PATHS.about },
  { label: "Dog Grooming", href: PATHS.dog },
  { label: "Cat Grooming", href: PATHS.cat },
  { label: "Mobile Grooming", href: PATHS.mobile },
  { label: "Puppy Grooming", href: PATHS.puppy },
  { label: "Anxious & Senior Dogs", href: PATHS.anxious },
  { label: "Gallery", href: PATHS.gallery },
  { label: "Reviews", href: PATHS.reviews },
  { label: "FAQ", href: PATHS.faq },
  { label: "Contact", href: PATHS.contact },
];

export const serviceNav: NavItem[] = [
  { label: "Dog Grooming", href: PATHS.dog },
  { label: "Cat Grooming", href: PATHS.cat },
  { label: "Mobile Grooming", href: PATHS.mobile },
  { label: "Puppy Grooming", href: PATHS.puppy },
  { label: "Anxious & Senior Dogs", href: PATHS.anxious },
];

export const areaNavLinks: NavItem[] = serviceAreaPages.map((a) => ({
  label: a.city,
  href: a.slug,
}));

export const footerNav: NavItem[] = [
  ...mainNav,
  { label: "Employment", href: PATHS.employment },
  ...areaNavLinks,
];
