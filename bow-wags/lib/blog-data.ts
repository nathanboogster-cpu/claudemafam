// Blog content. Every post is either a deep dive into a real, already-
// verified Bow Wags policy/service (temperament test, boarding suites,
// pricing) or general, well-established dog-care knowledge — never a
// fabricated claim about Bow Wags itself (no invented stats, awards,
// events, or testimonials). Written as structured content blocks so
// app/(site)/blog/[slug]/page.tsx can render every post the same way —
// mirrors the areaContent pattern used for service-area pages.

import {
  business,
  temperamentTest,
  vaccinationRequirements,
  boardingFeatures,
  boardingPricing,
  groomer,
  groomingServices,
  groomingEquipment,
  daycarePricing,
  daycarePlayrooms,
  daycareOutdoor,
  type ServiceSlug,
} from "./site-data";

export type BlogBlock = { type: "p"; text: string } | { type: "h2"; text: string } | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  eyebrow: string;
  publishedAt: string; // ISO date
  heroImage: { src: string; alt: string };
  body: BlogBlock[];
  relatedServiceSlugs: ServiceSlug[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-to-expect-at-your-dogs-temperament-test",
    title: "What to Expect at Your Dog's Temperament Test",
    metaDescription:
      "Every dog needs a temperament test before their first daycare or boarding stay at Bow Wags. Here's what the assessment covers and how to prepare.",
    excerpt:
      "Before your dog's first daycare or boarding stay, Bow Wags runs a temperament test. Here's what it actually involves.",
    eyebrow: "Before You Book",
    publishedAt: "2026-09-12",
    heroImage: { src: "/images/dog-lobby-husky.jpg", alt: "A dog relaxing inside the Bow Wags facility" },
    body: [
      {
        type: "p",
        text: `Before any dog's first daycare or boarding stay at Bow Wags, they need a ${temperamentTest.durationNote} temperament test (${temperamentTest.price}). It's a required step, but it's a simple one — here's what it's actually for and what to expect.`,
      },
      { type: "h2", text: "Why It's Required" },
      {
        type: "p",
        text: "Daycare and boarding at Bow Wags mean supervised group play, not solo confinement. The temperament test lets staff see how a dog behaves around other dogs and in a group setting before they're placed into a playroom, so everyone — dogs and staff alike — has a safe, predictable first day.",
      },
      { type: "h2", text: "What Happens During the Assessment" },
      {
        type: "p",
        text: "The assessment runs over several hours so staff can watch how your dog settles in, plays, and interacts as the day goes on — not just a quick first impression. It gives a much more accurate read on temperament than a five-minute meet-and-greet would.",
      },
      { type: "h2", text: "How to Prepare" },
      {
        type: "list",
        items: [
          `Bring current ${vaccinationRequirements.join(", ")} vaccination records — these are required for daycare and boarding.`,
          "Feed your dog a normal meal beforehand; there's no need to change their routine.",
          "Mention any behavioral notes to staff when you call to schedule — resource guarding, leash reactivity, or anything else worth knowing ahead of time.",
        ],
      },
      {
        type: "p",
        text: `Call ${business.phoneDisplay} to schedule your dog's temperament test — it only needs to happen once, before their very first daycare or boarding visit.`,
      },
    ],
    relatedServiceSlugs: ["dog-daycare", "dog-boarding"],
  },
  {
    slug: "no-cages-how-bow-wags-boarding-suites-work",
    title: "No Cages, No Problem: How Bow Wags' Boarding Suites Work",
    metaDescription:
      "Bow Wags boarding dogs sleep in private wooden suites, not cages — and every stay includes daycare. Here's how it actually works.",
    excerpt:
      "Boarding dogs at Bow Wags don't sleep in cages — they get private wooden suites, and a full day of daycare is part of every stay.",
    eyebrow: "Dog Boarding",
    publishedAt: "2026-09-12",
    heroImage: { src: "/images/boarding-dogs-resting.jpg", alt: "Dogs resting in a boarding suite at Bow Wags" },
    body: [
      {
        type: "p",
        text: "\"Boarding\" can bring to mind rows of stacked cages in a back room. That's not how it works at Bow Wags — boarding dogs sleep in private, custom wooden suites, and every overnight stay comes with a full day of supervised play, not just a place to sleep.",
      },
      { type: "h2", text: "What the Suites Are Actually Like" },
      {
        type: "list",
        items: boardingFeatures.map((f) => `${f.title}: ${f.body}`),
      },
      { type: "h2", text: "Daycare Is Part of Every Stay" },
      {
        type: "p",
        text: boardingPricing.daycareIncludedNote,
      },
      { type: "h2", text: "Bringing Comforts From Home" },
      {
        type: "p",
        text: "Owners are welcome to bring their dog's favorite bed, blanket, and toy for their stay. Bringing your dog's own food is encouraged too, to keep mealtime consistent — though if you'd rather Bow Wags feed the house food instead, that's an option for a small daily fee.",
      },
      {
        type: "p",
        text: `First time boarding with us? A ${temperamentTest.durationNote} temperament test (${temperamentTest.price}) and current ${vaccinationRequirements.join(", ")} vaccinations are required before your dog's first stay. Call ${business.phoneDisplay} to schedule.`,
      },
    ],
    relatedServiceSlugs: ["dog-boarding", "dog-daycare"],
  },
  {
    slug: "whats-included-in-a-full-service-groom",
    title: "What's Included in a Full-Service Groom at Bow Wags",
    metaDescription:
      "A look at what a full-service dog groom at Bow Wags actually includes, the comfort-focused equipment used, and the groomer behind every appointment.",
    excerpt:
      "From bathing to nail grinding, here's everything included in a full-service groom at Bow Wags — and the groomer behind every appointment.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-09-14",
    heroImage: { src: "/images/groomed-dog-bandana.jpg", alt: "Freshly groomed dog at Bow Wags" },
    body: [
      {
        type: "p",
        text: "\"Full-service grooming\" can mean different things at different places. At Bow Wags, it means a complete appointment — not just a quick bath — handled by one groomer from start to finish, for all breeds.",
      },
      { type: "h2", text: "What's Included" },
      {
        type: "list",
        items: [...groomingServices],
      },
      { type: "h2", text: "Equipment That Puts Your Dog First" },
      {
        type: "list",
        items: [...groomingEquipment],
      },
      { type: "h2", text: "Meet Your Groomer" },
      {
        type: "p",
        text: `${groomer.name} has groomed at Bow Wags since ${groomer.since}, with a background that goes back further still — she ${groomer.background[0].toLowerCase()} and ${groomer.background[1].toLowerCase()} before becoming a full groomer. Her guiding rule is simple: "${groomer.philosophy}." ${groomer.philosophyExplained}`,
      },
      {
        type: "list",
        items: [...groomer.certifications],
      },
      {
        type: "p",
        text: `Unlike daycare and boarding, grooming doesn't require a temperament test — appointments are simply booked by phone. Because pricing depends on breed, size, and coat condition, Bow Wags doesn't publish fixed grooming prices online. Call ${business.phoneDisplay} for current rates and to book an appointment.`,
      },
    ],
    relatedServiceSlugs: ["dog-grooming"],
  },
  {
    slug: "half-day-or-full-day-choosing-a-daycare-schedule",
    title: "Half Day or Full Day? Choosing the Right Daycare Schedule for Your Dog",
    metaDescription:
      "How to decide between half-day and full-day dog daycare at Bow Wags in Marietta, how often to come, and how size-matched playrooms keep group play safe.",
    excerpt:
      "Half day or full day, twice a week or every weekday? Here's how to pick a daycare schedule that leaves your dog happily tired, not worn out.",
    eyebrow: "Dog Daycare",
    publishedAt: "2026-12-12",
    heroImage: { src: "/images/indoor-playroom-group-1.jpg", alt: "Dogs playing together in an indoor daycare playroom at Bow Wags" },
    body: [
      {
        type: "p",
        text: `Most new daycare families ask the same two questions: should my dog come for a half day or a full day, and how many days a week? At Bow Wags a half day is ${daycarePricing.halfDay.note.toLowerCase()} (${daycarePricing.halfDay.price}) and a full day is ${daycarePricing.fullDay.note.toLowerCase()} (${daycarePricing.fullDay.price}). The right choice has less to do with price than with your dog's age, energy, and how they handle a busy room.`,
      },
      { type: "h2", text: "How Daycare Play Is Set Up" },
      {
        type: "p",
        text: "Dogs aren't all thrown into one big room. Play is split by size and fully supervised, indoors and out:",
      },
      {
        type: "list",
        items: [...daycarePlayrooms.map((r) => `${r.title}: ${r.body}`), ...daycareOutdoor],
      },
      {
        type: "p",
        text: "Size-matched groups matter because a playful Lab and a five-pound Yorkie play very differently. Keeping them apart lets each dog play at their own pace without getting bowled over or overwhelmed.",
      },
      { type: "h2", text: "When a Half Day Makes More Sense" },
      {
        type: "list",
        items: [
          "Young puppies, who need a lot of sleep and tire quickly in a group.",
          "Senior dogs, or dogs with joint stiffness, who enjoy company but not hours of running.",
          "Dogs still getting used to group play. A shorter first few visits help them finish on a good note.",
          "Days when you just need a few hours covered, like an appointment or a long meeting.",
        ],
      },
      { type: "h2", text: "When a Full Day Fits Better" },
      {
        type: "list",
        items: [
          "Young, high-energy dogs, especially herding and sporting breeds, who get restless and destructive when bored at home.",
          "Owners working a full day away. Doors open at 6:30 AM on weekdays and pickup runs until 6:30 PM.",
          "Dogs who already know the routine and settle into play, rest, and play again on their own.",
        ],
      },
      { type: "h2", text: "How Many Days a Week?" },
      {
        type: "p",
        text: "More isn't always better. Group play is real exercise and real social effort, and most dogs need downtime at home to recover. For many dogs, two or three days a week is a comfortable rhythm, with quieter days in between. Watch your dog the evening after daycare: a good nap and a normal appetite mean it's going well. If your dog seems sore, cranky, or too wired to settle, try shorter or fewer days for a while.",
      },
      { type: "h2", text: "Saving on Regular Visits" },
      {
        type: "p",
        text: `If daycare is part of your weekly routine, packages bring the daily price down. Current packages include ${daycarePricing.packages.map((p) => `${p.label.toLowerCase()} for ${p.price}`).join(", ")}. Bringing two dogs? Siblings get 20% off a second package.`,
      },
      { type: "h2", text: "Before Your Dog's First Day" },
      {
        type: "p",
        text: `Every new daycare dog starts with a ${temperamentTest.durationNote} (${temperamentTest.price}) and needs current ${vaccinationRequirements.join(", ")} vaccinations. If your dog has a health condition that affects how much activity they should get, check with your vet before booking full days. Call ${business.phoneDisplay} to schedule the temperament test and pick a schedule that suits your dog.`,
      },
    ],
    relatedServiceSlugs: ["dog-daycare"],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function formatBlogDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
