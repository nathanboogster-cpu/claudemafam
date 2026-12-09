import { PATHS, servicePath, townPages } from "./site-data";

// One post per town page (each on a different grooming topic) plus two
// service posts, so posts and pages don't compete for the same searches.
// Business facts come only from site-data (prices, what a haircut includes,
// hours, walk-ins, cats, senior dogs). Everything else is general, hedged
// grooming advice: no invented local details or medical claims, and health
// questions are pointed to a vet. Drive times match the town pages.

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string; // H1
  seoTitle: string; // <title>, 60 characters or fewer
  description: string;
  date: string; // ISO date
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
    slug: "how-often-to-groom-your-dog-bartow",
    title: "How Often Should Your Dog Be Groomed? A Guide for Bartow Dog Owners",
    seoTitle: "How Often to Groom Your Dog | Bartow, FL",
    description:
      "How often to book a groom depends on your dog's coat. A plain guide for Bartow dog owners from Happy Paws Pet Spa in Lakeland.",
    date: "2026-12-08",
    category: "Grooming Tips",
    kind: "town",
    tag: "Bartow",
    excerpt: "There is no single schedule that suits every dog. Coat type, length and lifestyle all change the answer.",
    relatedPath: townPath("Bartow"),
    relatedLabel: "Dog grooming for Bartow",
    content: [
      {
        type: "paragraph",
        text: "Bartow is about 19 minutes from our salon on Florida Ave S in Lakeland, and one of the first things Bartow owners ask is how often their dog should come in. There's no single answer. Coat type, coat length and how your dog spends their days all change it.",
      },
      { type: "heading", text: "Start with the coat" },
      {
        type: "list",
        items: [
          "Short, smooth coats (Labs, pit bulls, beagles) usually need a bath and brush every so often, plus nails. Our bath and brush starts at $35 for small breeds.",
          "Long or silky coats (Shih Tzus, Yorkies, Maltese) tangle easily and usually need a haircut on a regular routine.",
          "Curly coats (doodles and poodles) keep growing and mat close to the skin, so most owners keep them on a steady schedule.",
          "Thick double coats (huskies, shepherds) shed heavily, and a de-shed brush-out helps.",
        ],
      },
      { type: "heading", text: "Signs your dog is due" },
      {
        type: "list",
        items: [
          "You can hear nails clicking on the floor.",
          "Hair is covering the eyes or tangling behind the ears.",
          "The coat smells, feels greasy, or has knots you can't brush out.",
          "Your dog keeps scratching or licking their paws. If it doesn't settle after a groom, ask your vet.",
        ],
      },
      { type: "heading", text: "What a haircut covers" },
      {
        type: "paragraph",
        text: "Every haircut at Happy Paws includes a bath and brush, haircut and styling, ear cleaning, gland expression, nail trimming, foot pad trimming and dematting. Full grooms start at $70+ for small breeds, $80–90 for medium, $100+ for large and $120+ for extra-large breeds. Prices are estimates and depend on breed, behavior and coat condition.",
      },
      {
        type: "paragraph",
        text: "Not sure where your dog fits? Call or text (863) 644-4223, Tuesday to Saturday, 8 to 5, and we'll talk it through.",
      },
    ],
  },
  {
    slug: "bath-or-full-groom-mulberry",
    title: "Bath & Brush or Full Groom? Choosing the Right Visit in Mulberry",
    seoTitle: "Dog Bath or Full Groom? | Mulberry, FL",
    description:
      "When a bath and brush is enough and when your dog needs a full groom. A guide for Mulberry dog owners from Happy Paws Pet Spa.",
    date: "2026-12-08",
    category: "Grooming Tips",
    kind: "town",
    tag: "Mulberry",
    excerpt: "A bath and brush suits short coats. Longer coats usually need the haircut too.",
    relatedPath: townPath("Mulberry"),
    relatedLabel: "Dog grooming for Mulberry",
    content: [
      {
        type: "paragraph",
        text: "Mulberry is about 10 minutes from our salon, close enough that plenty of Mulberry owners mix quick baths in between full grooms. Here's how to tell which visit your dog needs.",
      },
      { type: "heading", text: "When a bath and brush is enough" },
      {
        type: "paragraph",
        text: "Our bath and brush is for short-haired breeds that don't need a haircut: a full bath and a brush-out to lift loose hair. It's $35 for small breeds, $45 for medium, $55–60 for large, $80–90+ for extra-large and $90+ for giant breeds. You can add our NAGAYU CO2 spa bath to any bath for $5.",
      },
      { type: "heading", text: "When your dog needs more" },
      {
        type: "list",
        items: [
          "Hair is growing over the eyes or the feet look shaggy: a face, feet and tail trim (from $75+ for small long-haired breeds) tidies those up.",
          "The whole coat has grown out or lost its shape: that's a full groom, from $70+ for small breeds.",
          "There are tangles you can't brush out: a full groom includes dematting, and small mats are often free.",
        ],
      },
      { type: "heading", text: "Heavy shedders" },
      {
        type: "paragraph",
        text: "If your short-haired dog sheds all over the house, add a de-shed brush-out to the bath. It's $10–20+, depending on size and coat length.",
      },
      {
        type: "paragraph",
        text: "Nails only? Walk in Tuesday to Saturday: $20 for small dogs and $25 for large dogs. For everything else, call or text (863) 644-4223.",
      },
    ],
  },
  {
    slug: "doodle-coat-care-plant-city",
    title: "Keeping a Doodle or Poodle Coat Mat-Free: A Guide for Plant City Owners",
    seoTitle: "Doodle & Poodle Coat Care | Plant City, FL",
    description:
      "Where doodle and poodle coats mat, how to stay ahead of it, and what a doodle groom costs. From Happy Paws Pet Spa, near Plant City.",
    date: "2026-12-08",
    category: "Coat Care",
    kind: "town",
    tag: "Plant City",
    excerpt: "Curly and wavy coats keep growing, and they mat close to the skin if brushing falls behind.",
    relatedPath: townPath("Plant City"),
    relatedLabel: "Dog grooming for Plant City",
    content: [
      {
        type: "paragraph",
        text: "Goldendoodles, labradoodles, bernedoodles and poodles have curly or wavy coats that keep growing. That's part of why people love them, and part of why they need more upkeep than a short-coated dog. Plant City is about 18 minutes from our salon by the Polk Parkway, and doodles are some of the dogs we see most.",
      },
      { type: "heading", text: "Where mats form" },
      {
        type: "paragraph",
        text: "Curly coats mat close to the skin, usually in the same few spots: behind the ears, under the legs, around the collar and on the back of the legs. They get less brushing and more rubbing, so check them often, not just when the rest of the coat looks due.",
      },
      { type: "heading", text: "Staying ahead of mats" },
      {
        type: "list",
        items: [
          "Brush all the way to the skin, not just the top of the coat.",
          "Book regular grooms. Ask us how often suits your dog's coat and the length you like.",
          "A shorter clip is easier to keep up at home, especially in summer.",
        ],
      },
      { type: "heading", text: "When mats go too far" },
      {
        type: "paragraph",
        text: "Dematting is part of every haircut, and small mats are often free. Larger mats are priced by the time they take, from $10. If the matting is severe, working it out can be painful, and shaving close enough to get under the mats is the kinder option. We'll talk it through with you first.",
      },
      {
        type: "paragraph",
        text: "Doodle and poodle full grooms start at $130+, and standard poodles at $135+. Call or text (863) 644-4223 to book.",
      },
    ],
  },
  {
    slug: "cat-grooming-auburndale",
    title: "Does Your Cat Need a Groomer? A Guide for Auburndale Cat Owners",
    seoTitle: "Cat Grooming & Lion Cuts | Auburndale, FL",
    description:
      "When a cat needs professional grooming, what a lion cut is, and what cat grooming costs. From Happy Paws Pet Spa, near Auburndale.",
    date: "2026-12-08",
    category: "Cat Grooming",
    kind: "town",
    tag: "Auburndale",
    excerpt: "Most cats groom themselves, but long coats, older cats and matted coats often need help.",
    relatedPath: townPath("Auburndale"),
    relatedLabel: "Dog and cat grooming for Auburndale",
    content: [
      {
        type: "paragraph",
        text: "Lots of groomers only do dogs. We groom cats of every breed, and cat grooming is one of the things people mention most in our Google reviews. Auburndale is about 24 minutes from our salon on Florida Ave S.",
      },
      { type: "heading", text: "Signs your cat could use a groomer" },
      {
        type: "list",
        items: [
          "Clumps or mats in a long coat, often under the legs, on the belly or behind the ears.",
          "An older or overweight cat who can't reach every spot any more.",
          "Litter or mess caught in the fur around the back end.",
          "Nails that catch on furniture or carpet.",
        ],
      },
      { type: "heading", text: "What's a lion cut?" },
      {
        type: "paragraph",
        text: "A lion cut clips the body short and leaves the mane, the lower legs and the tip of the tail fluffy. Owners often choose it for long-haired cats that mat easily or struggle with the heat. Cat haircuts, including lion cuts, start at $110+, and matting and temperament are part of the price.",
      },
      { type: "heading", text: "Cat grooming prices" },
      {
        type: "list",
        items: [
          "Cat bath, all breeds: $60",
          "Cat haircut, long or short hair: $110+",
          "Brush, sanitary trim and nails, no bath: $40",
          "Cat sanitary trim: $15",
          "Cat nail cap application: $25",
        ],
      },
      {
        type: "paragraph",
        text: "If your cat's skin is red, sore or flaky under the mats, check with your vet too. To book, call or text (863) 644-4223.",
      },
    ],
  },
  {
    slug: "grooming-senior-dogs-winter-haven",
    title: "Grooming an Older Dog: What Winter Haven Owners Should Know",
    seoTitle: "Grooming Senior Dogs | Winter Haven, FL",
    description:
      "How grooming changes as your dog ages, and what to tell your groomer about a senior dog. From Happy Paws Pet Spa, near Winter Haven.",
    date: "2026-12-08",
    category: "Senior Dogs",
    kind: "town",
    tag: "Winter Haven",
    excerpt: "Older dogs still need grooming, often more of it, but at a slower pace.",
    relatedPath: townPath("Winter Haven"),
    relatedLabel: "Dog grooming for Winter Haven",
    content: [
      {
        type: "paragraph",
        text: "We groom very old dogs, and we take our time with them. Winter Haven is about 28 minutes from our salon, and owners of senior dogs often ask what changes as their dog gets older.",
      },
      { type: "heading", text: "Why grooming matters more with age" },
      {
        type: "list",
        items: [
          "Older dogs move less and groom themselves less, so coats mat more easily.",
          "Nails wear down less on walks and can grow long quickly, which makes walking harder.",
          "Hair around the eyes, ears and back end needs keeping tidy for comfort and cleanliness.",
        ],
      },
      { type: "heading", text: "What to tell us when you book" },
      {
        type: "list",
        items: [
          "Your dog's age and any health problems: arthritis, heart trouble, seizures, hearing or sight loss.",
          "Anything that has gone wrong at a groomer before.",
          "Whether your dog can stand for long, or needs to rest.",
        ],
      },
      { type: "heading", text: "A shorter visit can help" },
      {
        type: "paragraph",
        text: "If your senior dog only needs a freshen-up, a face, feet and tail trim (from $75+ for small long-haired breeds) or a bath and brush (from $35) is shorter than a full haircut. Behavior and coat condition are part of the price, so we quote the exact cost once we meet your dog.",
      },
      {
        type: "paragraph",
        text: "Grooming isn't vet care. If your dog has new lumps, sores or pain, see your vet first. To book, call or text (863) 644-4223.",
      },
    ],
  },
  {
    slug: "walk-in-nail-trims-haines-city",
    title: "Why Nail Trims Matter, and How Walk-Ins Work for Haines City Owners",
    seoTitle: "Dog Nail Trims & Walk-Ins | Haines City, FL",
    description:
      "Why long nails are a problem, how often to trim them, and how our nails-only walk-ins work. From Happy Paws Pet Spa, near Haines City.",
    date: "2026-12-08",
    category: "Grooming Tips",
    kind: "town",
    tag: "Haines City",
    excerpt: "Long nails change the way a dog stands and walks. A quick trim fixes it.",
    relatedPath: townPath("Haines City"),
    relatedLabel: "Dog grooming for Haines City",
    content: [
      {
        type: "paragraph",
        text: "Nail trims are one of the smallest parts of grooming and one of the most important. Haines City is one of our longer drives, about 42 minutes, so it's worth knowing how to fit nails in.",
      },
      { type: "heading", text: "Why long nails are a problem" },
      {
        type: "list",
        items: [
          "They push the toes up and change how your dog stands and walks.",
          "They catch on carpet and furniture and can split.",
          "Dewclaws, on the inside of the leg, can curl around if they're left too long.",
        ],
      },
      { type: "heading", text: "How to tell they're due" },
      {
        type: "paragraph",
        text: "If you can hear clicking on hard floors, or the nails touch the ground when your dog stands still, it's time.",
      },
      { type: "heading", text: "Walk-ins and add-ons" },
      {
        type: "list",
        items: [
          "Nails-only walk-ins: $20 for small dogs, $25 for large dogs, Tuesday to Saturday, 8 to 5.",
          "With a bath: add a nail trim for $5.",
          "With any haircut: nail trimming is already included.",
          "Cats: nail cap application is $25.",
        ],
      },
      {
        type: "paragraph",
        text: "Coming from Haines City? Booking a full groom means nails, ears, glands and the haircut all happen in one trip. If a nail is cracked or bleeding, or your dog is limping, call your vet. To book, call or text (863) 644-4223.",
      },
    ],
  },
  {
    slug: "shaving-double-coats-florida-tampa",
    title: "Should You Shave Your Dog for the Florida Heat? A Guide for Tampa Owners",
    seoTitle: "Shaving Dogs in Florida Heat | Tampa, FL",
    description:
      "Why shaving a double-coated dog isn't always a good idea in Florida, and what helps instead. From Happy Paws Pet Spa in Lakeland, near Tampa.",
    date: "2026-12-08",
    category: "Coat Care",
    kind: "town",
    tag: "Tampa",
    excerpt: "A shorter clip helps some coats in summer. For double coats, it can backfire.",
    relatedPath: townPath("Tampa"),
    relatedLabel: "Dog grooming for Tampa",
    content: [
      {
        type: "paragraph",
        text: "Florida summers are long, and many owners ask us to shave their dog down. For some coats that's fine. For others it isn't. Our salon is in Lakeland, about 35 miles from Tampa along I-4, and we have this conversation with owners from all over.",
      },
      { type: "heading", text: "Coats that keep growing" },
      {
        type: "paragraph",
        text: "Doodles, poodles, Shih Tzus and similar coats keep growing, and a shorter summer clip is usually a good idea. It's cooler, easier to brush, and less likely to mat in the humidity.",
      },
      { type: "heading", text: "Double coats are different" },
      {
        type: "paragraph",
        text: "Huskies, shepherds, golden retrievers and other double-coated dogs have a soft undercoat under longer guard hairs. The coat helps protect the skin from the sun, and once it's shaved it doesn't always grow back the same. For these dogs, a de-shed brush-out, which works the loose undercoat out, is often the better way to help them cope with the heat. It's $10–20+, depending on size and coat length.",
      },
      { type: "heading", text: "When shaving is the kind option" },
      {
        type: "paragraph",
        text: "If a coat is badly matted, working the mats out can be painful, and shaving close enough to get under them is kinder. We'll always talk it through with you first.",
      },
      {
        type: "paragraph",
        text: "Whatever the coat, keep water and shade on hand, and call your vet if your dog shows signs of overheating. To book a groom, call or text (863) 644-4223.",
      },
    ],
  },
  {
    slug: "yorkie-shih-tzu-maltese-haircuts",
    title: "Yorkie, Shih Tzu and Maltese Haircuts: Choosing a Style",
    seoTitle: "Yorkie & Shih Tzu Haircuts | Happy Paws Pet Spa",
    description:
      "Popular haircut styles for Yorkies, Shih Tzus and Maltese, and how to ask for the one you want. From Happy Paws Pet Spa in Lakeland, FL.",
    date: "2026-12-08",
    category: "Breed Cuts",
    kind: "service",
    tag: "Breed Haircuts & Hand Scissoring",
    excerpt: "Small long-haired breeds can wear their coat many ways. Here's how to pick.",
    relatedPath: servicePath("breed-haircuts"),
    relatedLabel: "Breed Haircuts & Hand Scissoring",
    content: [
      {
        type: "paragraph",
        text: "Yorkie cuts are one of the things people mention most in our Google reviews. Yorkies, Shih Tzus and Maltese all have long, fine coats that keep growing, so they can wear many different styles.",
      },
      { type: "heading", text: "Common styles" },
      {
        type: "list",
        items: [
          "Puppy cut: the body clipped to one short, even length. Easy to keep up and cool in summer.",
          "Teddy-bear face: a rounded, fuller face with a shorter body.",
          "Longer coat: more of the breed's natural look, with more brushing at home.",
        ],
      },
      { type: "heading", text: "How to ask for the cut you want" },
      {
        type: "list",
        items: [
          "Bring or text a photo of a style you like.",
          "Tell us how long you want between grooms. Shorter cuts last longer.",
          "Mention anything your dog doesn't like, such as feet or face handling.",
        ],
      },
      {
        type: "paragraph",
        text: "Small-breed full grooms start at $70+, with a bath and brush, haircut and styling, ear cleaning, gland expression, nails, foot pads and dematting. If you only want the face, feet and tail tidied, that starts at $75+ for small long-haired breeds. Call or text (863) 644-4223 to book.",
      },
    ],
  },
  {
    slug: "puppys-first-groom",
    title: "Your Puppy's First Groom: What to Expect",
    seoTitle: "Puppy's First Groom | Happy Paws Pet Spa, Lakeland",
    description:
      "When to book a puppy's first groom, what happens, and how to make it easier. From Happy Paws Pet Spa in Lakeland, FL.",
    date: "2026-12-08",
    category: "Puppies",
    kind: "service",
    tag: "Puppy Grooming",
    excerpt: "A short, simple first visit makes every groom after it easier.",
    relatedPath: servicePath("puppy-grooming"),
    relatedLabel: "Puppy Grooming",
    content: [
      {
        type: "paragraph",
        text: "A puppy's first groom is less about the haircut and more about getting used to the bath, the dryer and being handled. A short, positive first visit makes every groom after it easier.",
      },
      { type: "heading", text: "When to book" },
      {
        type: "paragraph",
        text: "Many owners book a first groom once their puppy has had its vaccinations. Ask your vet if you're not sure.",
      },
      { type: "heading", text: "Keep the first visit simple" },
      {
        type: "list",
        items: [
          "A bath and brush (from $35 for small breeds) with a $5 nail trim is a good first visit.",
          "When the coat starts to need shaping, a face, feet and tail trim is the next step.",
          "Doodle and poodle puppies need regular grooming for life, so starting young helps.",
        ],
      },
      { type: "heading", text: "Help at home" },
      {
        type: "list",
        items: [
          "Handle your puppy's paws, ears and mouth often, in short, calm sessions.",
          "Brush a little every day so it feels normal.",
          "If your puppy seems sore or in pain when handled, check with your vet.",
        ],
      },
      {
        type: "paragraph",
        text: "Call or text (863) 644-4223 and tell us it's your puppy's first groom.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function servicePosts() {
  return blogPosts.filter((p) => p.kind === "service");
}

// The post written for a given town, for linking from its town page.
export function blogPostForTown(city: string) {
  return blogPosts.find((p) => p.kind === "town" && p.tag === city);
}
