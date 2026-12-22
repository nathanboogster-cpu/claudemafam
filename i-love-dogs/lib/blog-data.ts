import { PATHS, serviceAreas, servicePath, townPages } from "./site-data";

// One post per service area and one per service (agency request). Town posts
// each take a different grooming topic; service posts are plain overviews of
// what each service includes and link to the deeper town posts, so the two
// sets don't compete for the same searches.
// Business facts come only from site-data (packages, warm tankless bath,
// chemical-free products, pickup and delivery, the team). Everything else is
// general, hedged grooming advice: no invented local details, drive times or
// medical claims, and health questions are pointed to a vet.

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string; // H1
  seoTitle: string; // <title>, 60 characters or fewer
  description: string;
  date: string; // ISO date, e.g. "2026-11-02"
  category: string;
  kind: "town" | "service";
  tag: string; // the town or the service the post is written for
  excerpt: string;
  content: BlogContentBlock[];
  relatedPath: string;
  relatedLabel: string;
};

const townPath = (city: string) => townPages.find((t) => t.city === city)?.slug ?? PATHS.home;

export const blogPostPath = (slug: string) => `${PATHS.blog}${slug}/`;

export const blogPosts: BlogPost[] = [
  {
    slug: "how-often-to-groom-your-dog-bryn-mawr",
    title: "How Often Should Your Dog Be Groomed? A Guide for Bryn Mawr Dog Owners",
    seoTitle: "How Often to Groom Your Dog | Bryn Mawr, PA",
    description:
      "How often to book a groom depends on your dog's coat. A plain guide for Bryn Mawr dog owners from I Love Dogs Pet Grooming on County Line Road.",
    date: "2026-11-02",
    category: "Grooming Tips",
    kind: "town",
    tag: "Bryn Mawr",
    excerpt: "There is no single schedule that suits every dog. Coat type, length and lifestyle all change the answer.",
    relatedPath: PATHS.dogGrooming,
    relatedLabel: "See our grooming packages and prices",
    content: [
      {
        type: "paragraph",
        text: "If you live in Bryn Mawr, our salon at 723 County Line Rd is right in town. One of the most common questions we hear is how often a dog should come in. There is no single schedule that suits every dog. Coat type, coat length and how your dog spends their days all change the answer.",
      },
      { type: "heading", text: "Start with your dog's coat" },
      {
        type: "list",
        items: [
          "Short, smooth coats usually need less salon time. A bath, brushing and a nail trim every so often keeps most of these dogs comfortable.",
          "Long or silky coats tangle more easily and tend to need regular brushing at home plus more frequent trims.",
          "Curly and wavy coats keep growing and can mat close to the skin, so many owners book these dogs on a steady routine.",
          "Thick double coats shed heavily at certain times of year, when a de-shedding treatment can help.",
        ],
      },
      { type: "heading", text: "Signs your dog is due" },
      {
        type: "list",
        items: [
          "You can hear nails clicking on hard floors.",
          "Hair is covering their eyes or getting tangled behind the ears.",
          "The coat feels greasy, smells, or has knots you can't brush out.",
          "Your dog keeps scratching or licking their paws. If it doesn't settle after a groom, ask your vet.",
        ],
      },
      { type: "heading", text: "Matching a package to the schedule" },
      {
        type: "paragraph",
        text: "Our Bath & Pamper (from $75) covers a gentle bath, blow dry, brushing and nail trim, which suits many dogs between bigger grooms. The Works (from $115) adds a full haircut or tidy-up trim, ear cleaning and a dog-safe cologne spritz. Full Spa Day (from $150) adds a skin and coat treatment such as de-shedding or deep conditioning, paw balm and teeth brushing. Prices are quoted when we meet your dog, because they depend on size, coat length, coat type and condition.",
      },
      {
        type: "paragraph",
        text: "Not sure where your dog fits? Call 610-525-7387 and we'll talk it through. Theresa has over 50 years of experience caring for dogs, and her daughter Jolie has 15 years of professional grooming experience.",
      },
    ],
  },
  {
    slug: "choosing-a-dog-grooming-package-rosemont",
    title: "Bath & Pamper, The Works or Full Spa Day? Choosing a Groom in Rosemont",
    seoTitle: "Choosing a Dog Grooming Package | Rosemont, PA",
    description:
      "Rosemont dog owners: what is in Bath & Pamper, The Works and Full Spa Day at I Love Dogs in Bryn Mawr, and how to pick the right one.",
    date: "2026-11-02",
    category: "Packages",
    kind: "town",
    tag: "Rosemont",
    excerpt: "Three packages, each building on the last. Here is how to tell which one your dog needs.",
    relatedPath: townPath("Rosemont"),
    relatedLabel: "Dog grooming for Rosemont, PA",
    content: [
      {
        type: "paragraph",
        text: "Rosemont sits just west of Bryn Mawr, close to our salon on County Line Road. When Rosemont owners call, the first question is often which package to book. We keep it simple: three packages, each building on the one before.",
      },
      { type: "heading", text: "Bath & Pamper, from $75" },
      {
        type: "paragraph",
        text: "A gentle bath, blow dry, brushing and nail trim. It's a good fit for short-coated dogs, and for longer coats that are already in good shape and just need freshening up between haircuts.",
      },
      { type: "heading", text: "The Works, from $115" },
      {
        type: "paragraph",
        text: "Everything in Bath & Pamper, plus a full haircut or tidy-up trim, ear cleaning and a dog-safe cologne spritz. Choose this when the coat has grown out, hair is in your dog's eyes, or the shape has gone.",
      },
      { type: "heading", text: "Full Spa Day, from $150" },
      {
        type: "paragraph",
        text: "Everything in The Works, plus a skin and coat treatment such as de-shedding or deep conditioning, paw balm and teeth brushing. It suits heavy shedders, dry or dull coats, and dogs who could use the extra attention.",
      },
      { type: "heading", text: "Still deciding?" },
      {
        type: "list",
        items: [
          "If your main worry is shedding, ask about Full Spa Day.",
          "If it's length or tangles, The Works is usually the one.",
          "If your dog just needs to be clean and trimmed, start with Bath & Pamper.",
        ],
      },
      {
        type: "paragraph",
        text: "Final prices are quoted when we meet your dog, based on size, coat length, coat type and condition. Call 610-525-7387 to book. If getting to the salon is hard, ask about pickup and delivery and we'll confirm whether we cover your Rosemont address.",
      },
    ],
  },
  {
    slug: "warm-dog-bath-haverford",
    title: "Dog Baths Near Haverford, PA: Why a Warm Bath Matters",
    seoTitle: "Dog Bath Near Haverford, PA | Warm Water Matters",
    description:
      "Why water temperature matters in a dog bath, what our bath and blow dry includes, and tips for bathing at home. For Haverford, PA dog owners.",
    date: "2026-11-02",
    category: "Bath Time",
    kind: "town",
    tag: "Haverford",
    excerpt: "A wet coat holds water against the skin, so a bath that runs cool leaves a dog cold fast.",
    relatedPath: townPath("Haverford"),
    relatedLabel: "Dog grooming for Haverford, PA",
    content: [
      {
        type: "paragraph",
        text: "Haverford sits between Bryn Mawr and Ardmore, near our salon on County Line Road. Every groom we do starts with a bath, and one thing we pay close attention to is something owners rarely think about: the water temperature.",
      },
      { type: "heading", text: "Why temperature matters" },
      {
        type: "paragraph",
        text: "A bath that starts warm and turns lukewarm halfway through is unpleasant for anyone, and dogs notice. A wet coat holds water against the skin, so a dog can feel chilled quickly, especially a big dog or one with a thick coat that takes longer to wash. Water that stays at a steady, comfortable temperature from start to finish keeps bath time pleasant.",
      },
      { type: "heading", text: "How we keep the bath warm" },
      {
        type: "paragraph",
        text: "We heat our water with a tankless system, so the bath stays warm from the first rinse to the last. There's no tank to run out halfway through a big dog. We also wash with chemical-free products.",
      },
      { type: "heading", text: "What a dog bath at our salon includes" },
      {
        type: "list",
        items: [
          "A bath in warm water with chemical-free products.",
          "A full blow dry, so the coat isn't left damp.",
          "Brushing to lift out loose hair and small tangles.",
          "A nail trim.",
        ],
      },
      {
        type: "paragraph",
        text: "That's our Bath & Pamper package, from $75. The Works (from $115) adds a full haircut or tidy-up trim, ear cleaning and a cologne spritz, and Full Spa Day (from $150) adds a skin and coat treatment, paw balm and teeth brushing.",
      },
      { type: "heading", text: "Bathing your dog at home" },
      {
        type: "list",
        items: [
          "Use water that feels comfortably warm on the inside of your wrist.",
          "Lay a towel in the tub so your dog doesn't slip.",
          "Rinse thoroughly so no shampoo is left in the coat.",
          "Dry them well afterwards so they don't stay damp and cold.",
          "If your dog's skin looks red, flaky or itchy, check with your vet.",
        ],
      },
      {
        type: "paragraph",
        text: "Call 610-525-7387 to book a groom. Theresa has over 50 years of experience caring for dogs, and she and her daughter Jolie work side by side at the salon.",
      },
    ],
  },
  {
    slug: "dog-nail-care-between-grooms-ardmore",
    title: "Nail Care Between Grooms: A Guide for Ardmore Dog Owners",
    seoTitle: "Dog Nail Care Between Grooms | Ardmore, PA",
    description:
      "How to tell when your dog's nails are too long and how to keep them comfortable between grooms. For Ardmore dog owners, from I Love Dogs in Bryn Mawr.",
    date: "2026-11-02",
    category: "Grooming Tips",
    kind: "town",
    tag: "Ardmore",
    excerpt: "If you can hear your dog coming across the kitchen floor, their nails are probably due.",
    relatedPath: townPath("Ardmore"),
    relatedLabel: "Dog grooming for Ardmore, PA",
    content: [
      {
        type: "paragraph",
        text: "Ardmore spans Lower Merion and Haverford townships, and it's one of the towns our Bryn Mawr salon serves. Nails are easy to forget between grooms, but they make a real difference to how comfortable a dog is on their feet.",
      },
      { type: "heading", text: "Signs nails are too long" },
      {
        type: "list",
        items: [
          "You can hear clicking on hard floors.",
          "Nails touch the ground when your dog is standing still.",
          "Your dog slips more on smooth floors.",
          "Dewclaws, on the inside of the leg, are curling around.",
        ],
      },
      { type: "heading", text: "Why it matters" },
      {
        type: "paragraph",
        text: "Long nails can change the way a dog stands and walks, and they're more likely to catch or split. If a nail is cracked, bleeding or your dog is limping, call your vet rather than trying to fix it at home.",
      },
      { type: "heading", text: "Between grooms" },
      {
        type: "list",
        items: [
          "Check the nails every couple of weeks.",
          "Walks on pavement can wear nails down a little, but they rarely replace trimming.",
          "If you trim at home, take off small amounts. Dark nails make the quick hard to see.",
          "Handle your dog's paws often so trims feel normal.",
        ],
      },
      {
        type: "paragraph",
        text: "Every one of our packages includes a nail trim, starting with Bath & Pamper from $75. Ardmore owners can drop off at 723 County Line Rd, or call 610-525-7387 to ask about pickup and delivery from your address.",
      },
    ],
  },
  {
    slug: "what-de-shedding-does-villanova",
    title: "What De-Shedding Does for Your Dog's Coat: A Villanova Guide",
    seoTitle: "What De-Shedding Does for Your Dog | Villanova, PA",
    description:
      "What a de-shedding treatment is, which dogs benefit and how to manage shedding at home. For Villanova dog owners, from I Love Dogs in Bryn Mawr.",
    date: "2026-11-02",
    category: "Coat Care",
    kind: "town",
    tag: "Villanova",
    excerpt: "If your floors and sofa are covered in fur, a de-shedding treatment can help.",
    relatedPath: townPath("Villanova"),
    relatedLabel: "Dog grooming for Villanova, PA",
    content: [
      {
        type: "paragraph",
        text: "Villanova spans Radnor and Lower Merion townships and is one of the towns our Bryn Mawr salon serves. If your floors, car and sofa are covered in fur, a de-shedding treatment can help.",
      },
      { type: "heading", text: "What de-shedding is" },
      {
        type: "paragraph",
        text: "Many dogs have a soft undercoat beneath their outer coat. When it loosens, it tends to get trapped rather than falling out cleanly. De-shedding works that loose undercoat out during the groom, so less of it ends up around your home.",
      },
      { type: "heading", text: "Dogs that benefit most" },
      {
        type: "list",
        items: [
          "Thick, double-coated dogs.",
          "Dogs going through a seasonal heavy shed.",
          "Dogs whose coat feels dense or packed down.",
        ],
      },
      { type: "heading", text: "A word on shaving" },
      {
        type: "paragraph",
        text: "It can be tempting to shave a heavy shedder, but a double coat helps protect the skin and doesn't always grow back the same. Ask us before deciding. A de-shedding treatment is often the better first step.",
      },
      { type: "heading", text: "Helping at home" },
      {
        type: "list",
        items: [
          "Brush a few times a week, more during heavy sheds.",
          "Use a brush suited to your dog's coat type.",
          "If shedding comes with bald patches, sores or itching, see your vet.",
        ],
      },
      {
        type: "paragraph",
        text: "De-shedding is one of the skin and coat treatments in our Full Spa Day, from $150, alongside paw balm and teeth brushing. Call 610-525-7387 to book or to ask about pickup and delivery from Villanova.",
      },
    ],
  },
  {
    slug: "haircut-or-tidy-up-trim-wynnewood",
    title: "Haircut or Tidy-Up Trim? Picking the Right Cut in Wynnewood",
    seoTitle: "Dog Haircut or Tidy-Up Trim? | Wynnewood, PA",
    description:
      "The difference between a full dog haircut and a tidy-up trim, and how to choose. For Wynnewood dog owners, from I Love Dogs Pet Grooming in Bryn Mawr.",
    date: "2026-11-02",
    category: "Haircuts",
    kind: "town",
    tag: "Wynnewood",
    excerpt: "Both come with The Works. Which one your dog needs depends on how much has grown out.",
    relatedPath: townPath("Wynnewood"),
    relatedLabel: "Dog grooming for Wynnewood, PA",
    content: [
      {
        type: "paragraph",
        text: "Wynnewood is in Lower Merion Township, east of Ardmore, and it's one of the towns our Bryn Mawr salon serves. Our package The Works includes either a full haircut or a tidy-up trim. Here's how to tell which one your dog needs.",
      },
      { type: "heading", text: "A full haircut" },
      {
        type: "paragraph",
        text: "A full haircut takes the whole coat to a new length and shape. It suits dogs whose coat has grown out, is starting to tangle, or has lost its shape, and owners who want a shorter, easier coat for a while.",
      },
      { type: "heading", text: "A tidy-up trim" },
      {
        type: "paragraph",
        text: "A tidy-up trim keeps the current style and neatens the areas that grow fastest or get messy, such as the face, eyes, feet and rear. It suits dogs whose coat is already a length you like.",
      },
      { type: "heading", text: "Questions to ask yourself" },
      {
        type: "list",
        items: [
          "Is hair getting in your dog's eyes or mouth?",
          "Are there tangles you can't brush out at home?",
          "Do you want a lower-maintenance length?",
          "Is your dog comfortable in the current coat?",
        ],
      },
      {
        type: "paragraph",
        text: "If you're unsure, tell us what you'd like when you call 610-525-7387 and we'll suggest the right cut. The Works starts at $115 and also includes a gentle bath, blow dry, brushing, nail trim, ear cleaning and a dog-safe cologne spritz. Wynnewood owners can ask about pickup and delivery too.",
      },
    ],
  },
  {
    slug: "dog-grooming-pickup-and-delivery-havertown",
    title: "How Dog Grooming Pickup and Delivery Works in Havertown",
    seoTitle: "Dog Grooming Pickup & Delivery | Havertown, PA",
    description:
      "How pickup and delivery works with I Love Dogs Pet Grooming for Havertown dog owners: what to expect, and how to check we cover your address.",
    date: "2026-11-02",
    category: "Pickup & Delivery",
    kind: "town",
    tag: "Havertown",
    excerpt: "We pick your dog up, groom them at our salon and bring them home clean.",
    relatedPath: PATHS.pickup,
    relatedLabel: "Read more about pickup and delivery",
    content: [
      {
        type: "paragraph",
        text: "Havertown is in Haverford Township, Delaware County, and it's one of the towns our Bryn Mawr salon serves. If a busy day makes the drive hard, pickup and delivery can help. We pick your dog up, groom them at our salon and bring them home clean.",
      },
      { type: "heading", text: "How it works" },
      {
        type: "list",
        items: [
          "Call us at 610-525-7387 and tell us your address, so we can confirm we cover it.",
          "We pick up your dog.",
          "We groom them at our salon on County Line Road, with a warm bath and chemical-free products.",
          "We bring your dog home.",
        ],
      },
      { type: "heading", text: "Every groom happens at the salon" },
      {
        type: "paragraph",
        text: "Pickup and delivery isn't grooming at your house. Your dog is groomed at our salon, then brought back to you.",
      },
      { type: "heading", text: "Getting ready" },
      {
        type: "list",
        items: [
          "Let us know about anything that matters for your dog, such as a sensitive spot.",
          "Tell us which package you'd like: Bath & Pamper, The Works or Full Spa Day.",
        ],
      },
      {
        type: "paragraph",
        text: "Packages start at $75 for Bath & Pamper. Call 610-525-7387 with your Havertown address to check pickup coverage and book.",
      },
    ],
  },
  {
    slug: "dog-ear-cleaning-basics-gladwyne",
    title: "Ear Cleaning Basics for Gladwyne Dog Owners",
    seoTitle: "Dog Ear Cleaning Basics | Gladwyne, PA",
    description:
      "Why dogs' ears need regular attention, what to watch for and when to see a vet. For Gladwyne dog owners, from I Love Dogs Pet Grooming in Bryn Mawr.",
    date: "2026-11-02",
    category: "Grooming Tips",
    kind: "town",
    tag: "Gladwyne",
    excerpt: "Floppy and hairy ears trap moisture and dirt. A little regular care goes a long way.",
    relatedPath: townPath("Gladwyne"),
    relatedLabel: "Dog grooming for Gladwyne, PA",
    content: [
      {
        type: "paragraph",
        text: "Gladwyne is in Lower Merion Township, and it's one of the towns our Bryn Mawr salon serves. Ears are easy to overlook, but they're one of the places where regular care makes a difference.",
      },
      { type: "heading", text: "Why some ears need more attention" },
      {
        type: "paragraph",
        text: "Floppy ears and ears with a lot of hair inside let less air in, so moisture and dirt can build up. Dogs who swim or are bathed often may also need their ears checked more.",
      },
      { type: "heading", text: "What to look for" },
      {
        type: "list",
        items: [
          "A little light-colored wax is normal.",
          "Redness, swelling, a strong smell or dark discharge is not. See your vet.",
          "So is frequent head shaking, scratching at the ears or tilting the head.",
        ],
      },
      { type: "heading", text: "At home" },
      {
        type: "list",
        items: [
          "Wipe only the parts of the ear you can see, with a soft cloth or cotton pad.",
          "Never push anything deep into the ear canal.",
          "Dry ears gently after baths and swims.",
          "Only use ear cleaners recommended for dogs.",
        ],
      },
      {
        type: "paragraph",
        text: "Ear cleaning is part of The Works, from $115, together with a full haircut or tidy-up trim and everything in Bath & Pamper. Full Spa Day includes it too. Call 610-525-7387 to book, or ask about pickup and delivery from Gladwyne.",
      },
    ],
  },
  {
    slug: "why-teeth-brushing-matters-radnor",
    title: "Why Teeth Brushing Is Part of Our Full Spa Day: A Radnor Guide",
    seoTitle: "Why Brush Your Dog's Teeth? | Radnor, PA",
    description:
      "Why teeth brushing matters for dogs, how to start at home and when to see a vet. For Radnor dog owners, from I Love Dogs Pet Grooming in Bryn Mawr.",
    date: "2026-11-02",
    category: "Spa Care",
    kind: "town",
    tag: "Radnor",
    excerpt: "Brushing is one of the simplest things you can do for your dog's mouth.",
    relatedPath: townPath("Radnor"),
    relatedLabel: "Dog grooming for Radnor, PA",
    content: [
      {
        type: "paragraph",
        text: "Radnor is in Radnor Township, Delaware County, west of Villanova, and it's one of the Main Line towns our Bryn Mawr salon serves. Teeth brushing is part of our Full Spa Day, and it's worth keeping up at home too.",
      },
      { type: "heading", text: "Why brushing helps" },
      {
        type: "paragraph",
        text: "Regular brushing helps remove plaque before it builds up. It's one of the simplest things you can do for your dog's mouth, and many dogs get used to it with patience.",
      },
      { type: "heading", text: "What brushing doesn't replace" },
      {
        type: "paragraph",
        text: "Brushing during a groom or at home is not a dental cleaning. If your dog has very bad breath, red or bleeding gums, loose teeth or trouble eating, see your vet.",
      },
      { type: "heading", text: "Starting at home" },
      {
        type: "list",
        items: [
          "Use a toothpaste made for dogs. Human toothpaste isn't safe for them.",
          "Start by letting your dog lick a little paste off your finger.",
          "Brush a few teeth at a time and build up slowly.",
          "Keep it short and finish with praise.",
        ],
      },
      {
        type: "paragraph",
        text: "Full Spa Day, from $150, includes teeth brushing, paw balm and a skin and coat treatment such as de-shedding or deep conditioning, plus everything in The Works. Call 610-525-7387 to book, or to ask about pickup and delivery from your Radnor address.",
      },
    ],
  },
  {
    slug: "whats-included-bath-and-pamper",
    title: "What's Included in a Bath & Pamper Groom, and Who It's For",
    seoTitle: "What's in a Bath & Pamper Dog Groom | I Love Dogs",
    description:
      "Bath & Pamper at I Love Dogs in Bryn Mawr, from $75: a gentle bath, blow dry, brushing and nail trim. What each step does and which dogs it suits.",
    date: "2026-11-02",
    category: "Services",
    kind: "service",
    tag: "Bath & Pamper",
    excerpt: "Our simplest package: a gentle bath, blow dry, brushing and nail trim, from $75.",
    relatedPath: `${PATHS.dogGrooming}#pricing`,
    relatedLabel: "See all three packages and prices",
    content: [
      {
        type: "paragraph",
        text: "Bath & Pamper is our simplest package, from $75. It covers four things: a gentle bath, a blow dry, brushing and a nail trim. Here's what each one does, and which dogs it suits best.",
      },
      { type: "heading", text: "A gentle bath" },
      {
        type: "paragraph",
        text: "We wash with chemical-free products, and our water is heated by a tankless system, so the bath stays warm from the first rinse to the last. That steady warmth matters to a lot of dogs. Our post for Haverford owners explains why a warm bath matters.",
      },
      { type: "heading", text: "A blow dry" },
      {
        type: "paragraph",
        text: "Drying properly matters as much as washing. A coat that's left damp can tangle and stay cold against the skin, especially on longer or thicker coats.",
      },
      { type: "heading", text: "Brushing" },
      {
        type: "paragraph",
        text: "Brushing lifts out loose hair and small tangles before they become mats, and leaves the coat neat.",
      },
      { type: "heading", text: "A nail trim" },
      {
        type: "paragraph",
        text: "Long nails can change the way a dog stands and walks. Every package includes a trim. Our post for Ardmore owners covers nail care between visits.",
      },
      { type: "heading", text: "Who it suits" },
      {
        type: "list",
        items: [
          "Short-coated dogs that don't need a haircut.",
          "Longer coats that were cut recently and just need freshening up.",
          "Dogs who need to be clean and comfortable between bigger grooms.",
        ],
      },
      {
        type: "paragraph",
        text: "Need a haircut or ear cleaning too? That's The Works, from $115. Prices are quoted when we meet your dog, based on size, coat length, coat type and condition. Call 610-525-7387 to book.",
      },
    ],
  },
  {
    slug: "whats-included-the-works",
    title: "The Works: What Happens During a Full Groom at I Love Dogs",
    seoTitle: "What's in The Works Dog Groom | I Love Dogs",
    description:
      "The Works at I Love Dogs in Bryn Mawr, from $115: everything in Bath & Pamper plus a haircut or tidy-up trim, ear cleaning and a dog-safe cologne spritz.",
    date: "2026-11-02",
    category: "Services",
    kind: "service",
    tag: "The Works",
    excerpt: "Everything in Bath & Pamper, plus a haircut or tidy-up trim, ear cleaning and a cologne spritz, from $115.",
    relatedPath: `${PATHS.dogGrooming}#pricing`,
    relatedLabel: "See all three packages and prices",
    content: [
      {
        type: "paragraph",
        text: "The Works, from $115, is our full groom. It includes everything in Bath & Pamper (a gentle bath, blow dry, brushing and nail trim), plus three more things.",
      },
      { type: "heading", text: "A full haircut or tidy-up trim" },
      {
        type: "paragraph",
        text: "A full haircut takes the whole coat to a new length and shape. A tidy-up trim keeps the current style and neatens the face, eyes, feet and rear. Our post for Wynnewood owners explains how to choose between them.",
      },
      { type: "heading", text: "Ear cleaning" },
      {
        type: "paragraph",
        text: "Floppy and hairy ears can trap moisture and dirt, so they benefit from regular cleaning. Our post for Gladwyne owners covers ear care at home and the signs that mean a trip to the vet.",
      },
      { type: "heading", text: "A dog-safe cologne spritz" },
      {
        type: "paragraph",
        text: "A light finishing spritz with a cologne made for dogs.",
      },
      { type: "heading", text: "Who it suits" },
      {
        type: "list",
        items: [
          "Dogs whose coat has grown out or lost its shape.",
          "Dogs with hair in their eyes or tangles you can't brush out.",
          "Floppy-eared dogs that need their ears cleaned.",
        ],
      },
      {
        type: "paragraph",
        text: "Want a skin and coat treatment, paw balm and teeth brushing as well? That's Full Spa Day, from $150. Prices are quoted when we meet your dog. Call 610-525-7387 to book.",
      },
    ],
  },
  {
    slug: "whats-included-full-spa-day",
    title: "Full Spa Day Explained: Skin and Coat Treatment, Paw Balm and Teeth Brushing",
    seoTitle: "What's in a Full Spa Day Dog Groom | I Love Dogs",
    description:
      "Full Spa Day at I Love Dogs in Bryn Mawr, from $150: everything in The Works plus a skin and coat treatment, paw balm and teeth brushing.",
    date: "2026-11-02",
    category: "Services",
    kind: "service",
    tag: "Full Spa Day",
    excerpt: "Our most complete package: everything in The Works, plus a skin and coat treatment, paw balm and teeth brushing, from $150.",
    relatedPath: `${PATHS.dogGrooming}#pricing`,
    relatedLabel: "See all three packages and prices",
    content: [
      {
        type: "paragraph",
        text: "Full Spa Day, from $150, is our most complete package. It includes everything in The Works (the bath, blow dry, brushing, nail trim, haircut or tidy-up trim, ear cleaning and cologne spritz), plus three extras.",
      },
      { type: "heading", text: "A skin and coat treatment" },
      {
        type: "paragraph",
        text: "This is either de-shedding or deep conditioning, chosen for your dog's coat. De-shedding works out loose undercoat, which helps heavy shedders; our post for Villanova owners covers it in detail. Deep conditioning can help a coat that feels dry or looks dull.",
      },
      { type: "heading", text: "Paw balm" },
      {
        type: "paragraph",
        text: "Paw pads can get dry and rough, particularly in cold weather or after a lot of walking on pavement. Paw balm helps keep them soft. If a pad is cracked deeply, bleeding or your dog is limping, see your vet.",
      },
      { type: "heading", text: "Teeth brushing" },
      {
        type: "paragraph",
        text: "Brushing helps remove plaque before it builds up. It doesn't replace a dental cleaning at the vet. Our post for Radnor owners explains how to start brushing at home.",
      },
      { type: "heading", text: "Who it suits" },
      {
        type: "list",
        items: [
          "Heavy shedders and thick double coats.",
          "Dogs with a dry or dull coat.",
          "Dogs who could use the full treatment, from nose to paws.",
        ],
      },
      {
        type: "paragraph",
        text: "Prices are quoted when we meet your dog, based on size, coat length, coat type and condition. Call 610-525-7387 to book.",
      },
    ],
  },
  {
    slug: "is-pickup-and-delivery-right-for-your-dog",
    title: "Is Dog Grooming Pickup and Delivery Right for You?",
    seoTitle: "Is Grooming Pickup & Delivery Right for You?",
    description:
      "Who dog grooming pickup and delivery from I Love Dogs in Bryn Mawr suits best, what to ask when you call, and how to check we cover your address.",
    date: "2026-11-02",
    category: "Services",
    kind: "service",
    tag: "Pickup & Delivery",
    excerpt: "We pick your dog up, groom them at the salon and bring them home. Here's who it helps most.",
    relatedPath: PATHS.pickup,
    relatedLabel: "Read more about pickup and delivery",
    content: [
      {
        type: "paragraph",
        text: "Pickup and delivery means we pick your dog up, groom them at our salon on County Line Road in Bryn Mawr, and bring them home clean. It isn't grooming at your house: every groom happens at the salon. Our post for Havertown owners walks through each step.",
      },
      { type: "heading", text: "Who it helps most" },
      {
        type: "list",
        items: [
          "Owners whose workday makes a salon drop-off hard.",
          "Anyone without easy access to a car.",
          "Owners with more than one dog to get to and from the salon.",
        ],
      },
      { type: "heading", text: "What to ask when you call" },
      {
        type: "list",
        items: [
          "Whether we cover your address. We confirm this for every booking.",
          "Which package your dog needs: Bath & Pamper, The Works or Full Spa Day.",
          "Anything about your dog we should know, such as a sensitive spot.",
        ],
      },
      { type: "heading", text: "Where we serve" },
      {
        type: "paragraph",
        text: `We serve ${serviceAreas.join(", ")} and the greater Eastern Main Line. Call 610-525-7387 with your address to check pickup coverage and book.`,
      },
    ],
  },
  {
    slug: "puppys-first-groom-radnor",
    title: "When Should Your Puppy Have Their First Groom? A Guide for Radnor Families",
    seoTitle: "Puppy's First Dog Groom | Radnor, PA",
    description:
      "When to book a puppy's first grooming visit and how to make it a good one. For Radnor, PA families, from I Love Dogs Pet Grooming in Bryn Mawr.",
    date: "2026-12-01",
    category: "Puppy Care",
    kind: "town",
    tag: "Radnor",
    excerpt: "A puppy's first visit sets the tone for every groom after it. Here's how we keep it gentle.",
    relatedPath: townPath("Radnor"),
    relatedLabel: "Dog grooming for Radnor, PA",
    content: [
      {
        type: "paragraph",
        text: "Radnor is about 4 miles east of our salon on County Line Road in Bryn Mawr, roughly a 13-minute drive. Puppies are welcome here, and a first groom is a little different from a regular one: the goal isn't a big transformation, it's a calm, positive introduction to being handled, bathed and brushed.",
      },
      { type: "heading", text: "When to start" },
      {
        type: "paragraph",
        text: "There's no single age that's right for every puppy. Many owners wait until their puppy is settled into their vaccination schedule before a first grooming visit, since a trip out and being handled by someone new is easier once a puppy feels secure. Ask your vet what timing makes sense for your puppy specifically.",
      },
      { type: "heading", text: "Why we start gentle" },
      {
        type: "paragraph",
        text: "A puppy's first visit with us is usually a Bath & Pamper (from $75): a gentle bath, blow dry, brushing and a nail trim. There's no haircut pressure on visit one. The point is helping your puppy get comfortable with the sound of a dryer, the feel of being brushed, and having their paws handled, all in a warm bath from our tankless system.",
      },
      { type: "heading", text: "What to expect" },
      {
        type: "list",
        items: [
          "Call 610-525-7387 to book, and mention it's a first visit so we can plan accordingly.",
          "Drop your puppy off at 723 County Line Rd, or ask about pickup and delivery from your Radnor address.",
          "The groom itself: a warm bath, chemical-free products, and gentle handling throughout.",
          "Collect your puppy, clean and a little more used to the salon than before.",
        ],
      },
      { type: "heading", text: "Helping between visits" },
      {
        type: "list",
        items: [
          "Handle your puppy's paws, ears and mouth often at home, in short, calm sessions, so being touched there feels normal.",
          "Keep early visits short and positive rather than trying to do everything at once.",
          "If your puppy seems sore or in pain when handled, check with your vet.",
        ],
      },
      {
        type: "paragraph",
        text: "When your puppy is ready for a first real haircut, The Works (from $115) adds that in, plus ear cleaning. Call 610-525-7387 to talk through timing for your Radnor puppy, or ask about pickup and delivery.",
      },
    ],
  },
  {
    slug: "keeping-a-doodle-coat-mat-free",
    title: "Keeping a Doodle or Poodle Coat Mat-Free Between Grooms",
    seoTitle: "Doodle & Poodle Mat Prevention | I Love Dogs",
    description:
      "Where doodle and poodle coats tend to mat and how to stay ahead of it between grooms. From I Love Dogs in Bryn Mawr, PA.",
    date: "2026-12-04",
    category: "Coat Care",
    kind: "service",
    tag: "Doodle & Poodle Grooming",
    excerpt: "Curly and wavy coats keep growing, and they mat close to the skin if brushing falls behind.",
    relatedPath: `${PATHS.dogGrooming}doodle-grooming/`,
    relatedLabel: "Doodle & Poodle Grooming",
    content: [
      {
        type: "paragraph",
        text: "Goldendoodles, labradoodles, bernedoodles and poodles have curly or wavy coats that keep growing, which is part of why owners love them and part of why they take more upkeep than a short-coated dog. We groom doodles and poodles through The Works (from $115) or Full Spa Day (from $150), both with a full haircut or tidy-up trim.",
      },
      { type: "heading", text: "Where mats tend to form" },
      {
        type: "paragraph",
        text: "Curly and wavy coats mat close to the skin, and it usually happens in the same few spots: behind the ears, under the legs, and around the collar. These are places that get less brushing at home and more friction, so they're worth checking often, not just when the rest of the coat looks due.",
      },
      { type: "heading", text: "Staying ahead of mats" },
      {
        type: "list",
        items: [
          "Brush behind the ears, under the legs and around the collar between visits, not just the parts of the coat you can see.",
          "Book regular doodle and poodle grooms. Ask us how often suits your dog's coat and the length you like.",
          "Tell us the length and style you'd like when you call, so we know what we're working toward.",
        ],
      },
      { type: "heading", text: "Ears need attention too" },
      {
        type: "paragraph",
        text: "Floppy, hairy ears are common in doodles and poodles, which is why ear cleaning is part of The Works. Between visits, check your dog's ears for buildup or odor, and ask your vet about anything that looks red, swollen, or seems to bother your dog.",
      },
      {
        type: "paragraph",
        text: "Call 610-525-7387 to book your doodle or poodle's next groom, or ask about pickup and delivery from your address.",
      },
    ],
  },
  {
    slug: "winter-paw-care-salt-ice-dry-pads",
    title: "Winter Paw Care: Salt, Ice and Dry Pads on the Main Line",
    seoTitle: "Winter Paw Care for Dogs | Bryn Mawr, PA",
    description:
      "Sidewalk salt, ice balls between the toes and cracked pads: how to look after your dog's paws this winter. From I Love Dogs in Bryn Mawr, PA.",
    date: "2026-12-12",
    category: "Seasonal Care",
    kind: "service",
    tag: "Full Spa Day",
    excerpt: "Salted sidewalks and cold, dry air are hard on paws. A few simple habits keep them comfortable until spring.",
    relatedPath: `${PATHS.dogGrooming}#pricing`,
    relatedLabel: "See Full Spa Day and our other packages",
    content: [
      {
        type: "paragraph",
        text: "Once the first freeze hits, sidewalks and driveways from Bryn Mawr to Havertown get a coat of rock salt and de-icer. It keeps people on their feet, but it's rough on dogs. Add cold, dry air and the occasional slushy walk, and winter is the season when paws need the most attention.",
      },
      { type: "heading", text: "What winter does to paws" },
      {
        type: "list",
        items: [
          "Salt and de-icer crystals get stuck between the toes and can sting, especially if a pad is already dry or cracked.",
          "Dogs lick their feet clean after a walk, so whatever is on the sidewalk can end up in their mouth.",
          "Snow packs into the fur between the pads and freezes into hard little ice balls that make walking uncomfortable.",
          "Cold, dry air and heated homes can leave pads rough and cracked.",
        ],
      },
      { type: "heading", text: "Simple habits after every walk" },
      {
        type: "list",
        items: [
          "Keep an old towel and a bowl of lukewarm water by the door, and wipe each paw when you come in, including between the toes.",
          "Dry the feet fully. Damp fur between the pads is what picks up the next round of snow and salt.",
          "Where you can, walk your dog on grass or snow rather than freshly salted pavement.",
          "Wipe up any spilled antifreeze in the garage or driveway right away. It tastes sweet to dogs and is very dangerous if licked.",
        ],
      },
      { type: "heading", text: "Keep the fur between the pads short" },
      {
        type: "paragraph",
        text: "Long, fluffy feet collect ice and salt. In The Works (from $115), a tidy-up trim neatens the feet along with the face, eyes and rear, which helps cut down on those ice balls. If your dog's coat already has a style you like, just ask us to keep the feet short for winter.",
      },
      { type: "heading", text: "Dry or cracked pads" },
      {
        type: "paragraph",
        text: "Our Full Spa Day (from $150) includes paw balm, to help keep paw pads soft, along with a skin and coat treatment and teeth brushing. It's a good fit for dogs whose pads tend to dry out in the colder months. Between grooms, ask your vet which paw balm or protective wax they suggest, and consider booties if your dog will wear them.",
      },
      {
        type: "paragraph",
        text: "If a pad is bleeding or deeply cracked, your dog is limping, or they keep licking or chewing one foot, that's a reason to see your vet, not a groomer.",
      },
      { type: "heading", text: "Bath time in the cold" },
      {
        type: "paragraph",
        text: "Winter baths are easier when the water stays warm. Ours is heated by a tankless system, so it doesn't run cold halfway through, and every package includes a full blow dry, so your dog doesn't go back out into the cold with a damp coat.",
      },
      {
        type: "paragraph",
        text: "Call 610-525-7387 to book a winter groom at 723 County Line Rd, or ask about pickup and delivery from your address. We'll confirm whether we cover it.",
      },
    ],
  },
  {
    slug: "how-to-brush-your-dog-at-home",
    title: "How to Brush Your Dog at Home: The Right Brush for Every Coat",
    seoTitle: "How to Brush Your Dog at Home | Bryn Mawr, PA",
    description:
      "Which brush suits your dog's coat, how often to use it, and the spots owners tend to miss. Plain advice from I Love Dogs Pet Grooming in Bryn Mawr, PA.",
    date: "2026-12-15",
    category: "Coat Care",
    kind: "service",
    tag: "Bath & Pamper",
    excerpt: "A few minutes with the right brush does more between grooms than an hour with the wrong one.",
    relatedPath: servicePath("dog-bath"),
    relatedLabel: "Dog Bath & Blow Dry",
    content: [
      {
        type: "paragraph",
        text: "Every package at our salon, starting with Bath & Pamper (from $75), includes brushing after the warm bath and blow dry. What happens between visits matters just as much. Brushing at home spreads the coat's natural oils, lifts out loose hair before it lands on your floor, and keeps small tangles from turning into big ones. The trick is using a brush that suits your dog's coat.",
      },
      { type: "heading", text: "Match the brush to the coat" },
      {
        type: "list",
        items: [
          "Short, smooth coats, like a Beagle or a Lab: a rubber curry brush or a bristle brush. Use it in circles to loosen dead hair, then finish with long strokes in the direction the hair grows.",
          "Double coats, like a Golden, a Husky or a German Shepherd: an undercoat rake to reach the soft layer underneath, then a slicker brush over the top.",
          "Curly and wavy coats, like poodles and doodles: a slicker brush, followed by a metal comb run all the way down to the skin. If the comb snags, the brush missed that spot.",
          "Long, silky coats, like a Shih Tzu, Maltese or Yorkie: a pin brush for the length and a fine-toothed comb for the face, ears and feet.",
        ],
      },
      { type: "heading", text: "Brush down to the skin" },
      {
        type: "paragraph",
        text: "The most common mistake is brushing only the top of the coat. It looks smooth, but the hair underneath is still knotted. Lift a section of coat with one hand and brush the hair underneath it, working out from the skin a little at a time. A metal comb is the easiest way to check your work: it should glide through from root to tip.",
      },
      { type: "heading", text: "The spots owners miss" },
      {
        type: "list",
        items: [
          "Behind the ears and under the collar, where hair rubs all day.",
          "The armpits and the inside of the back legs.",
          "The chest and belly, especially on dogs who lie down a lot.",
          "Around the tail and the feet, which pick up debris on walks.",
        ],
      },
      { type: "heading", text: "How often" },
      {
        type: "paragraph",
        text: "Short coats are usually fine with a quick brush once a week. Double coats need more during shedding season, when a few minutes every day or two keeps the fur under control. Curly, wavy and long coats do best with a short session most days. Several short sessions beat one long one, and finishing with a treat helps your dog look forward to the next time.",
      },
      { type: "heading", text: "Keep an eye on the skin" },
      {
        type: "paragraph",
        text: "Brushing is a good chance to notice anything new. Redness, flaky patches, bumps, sores, or a spot your dog keeps scratching or licking are worth showing your vet, since grooming can't fix a skin problem.",
      },
      {
        type: "paragraph",
        text: "Call 610-525-7387 to book a groom at 723 County Line Rd, or ask about pickup and delivery from your address. Not sure which brush suits your dog's coat? Ask us when you call.",
      },
    ],
  },
  {
    slug: "dry-winter-skin-and-coat-in-dogs",
    title: "Dry, Flaky, Staticky: Helping Your Dog's Skin and Coat Through Winter",
    seoTitle: "Dry Winter Skin and Coat in Dogs | Bryn Mawr, PA",
    description:
      "Heated homes and cold walks dry out a dog's skin and coat. What helps, what to avoid, and how deep conditioning fits in. From I Love Dogs in Bryn Mawr, PA.",
    date: "2026-12-17",
    category: "Coat Care",
    kind: "service",
    tag: "Full Spa Day",
    excerpt: "If your dog's coat looks dull, feels rough or crackles with static this time of year, dry winter air is usually the reason.",
    relatedPath: `${PATHS.dogGrooming}#pricing`,
    relatedLabel: "See all three packages and prices",
    content: [
      {
        type: "paragraph",
        text: "Around the Main Line, this is the time of year when owners start noticing it: a little white flaking on the back, a coat that looks dull instead of shiny, or a small zap of static when you pet your dog. Most of the time the cause is simple. The furnace is running, the air indoors is dry, and your dog's skin is losing moisture the same way ours does.",
      },
      { type: "heading", text: "What dries a dog's coat out in winter" },
      {
        type: "list",
        items: [
          "Dry indoor heat, which pulls moisture out of skin and hair.",
          "Cold, windy walks, followed by a warm house, over and over.",
          "Bathing too often at home with a harsh or human shampoo, which strips the coat's natural oils.",
          "Leaving the coat damp after a bath or a wet walk, which can irritate the skin underneath.",
        ],
      },
      { type: "heading", text: "Simple things that help at home" },
      {
        type: "list",
        items: [
          "Brush a few times a week. Brushing spreads the skin's natural oils down the coat and lifts out dead hair and flakes.",
          "Don't over-bathe. Between grooms, wipe muddy paws and legs with a damp cloth instead of giving a full bath every time.",
          "If you do bathe at home, use a shampoo made for dogs, rinse thoroughly, and dry your dog completely before they go back outside.",
          "Keep fresh water out all day. Dogs drink less when it's cold, and hydration shows in the skin.",
          "A room humidifier can help the whole household, dog included.",
        ],
      },
      { type: "heading", text: "Where a salon groom helps" },
      {
        type: "paragraph",
        text: "Every package at our salon starts with a warm bath from our tankless system, washed with chemical-free products, followed by a full blow dry and brushing, so your dog doesn't head back into the cold with a damp coat. For a coat that's looking dry or dull, our Full Spa Day (from $150) includes a skin and coat treatment, which can be deep conditioning, along with paw balm for pads that take a beating from cold sidewalks.",
      },
      { type: "heading", text: "When it's more than dry air" },
      {
        type: "paragraph",
        text: "A little winter flaking is common. Constant scratching or licking, red or broken skin, bald patches, scabs, a greasy or smelly coat, or flaking that doesn't improve are worth showing your vet. Allergies, skin infections, parasites and other health problems can look like dry skin at first, and they need more than a bath. Ask your vet too before adding supplements or changing your dog's diet.",
      },
      {
        type: "paragraph",
        text: "Call 610-525-7387 to book a groom at 723 County Line Rd, or ask about pickup and delivery from your address. Prices are quoted when we meet your dog, based on size, coat length, coat type and condition.",
      },
    ],
  },
  {
    slug: "winter-haircut-length-for-dogs",
    title: "Long or Short for Winter? Choosing Your Dog's Haircut Length for the Cold Months",
    seoTitle: "Dog Haircut Length for Winter | Bryn Mawr, PA",
    description:
      "Should your dog's coat stay long for winter or be cut shorter? How length, snow, sweaters and mats fit together. From I Love Dogs in Bryn Mawr, PA.",
    date: "2026-12-18",
    category: "Seasonal Care",
    kind: "service",
    tag: "Dog Haircuts & Tidy-Up Trims",
    excerpt: "A longer coat sounds warmer, but it only keeps a dog warm if it stays brushed out and dry.",
    relatedPath: servicePath("dog-haircuts"),
    relatedLabel: "Dog Haircuts & Tidy-Up Trims",
    content: [
      {
        type: "paragraph",
        text: "Once the cold sets in on the Main Line, a lot of owners ask the same thing: should I let my dog's coat grow out for winter, or keep it short like in summer? A longer coat sounds warmer, and for many dogs it is. But a long coat only keeps a dog warm if it stays brushed out and dry. A matted or damp coat does the opposite.",
      },
      { type: "heading", text: "Why length alone doesn't keep a dog warm" },
      {
        type: "paragraph",
        text: "Fur insulates by trapping a layer of air close to the skin. A brushed-out coat does that well. A matted coat is packed flat and tight, so it holds very little air and soaks up moisture instead, and a wet mat sitting against the skin stays cold long after you're back inside. So the real question isn't long or short. It's how much coat you can keep brushed down to the skin between now and spring.",
      },
      { type: "heading", text: "When a little longer makes sense" },
      {
        type: "list",
        items: [
          "You brush most days and can run a metal comb through the coat all the way to the skin.",
          "Your dog is small or lean and feels the cold on walks.",
          "Your dog spends a lot of time outdoors, on long walks or out in the yard.",
          "You're asking for a slightly longer length, not skipping haircuts until spring.",
        ],
      },
      { type: "heading", text: "When shorter is the better choice" },
      {
        type: "list",
        items: [
          "Brushing tends to slip during the busy holiday weeks, and you're already finding tangles behind the ears or under the legs.",
          "Your dog comes in from snowy walks with clumps of ice packed into the legs, belly and feet.",
          "Your dog wears a sweater or coat for much of the day.",
          "The coat has started to mat. Brushing out tight mats can hurt, and a shorter cut is often the kinder fix.",
        ],
      },
      { type: "heading", text: "Sweaters, coats and harnesses" },
      {
        type: "paragraph",
        text: "A sweater is a good idea for a small or short-coated dog on a cold walk, but it rubs. On a long, curly or wavy coat, that friction is exactly what builds mats, usually under the front legs, across the chest and wherever harness straps sit. Take the sweater off once you're home, don't leave a wet one on, and brush the areas it covers a couple of times a week.",
      },
      { type: "heading", text: "Shorter doesn't mean shaved" },
      {
        type: "paragraph",
        text: "For curly and wavy coats, like doodles and poodles, shorter is a length choice: a full haircut can take the coat down to something easier to manage while still leaving enough on for the cold. Double-coated breeds are different. Their undercoat is what keeps them warm, and shaving a double coat isn't always a good idea because it doesn't always grow back the same. For a heavy double coat, regular brushing and a de-shedding treatment usually make more sense than a short cut. Ask us first.",
      },
      { type: "heading", text: "The middle option: a tidy-up trim" },
      {
        type: "paragraph",
        text: "If you like your dog's current length, a tidy-up trim keeps the style and neatens the face, eyes, feet and rear. In winter that means shorter fur between the pads, so there's less to catch ice and salt (our winter paw care post covers that in more detail), plus hair kept out of the eyes, without taking the body coat down. Both the tidy-up trim and the full haircut come with The Works, from $115, along with a warm bath, blow dry, brushing, nail trim, ear cleaning and a dog-safe cologne spritz.",
      },
      { type: "heading", text: "Keeping a winter coat in good shape" },
      {
        type: "list",
        items: [
          "Towel your dog dry after snowy or rainy walks, especially the legs, belly and armpits, where wet fur tangles fastest.",
          "Brush down to the skin, not just the top of the coat. If a metal comb snags, that spot needs more work.",
          "Don't stretch the time between grooms just because it's cold. A coat left to grow all winter often has to come off short in spring.",
          "If you find redness, sores, a bad smell under a mat, or your dog flinches when you touch one spot, show your vet.",
        ],
      },
      {
        type: "paragraph",
        text: "Every package at our salon includes a full blow dry, so your dog doesn't head back into the cold with a damp coat. Tell us the length you'd like when you call 610-525-7387 to book at 723 County Line Rd, or ask about pickup and delivery from your address. Prices are quoted when we meet your dog, based on size, coat length, coat type and condition.",
      },
    ],
  },
  {
    slug: "grooming-a-senior-dog",
    title: "Grooming an Older Dog: Keeping Your Senior Comfortable at the Groomer",
    seoTitle: "Grooming a Senior Dog | Bryn Mawr, PA",
    description:
      "Older dogs still need baths, nail trims and brushing, but comfort comes first. How to adjust grooming for a senior dog, from I Love Dogs in Bryn Mawr, PA.",
    date: "2026-12-22",
    category: "Grooming Tips",
    kind: "service",
    tag: "Dog Bath & Blow Dry",
    excerpt: "Stiff joints, thinner skin and less patience on the table. Here's how grooming changes as your dog gets older, and what stays just as important.",
    relatedPath: servicePath("dog-bath"),
    relatedLabel: "Dog Bath & Blow Dry",
    content: [
      {
        type: "paragraph",
        text: "A lot of Main Line owners start to skip grooming visits once their dog gets older. It's an understandable instinct: the dog sleeps more, goes out less and doesn't seem to get dirty. But older dogs often need grooming more, not less. They tend to groom themselves less, their nails wear down more slowly, and a coat that isn't brushed can tangle and hide skin changes. What changes with age isn't whether a dog should be groomed. It's how.",
      },
      { type: "heading", text: "What changes as a dog gets older" },
      {
        type: "list",
        items: [
          "Stiff hips, knees or backs make standing still on a table for a long time harder.",
          "Skin can get thinner and drier, and lumps and bumps become more common.",
          "Many older dogs feel the cold more, especially during and after a bath.",
          "Hearing and eyesight may fade, so a dog can startle more easily when touched without warning.",
          "Nails often grow long because a slower dog walks less on pavement.",
        ],
      },
      { type: "heading", text: "Why warm water and a full dry matter more now" },
      {
        type: "paragraph",
        text: "A bath that runs lukewarm is uncomfortable for any dog, and an older dog with stiff joints feels it most. At our salon the water is heated by a tankless system, so it stays warm from the first rinse to the last, and we wash with chemical-free products. Every package includes a full blow dry, so your dog doesn't go home with a damp coat sitting against the skin. That matters in a Pennsylvania winter, when a senior who leaves still damp can get chilled quickly.",
      },
      { type: "heading", text: "Shorter visits often suit seniors best" },
      {
        type: "paragraph",
        text: "For many older dogs, a simpler appointment more often works better than a long one every few months. Our Bath & Pamper (from $75) is a gentle bath, blow dry, brushing and nail trim, which covers what most seniors need between haircuts. When the coat does need shaping, The Works (from $115) adds a full haircut or tidy-up trim, ear cleaning and a dog-safe cologne spritz. Many owners of older long-coated dogs also ask for a shorter, easier-care length, so there's less to brush and less time on the table.",
      },
      { type: "heading", text: "Getting to the salon" },
      {
        type: "paragraph",
        text: "If your dog struggles in and out of the car, or you'd rather not make the trip yourself, ask about pickup and delivery when you call. We can pick your dog up and bring them home after the groom. Give us your address so we can confirm we cover it.",
      },
      { type: "heading", text: "Helping at home between grooms" },
      {
        type: "list",
        items: [
          "Brush in short sessions with your dog lying down, if standing is tiring. A few minutes most days beats one long session.",
          "Keep an eye on nails. If you hear clicking on hard floors, they're due, and long nails make it harder for an older dog to grip and stand up.",
          "Put a non-slip mat down where your dog stands to be brushed or have their feet wiped.",
          "Speak to your dog or touch them gently on the back before handling a paw, so they aren't startled.",
          "Run your hands over the whole body while you brush. It's the easiest way to notice a new lump or a sore spot early.",
        ],
      },
      { type: "heading", text: "When to talk to your vet" },
      {
        type: "paragraph",
        text: "Grooming is a good time to notice changes, but it isn't a substitute for a vet. If you find a new lump, a lump that's growing, sores, bald patches, a strong smell from the skin or ears, or your dog yelps or flinches when you touch one area, have your vet take a look. It's also worth asking your vet whether a health condition, like heart or breathing trouble, means your dog needs any extra care during a bath.",
      },
      {
        type: "paragraph",
        text: "Theresa has over 50 years of experience caring for dogs and grooms side by side with her daughter Jolie at our salon at 723 County Line Rd. Tell us about your dog's age, joints and any health notes when you call 610-525-7387, and we'll suggest the package that suits them. Prices are quoted when we meet your dog, based on size, coat length, coat type and condition.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

// The post written for a given town, for linking from its town page.
export function servicePosts() {
  return blogPosts.filter((p) => p.kind === "service");
}

export function blogPostForTown(city: string) {
  return blogPosts.find((p) => p.kind === "town" && p.tag === city);
}
