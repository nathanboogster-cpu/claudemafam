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
  {
    slug: "deshedding-double-coated-dogs",
    title: "Deshedding a Double-Coated Dog: What Actually Helps (and What Doesn't)",
    metaDescription:
      "Huskies, shepherds, goldens and other double-coated dogs shed heavily. How a deshedding groom works at Bow Wags in Marietta, GA, and how to keep up at home.",
    excerpt:
      "If your dog leaves tumbleweeds of fur on the floor, the undercoat is the culprit. Here's how deshedding works and why shaving isn't the fix.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-12-15",
    heroImage: { src: "/images/happy-dog-lobby-aussie.jpg", alt: "A happy dog inside the Bow Wags facility" },
    body: [
      {
        type: "p",
        text: "If you share your home with a Husky, German Shepherd, Golden Retriever, Aussie, Corgi, or any other double-coated dog, you already know the routine: you vacuum, and an hour later there's fur on the floor again. That fur is mostly undercoat, and the good news is that a lot of it can be removed on purpose, in one sitting, instead of a little at a time all over your couch.",
      },
      { type: "h2", text: "Why Double-Coated Dogs Shed So Much" },
      {
        type: "p",
        text: "A double coat has two layers. The outer guard hairs are longer and coarser and help shed water and dirt. Underneath is a dense, soft undercoat that insulates. That undercoat is the part that sheds in volume, usually with a big \"blow\" once or twice a year as the seasons change, plus a steady trickle in between. When dead undercoat isn't removed, it packs down against the skin, traps moisture, and can start to mat.",
      },
      { type: "h2", text: "What a Deshedding Treatment Does" },
      {
        type: "p",
        text: "A regular brush-out takes care of the surface. A deshedding treatment goes deeper and works through the undercoat itself so the loose fur comes out at the salon rather than at home. At Bow Wags, that work pairs with cool-air and force-air drying: the force of the air lifts and loosens dead undercoat after the bath, which makes it much easier to brush out completely without overheating your dog.",
      },
      {
        type: "p",
        text: `Deshedding is one of the jobs ${groomer.name} enjoys most, and she has completed skin and coat coursework, which helps when a heavy shedder also has dry or sensitive skin. Her rule of "${groomer.philosophy}" applies here too: a thick undercoat is worked out patiently, not yanked out in a rush.`,
      },
      { type: "h2", text: "Why Shaving Isn't the Shortcut It Seems" },
      {
        type: "p",
        text: "It's tempting to shave a heavy shedder short, especially before a Georgia summer. Most groomers advise against it for true double coats. The undercoat and guard hairs work together to insulate against heat as well as cold and to protect the skin from sun, and on some dogs the coat grows back patchy or with a different texture after a close shave. Removing the dead undercoat usually does far more for comfort and shedding than taking the whole coat down.",
      },
      { type: "h2", text: "Keeping Up Between Grooms" },
      {
        type: "list",
        items: [
          "Brush two or three times a week, and daily during a seasonal blow. Short sessions are better than one long battle.",
          "Use an undercoat rake or slicker brush and work in sections, all the way down to the skin, not just across the top.",
          "Pay extra attention behind the ears, the \"pants\" on the back legs, and the base of the tail, where undercoat packs in fastest.",
          "Make sure your dog dries fully after a bath or a soaking in the rain. Damp undercoat is where mats and hot spots start.",
          "Plan a professional deshedding groom at the start of each heavy shedding season so you're not fighting it alone.",
        ],
      },
      { type: "h2", text: "When Shedding Isn't Just Shedding" },
      {
        type: "p",
        text: "Normal seasonal shedding leaves the coat thinner but even. If you notice bald patches, flaky or red skin, constant scratching, a strong odor, or shedding that seems far heavier than usual for your dog, check in with your vet. Coat changes can sometimes point to allergies, skin infections, or other health issues that grooming alone can't fix.",
      },
      {
        type: "p",
        text: `Grooming at Bow Wags is full-service for all breeds and booked by phone, with no temperament test needed. Because pricing depends on breed, size, and coat condition, call ${business.phoneDisplay} for current rates and to schedule your dog's deshedding groom.`,
      },
    ],
    relatedServiceSlugs: ["dog-grooming"],
  },
  {
    slug: "first-time-boarding-checklist",
    title: "Boarding Your Dog for the First Time: A Checklist for Holiday Travel",
    metaDescription:
      "Traveling for the holidays? How to get your dog ready for a first boarding stay at Bow Wags in Marietta, GA: what to book, what to pack, and drop-off tips.",
    excerpt:
      "Headed out of town and boarding your dog for the first time? Here's what to take care of ahead of time, what to pack, and how to make drop-off easy.",
    eyebrow: "Dog Boarding",
    publishedAt: "2026-12-17",
    heroImage: { src: "/images/goldendoodle-resting-indoors.jpg", alt: "A dog resting comfortably indoors at Bow Wags" },
    body: [
      {
        type: "p",
        text: "Holiday travel is when a lot of Marietta and West Cobb families board their dog for the very first time. A first stay goes much more smoothly when the paperwork is done early and your dog shows up with a few familiar things. Here's a simple checklist, working backward from the day you leave.",
      },
      { type: "h2", text: "A Few Weeks Before You Leave" },
      {
        type: "list",
        items: [
          `Schedule the temperament test. Every dog needs a ${temperamentTest.durationNote} (${temperamentTest.price}) before their first daycare or boarding stay, so it has to happen before your trip, not on drop-off day.`,
          `Check vaccinations. Bow Wags requires current ${vaccinationRequirements.join(", ")}. If anything is due, ask your vet about timing, since some vaccines are best given at least several days before a stay.`,
          "Reserve your dates. Holiday weeks are popular at boarding facilities everywhere, so calling early gives you the best chance at the dates you want.",
          "Consider a daycare day or two. Boarding at Bow Wags includes daycare, so a couple of daycare visits ahead of time let your dog learn the place, the staff, and the playrooms before spending a night.",
        ],
      },
      { type: "h2", text: "What to Pack" },
      {
        type: "list",
        items: [
          "Your dog's regular food, portioned or with clear feeding instructions. Keeping meals the same helps avoid an upset stomach from a sudden food change.",
          "A favorite bed, blanket, or toy that smells like home.",
          "Any medications, in their original labeled containers, with written dosing instructions.",
          "Your phone number and an emergency contact who can make decisions if you can't be reached.",
        ],
      },
      {
        type: "p",
        text: `Forgot the food? Bow Wags can feed the house food for ${boardingPricing.houseFoodFee.replace(/ if you.*$/, "")}, but your dog's own food is the better choice for a first stay.`,
      },
      { type: "h2", text: "What Your Dog's Days Look Like" },
      {
        type: "p",
        text: `Boarding dogs sleep in private wooden suites rather than cages, and their days aren't spent waiting in a run. ${boardingPricing.daycareIncludedNote} For a lot of dogs, that's the difference between coming home stressed and coming home happily tired.`,
      },
      { type: "h2", text: "Drop-Off and Pickup Tips" },
      {
        type: "list",
        items: [
          "Keep goodbyes short and upbeat. A long, emotional goodbye tells your dog something is wrong.",
          "Take your dog for a walk before drop-off so they arrive a little calmer.",
          `Plan your pickup time. There's a ${boardingPricing.latePickupFee.replace(/\.$/, "")}, so an earlier pickup keeps the bill to the nights you booked.`,
          "Expect a tired dog. A big nap and a big drink of water after a few days of play and new smells is normal.",
        ],
      },
      { type: "h2", text: "A Note on Health" },
      {
        type: "p",
        text: "If your dog has a health condition, is on new medication, or is a senior who tires easily, talk to your vet before the trip about whether boarding and a day of group play are a good fit. Mild tummy upset or a little extra tiredness after a stay is common. Vomiting, diarrhea that lasts, coughing, or not eating are worth a call to your vet.",
      },
      {
        type: "p",
        text: `Boarding starts at ${boardingPricing.tiers[0].price}${boardingPricing.tiers[0].unit} for ${boardingPricing.tiers[0].range.toLowerCase()}, with lower nightly rates for longer stays. ${boardingPricing.multiDogNote} Call ${business.phoneDisplay} to book the temperament test and reserve your dog's stay.`,
      },
    ],
    relatedServiceSlugs: ["dog-boarding", "dog-daycare"],
  },
  {
    slug: "should-you-let-your-dogs-coat-grow-out-for-winter",
    title: "Should You Let Your Dog's Coat Grow Out for Winter?",
    metaDescription:
      "Thinking of skipping haircuts until spring? How to pick a winter coat length, prevent mats, dry properly, and care for paws in cold, wet weather in Marietta, GA.",
    excerpt:
      "A longer coat only keeps a dog warm if it's brushed out and dry. Here's how to handle coat length, mats, baths, and paws through a Georgia winter.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-12-18",
    heroImage: { src: "/images/two-yorkies-groomed-bows.jpg", alt: "Two groomed Yorkshire Terriers wearing hair bows, sitting on a cushion at home" },
    body: [
      {
        type: "p",
        text: "Once the weather turns cold, a lot of Marietta and West Cobb dog owners tell their groomer the same thing: let it grow out, they need it for winter. It's a fair instinct, and a little extra length can help. But a coat only keeps a dog warm when it's clean, brushed out, and dry. A long coat that's matted or damp keeps a dog colder, not warmer, and winter is when mats form fastest.",
      },
      { type: "h2", text: "Why a Neglected Coat Doesn't Keep a Dog Warm" },
      {
        type: "p",
        text: "Fur insulates by trapping a layer of air close to the skin. Mats do the opposite. They pack hair into a dense felt that holds moisture against the skin and pulls every time your dog moves. Cold, rainy days make it worse: a dog who comes in from wet grass with a tangled coat can stay damp at the skin for hours, which is uncomfortable and can lead to irritation and hot spots. A well-kept coat at a moderate length usually does more for warmth than a long one left to tangle.",
      },
      { type: "h2", text: "Where Mats Show Up in Winter" },
      {
        type: "list",
        items: [
          "Under sweaters, coats, and harnesses. Fabric rubbing on fur all day, especially in the armpits and around the chest and neck, is one of the quickest ways to mat a coat. Take clothing off indoors and brush those spots often.",
          "Behind the ears and under the collar, where hair rubs constantly.",
          "The legs and belly, which pick up wet grass, mud, and red clay on every walk.",
          "Between the toes, where long fur collects mud and debris and can ball up with ice on a frosty morning.",
        ],
      },
      { type: "h2", text: "Choosing a Sensible Winter Length" },
      {
        type: "p",
        text: "For curly and long-coated dogs such as Doodles, Poodle mixes, Malti-Poos, Shih Tzus, and Yorkies, a winter trim doesn't have to mean a short summer cut. A common middle ground is leaving a bit more length on the body while keeping the face, feet, and sanitary areas tidy. The honest test is whether you'll brush it. If you can get a comb down to the skin a few times a week, extra length is fine. If you can't, a shorter cut will keep your dog more comfortable than a long coat full of mats.",
      },
      {
        type: "p",
        text: `At Bow Wags, haircuts range from breed-standard trims to custom, low-maintenance cuts, and coat length can be adjusted for the season and your dog's lifestyle. ${groomer.name} grooms by the rule "${groomer.philosophy}," which matters most when a coat has gotten away from you: if mats are too tight to brush out without hurting the dog, a shorter cut and a fresh start is kinder than a long, painful de-matting session.`,
      },
      {
        type: "p",
        text: "Double-coated breeds like Huskies, shepherds, and Golden Retrievers are a different case. Their undercoat is built for cold, so winter care is about keeping that undercoat brushed out and dry, not changing the length.",
      },
      { type: "h2", text: "Bath Time When It's Cold" },
      {
        type: "p",
        text: `The biggest winter grooming mistake at home is letting a dog outside before they're fully dry. A towel dries the top of the coat, but thick or curly coats can stay damp at the skin for hours. If you bathe at home this time of year, do it when your dog can stay inside afterward, and dry all the way down to the skin. A full dry is a big part of a professional winter groom: at Bow Wags every dog is dried completely, using ${groomingEquipment[0].toLowerCase()}, plus ${groomingEquipment[1].toLowerCase()}.`,
      },
      {
        type: "p",
        text: "Heated indoor air can also leave skin dry and flaky in winter. Between grooms, regular brushing does more good than extra baths, because it spreads natural skin oils through the coat and lifts out dead hair and dander.",
      },
      { type: "h2", text: "Paws and Nails on Winter Walks" },
      {
        type: "list",
        items: [
          "Keep the fur between the pads short. A paw pad trim is part of every full-service groom at Bow Wags. It cuts down on mud, debris, and ice buildup between the pads and gives better traction on hard floors.",
          "Wipe paws after walking on treated sidewalks or parking lots. De-icing salt and chemicals can dry out and irritate pads, and dogs lick them off later. A damp cloth followed by a dry towel is enough.",
          "Watch nail length. Many dogs walk less on pavement in winter, so nails wear down less and get long quickly. Nails are trimmed to a safe length and smoothed with a grinder as part of every groom.",
          "Check pads for dryness or small cracks after cold, dry days, especially on dogs who spend a lot of time outside.",
        ],
      },
      { type: "h2", text: "When to Call Your Vet" },
      {
        type: "p",
        text: "Grooming keeps coats and paws in good shape, but it isn't a substitute for veterinary care. Call your vet if you notice cracked or bleeding pads, limping, constant paw licking, red or flaky skin, persistent itching, or patches of hair loss. Antifreeze is another cold-weather hazard: it tastes sweet to dogs and is highly toxic, so if you think your dog has licked any, call your vet or an emergency clinic right away.",
      },
      {
        type: "p",
        text: `Grooming at Bow Wags is full-service for all breeds, handled by ${groomer.name}, and booked by phone with no temperament test needed. Call ${business.phoneDisplay} for current rates and to schedule your dog's winter groom.`,
      },
    ],
    relatedServiceSlugs: ["dog-grooming"],
  },
  {
    slug: "your-puppys-first-groom",
    title: "Your Puppy's First Groom: When to Start and How to Get Them Ready",
    metaDescription:
      "Bringing a new puppy home? When to book a first grooming visit at Bow Wags in Marietta, GA, how to practice at home, and what the first appointment looks like.",
    excerpt:
      "A puppy's first few grooms shape how they feel about grooming for life. Here's when to start, what to practice at home, and what to expect on the day.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-12-22",
    heroImage: { src: "/images/german-shepherd-puppy-outdoor.jpg", alt: "A puppy visiting Bow Wags" },
    body: [
      {
        type: "p",
        text: "A lot of Marietta and West Cobb families bring a new puppy home around the holidays, and one of the first questions that follows is when that puppy should see a groomer. The honest answer is: sooner than most people think, and not because the coat needs much work yet. A puppy's first few grooms are mostly about teaching them that the table, the dryer, and a stranger handling their paws are nothing to worry about. A dog who learns that early is far easier, and far happier, to groom for the rest of their life.",
      },
      { type: "h2", text: "When to Book the First Visit" },
      {
        type: "p",
        text: "Many groomers and vets suggest a short first visit once a puppy has settled in at home and is well into their vaccination series. Your vet knows your puppy's shot schedule, so ask them what timing makes sense before your puppy spends time in any busy place where other dogs come and go. What matters most is not waiting until the coat is long and tangled. A puppy whose first groom is a long de-matting session starts off with a bad memory of the whole experience.",
      },
      { type: "h2", text: "Start Practicing at Home Now" },
      {
        type: "p",
        text: "The best thing you can do before the first appointment costs nothing. A few minutes a day, with treats and a calm voice, makes a big difference:",
      },
      {
        type: "list",
        items: [
          "Handle the paws. Gently hold each foot, touch between the toes, and press lightly on each nail. This is the step most adult dogs fight, and it's the easiest to fix in a puppy.",
          "Touch the ears and lift the lips. Ear cleaning and teeth brushing are part of a full-service groom, so get your puppy used to having their head and mouth handled.",
          "Brush a little every day, even if the coat is short. The point is the routine, not the fur.",
          "Stand them on a stable, raised surface for a minute or two, like a non-slip mat on a sturdy table, while you hold them securely. Never leave a puppy alone up there.",
          "Run the hair dryer or vacuum in the next room at first, then closer, so household noise stops being a big deal.",
        ],
      },
      { type: "h2", text: "What the First Appointment Looks Like" },
      {
        type: "p",
        text: `A puppy's first groom is usually lighter than a full adult groom: a bath and complete dry, a gentle brush-out, nail trimming, ear cleaning, and a tidy-up around the face, feet, and sanitary area. The goal is a short, positive visit, not a finished show cut. At Bow Wags, grooming is handled by ${groomer.name}, who is comfortable working with puppies and difficult dogs and grooms by the rule "${groomer.philosophy}." For a puppy, that means patience comes first. If a youngster gets overwhelmed, it's better to stop on a good note and finish another day than to push through.`,
      },
      {
        type: "p",
        text: `The equipment helps too. Dogs are dried with ${groomingEquipment[0].toLowerCase()}, and ${groomingEquipment[1].toLowerCase()} is gentler on a puppy who isn't sure about air blowing near their face.`,
      },
      { type: "h2", text: "How Often Should a Puppy Be Groomed?" },
      {
        type: "p",
        text: "For curly and long-coated breeds like Doodles, Poodle mixes, Malti-Poos, Shih Tzus, and Yorkies, regular visits every few weeks during the first year help in two ways: the coat never gets far enough ahead to mat, and each visit builds on the last one. Puppies of these breeds also go through a coat change as their adult coat comes in, often somewhere in the first year, when the coat can tangle much faster than before. Short-coated puppies don't need haircuts, but a bath, nail trim, and ear cleaning every so often keeps the habit going.",
      },
      { type: "h2", text: "A Few Tips for the Day Itself" },
      {
        type: "list",
        items: [
          "Take your puppy out for a potty break and a short walk before you arrive.",
          "Skip a big meal right before the appointment. A small snack is fine.",
          "Keep the goodbye short and cheerful. Puppies read your mood.",
          "Plan for a sleepy puppy afterward. New places, new sounds, and new people are tiring.",
        ],
      },
      { type: "h2", text: "When to Check With Your Vet" },
      {
        type: "p",
        text: "Grooming is a good chance to notice changes, but it's not a substitute for veterinary care. If your puppy has itchy or flaky skin, a smell or discharge from the ears, redness around the eyes, or scratches at the same spot over and over, have your vet take a look. Ask your vet about vaccination timing before your puppy's first grooming or daycare visit, too.",
      },
      {
        type: "p",
        text: `Grooming at Bow Wags is full-service for all breeds and booked by phone, with no temperament test needed. Because pricing depends on breed, size, and coat condition, call ${business.phoneDisplay} for current rates and to book your puppy's first groom.`,
      },
    ],
    relatedServiceSlugs: ["dog-grooming"],
  },
  {
    slug: "how-often-should-you-trim-your-dogs-nails",
    title: "How Often Should Your Dog's Nails Be Trimmed? Clipping, Grinding, and the Click Test",
    metaDescription:
      "How to tell when your dog's nails are too long, why groomers grind after clipping, and how often to trim. Nail care tips from Bow Wags in Marietta, GA.",
    excerpt:
      "If you can hear your dog's nails clicking on the kitchen floor, they're probably due. Here's how often to trim, why grinding helps, and how to make nail time easier.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-12-25",
    heroImage: { src: "/images/groomed-dog-blue-bow-tie.jpg", alt: "A freshly groomed dog wearing a blue bow tie after a Bow Wags grooming appointment" },
    body: [
      {
        type: "p",
        text: "Nails are the part of grooming most dogs like least and most owners put off longest. That's understandable, but nails that get too long change the way a dog stands and walks, and they get harder to bring back to a healthy length the longer they're left. The good news is that keeping them short is mostly about doing a little, often, rather than a big trim once in a while.",
      },
      { type: "h2", text: "The Click Test: How to Tell Nails Are Too Long" },
      {
        type: "p",
        text: "Listen when your dog walks across tile or hardwood. If you hear a steady click-click-click, the nails are touching the floor with every step, which usually means they're longer than they should be. When a dog is standing still, a healthy nail generally sits just above the ground rather than pressing into it. Other signs to watch for:",
      },
      {
        type: "list",
        items: [
          "Your dog slips more than usual on smooth floors, or seems hesitant on stairs.",
          "Toes look splayed or twisted instead of sitting neatly together.",
          "Nails snag on carpet, blankets, or your clothes.",
          "Dewclaws (the nails higher up on the inside of the leg) are starting to curl around toward the skin. They never touch the ground, so they never wear down on their own.",
        ],
      },
      { type: "h2", text: "Why Long Nails Matter" },
      {
        type: "p",
        text: "When a nail hits the ground first, it pushes the toe back and up. Over time a dog shifts their weight to compensate, which puts strain on the feet, wrists, and joints further up the leg. Long nails are also more likely to catch and split, which hurts and can bleed. And there's one more reason not to wait: the quick, the living part inside the nail with a blood supply, grows out along with the nail. The longer a nail gets, the longer the quick gets, so a very overgrown nail can't safely be cut short in one go.",
      },
      { type: "h2", text: "How Often to Trim" },
      {
        type: "p",
        text: "For most dogs, a trim every three to four weeks keeps nails at a comfortable length. Some dogs need less, especially active dogs who walk a lot on pavement, which files nails down naturally. Others need more, including small breeds, seniors, and dogs who spend most of their time on grass, carpet, or the couch. Winter can change things too. Fewer and shorter walks mean less natural wear, so nails that stayed short all fall can grow out quickly over the holidays.",
      },
      {
        type: "p",
        text: "If your dog's nails are already long, a series of shorter trims a week or two apart is the safer way to bring them back. Each trim takes off a little and gives the quick time to recede before the next one.",
      },
      { type: "h2", text: "Clipping vs. Grinding" },
      {
        type: "p",
        text: "Clippers are quick and work well for taking off length. The trade-off is that a clipped nail is left with a flat, sometimes sharp edge, and a clip can occasionally crack or split a brittle nail. A rotary grinder works more gradually, filing the nail down in small passes and rounding off the edge so it's smooth.",
      },
      {
        type: "p",
        text: `At Bow Wags, nail care is part of every full-service groom: nails are trimmed to a safe length and then smoothed with a grinder, so your dog goes home without the sharp edges that clipping alone can leave. ${groomer.name}, who grooms at Bow Wags and is comfortable working with puppies and difficult dogs, takes nails slowly with dogs who are nervous about having their feet handled. Her rule of "${groomer.philosophy}" applies here as much as anywhere: a calm, steady nail trim matters more than a fast one.`,
      },
      { type: "h2", text: "Making Nail Time Easier at Home" },
      {
        type: "list",
        items: [
          "Handle your dog's paws when nothing is happening to them. Hold a foot, touch the toes, press gently on a nail, then give a treat. A few seconds a day adds up.",
          "If you trim at home, take off only the tip. On light-colored nails the quick shows as a pink area inside the nail. On dark nails you can't see it, so take tiny slivers and stop when the cut surface shows a darker center.",
          "Keep styptic powder on hand in case you nick the quick. A little bleeding is common and usually stops with gentle pressure.",
          "Do one paw, then take a break. Nobody says all four have to happen in one sitting.",
          "Don't forget the dewclaws if your dog has them.",
        ],
      },
      { type: "h2", text: "When to See Your Vet" },
      {
        type: "p",
        text: "Grooming keeps nails at a healthy length, but it isn't a substitute for veterinary care. Call your vet if a nail is cracked or broken near the base, if a toe is red, swollen, or warm, if a nail bleeds and won't stop, or if your dog is limping or licking one foot constantly. Nails that suddenly become brittle, change color, or grow in oddly are also worth having your vet look at.",
      },
      {
        type: "p",
        text: `Grooming at Bow Wags is full-service for all breeds and booked by phone, with no temperament test needed. Because pricing depends on breed, size, and coat condition, call ${business.phoneDisplay} for current rates and to schedule your dog's next groom.`,
      },
    ],
    relatedServiceSlugs: ["dog-grooming"],
  },
  {
    slug: "fireworks-and-dogs-new-years-eve",
    title: "Fireworks and Dogs: Helping a Nervous Dog Through New Year's Eve",
    metaDescription:
      "Fireworks frighten a lot of dogs. How to prepare a noise-sensitive dog for New Year's Eve and the Fourth of July, and what to pack if they board at Bow Wags.",
    excerpt:
      "New Year's Eve and the Fourth of July are the two loudest nights of the year for a lot of dogs. Here's how to get a nervous dog through them, at home or boarding.",
    eyebrow: "Dog Boarding",
    publishedAt: "2026-12-29",
    heroImage: { src: "/images/boston-terrier-portrait.jpg", alt: "A Boston Terrier relaxing at Bow Wags in Marietta, GA" },
    body: [
      {
        type: "p",
        text: "For a lot of Marietta and West Cobb dogs, New Year's Eve is the hardest night of the year. The booms start in the early evening, come from every direction, and can keep going well past midnight. Some dogs barely notice. Others pace, pant, shake, and try to squeeze under the bed or out the back door. If your dog is in the second group, a little planning makes the night far easier on both of you.",
      },
      { type: "h2", text: "Why Fireworks Are So Hard on Dogs" },
      {
        type: "p",
        text: "Dogs hear more than we do, and fireworks are loud, sudden, and impossible to predict. There's no pattern a dog can get used to, and there's nothing to see that explains the noise. Add flashes of light and the smell of smoke and it's easy to see why a dog who is calm through thunderstorms can still fall apart on New Year's Eve. Common signs of a frightened dog include:",
      },
      {
        type: "list",
        items: [
          "Panting, pacing, or trembling when the house is otherwise quiet.",
          "Hiding in a closet, a bathroom, or under furniture.",
          "Clinging to you, whining, or refusing to settle.",
          "Drooling, refusing food or treats, or having accidents in the house.",
          "Digging or scratching at doors and windows, trying to get out.",
        ],
      },
      { type: "h2", text: "Before the Big Night" },
      {
        type: "list",
        items: [
          "Get the walk and the last potty break done before dark, and keep your dog on a leash even in a fenced yard. A dog who panics can clear a fence, slip through a gate, or back out of a loose collar.",
          "Check that your dog's ID tag has your current phone number and that their microchip details are up to date. It takes two minutes and it's the best insurance you have if your dog ever does get loose.",
          "Set up a quiet spot in an inside room, away from windows. If your dog is crate-trained, a crate with a blanket draped over it can feel like a safe den. Add their own bed and a favorite toy.",
          "Feed dinner a little earlier than usual so your dog has eaten before the noise starts. Many frightened dogs won't eat once it does.",
        ],
      },
      { type: "h2", text: "When the Fireworks Start" },
      {
        type: "list",
        items: [
          "Close the windows, blinds, and curtains, and turn on the TV, music, or a fan. Steady background sound takes the edge off the booms.",
          "Give your dog something to do with their mouth, like a long-lasting chew or a stuffed food toy. Chewing and licking help a lot of dogs settle.",
          "It's fine to comfort a scared dog. Sitting nearby and talking calmly won't make the fear worse, and staying relaxed yourself helps more than anything.",
          "Let your dog hide if that's what helps. Don't pull them out from under the bed to cuddle.",
          "Be careful with the front door if friends are coming and going. Doors that open and close all evening are how a lot of dogs get out.",
        ],
      },
      { type: "h2", text: "If You'll Be Away: Boarding a Noise-Sensitive Dog" },
      {
        type: "p",
        text: `If you're traveling over the holidays or the Fourth of July, boarding means your dog isn't home alone when the fireworks start. At Bow Wags, boarding dogs sleep in private indoor wooden suites rather than cages, and every stay includes approximately 12 hours of supervised daycare each day, so a boarding dog isn't just kept overnight. You're welcome to bring your dog's own bed, blanket, and favorite toy, and familiar things that smell like home help a nervous dog settle in a new place.`,
      },
      {
        type: "p",
        text: `When you call to book, mention that your dog is scared of fireworks or loud noises, along with anything that usually helps them. If your dog has never stayed with us, plan ahead: a ${temperamentTest.durationNote} (${temperamentTest.price}) and current ${vaccinationRequirements.join(", ")} vaccinations are required before the first daycare or boarding stay.`,
      },
      { type: "h2", text: "Getting Ready for Next Time" },
      {
        type: "p",
        text: "Noise fears often get better with slow, patient practice, and the Fourth of July is far enough away to start now. Play a recording of fireworks at a volume so low your dog barely reacts, and pair it with treats or a favorite game. Over several weeks, turn it up a little at a time, always staying below the point where your dog gets worried. If they start to look uneasy, you've gone too far, so turn it back down and keep the sessions short.",
      },
      { type: "h2", text: "When to Talk to Your Vet" },
      {
        type: "p",
        text: "If your dog panics so badly that they hurt themselves, damage doors or crates trying to escape, or stay anxious for hours after the noise stops, talk to your vet well before the next holiday. Your vet can check for anything else going on and talk through options that may help, including medication for dogs who need it. Never give your dog human medicine or a leftover prescription without your vet's go-ahead.",
      },
      {
        type: "p",
        text: `Traveling soon or planning ahead for the Fourth of July? Call ${business.phoneDisplay} to book boarding or schedule your dog's temperament test.`,
      },
    ],
    relatedServiceSlugs: ["dog-boarding"],
  },
  {
    slug: "how-often-should-your-dog-be-groomed",
    title: "How Often Should Your Dog Be Groomed? A Simple Schedule by Coat Type",
    metaDescription:
      "How often your dog needs a groom depends on the coat: curly, long, double, wiry, or short. A simple grooming schedule from Bow Wags in Marietta, GA.",
    excerpt:
      "A Doodle and a Lab don't need the same grooming schedule. Here's how often each coat type really needs a groom, and the signs your dog is overdue.",
    eyebrow: "Dog Grooming",
    publishedAt: "2027-01-01",
    heroImage: { src: "/images/groomed-dog-polka-dot-bow-tie.jpg", alt: "A freshly groomed dog wearing a polka dot bow tie after a Bow Wags grooming appointment" },
    body: [
      {
        type: "p",
        text: "A new year is a good time to stop booking the groomer only when your dog starts to smell or the tangles get out of hand. Dogs whose grooms are on a regular schedule are easier to brush at home, rarely need a mat shaved out, and tend to be calmer on the table because the visit is routine. The right schedule has less to do with your dog's size and more to do with the kind of coat they have.",
      },
      { type: "h2", text: "A Grooming Schedule by Coat Type" },
      {
        type: "list",
        items: [
          "Curly coats that keep growing (Poodles, Doodles, Malti-Poos, Bichons): a full groom every four to six weeks, plus brushing at home a few times a week. These coats don't shed out on their own, so loose hair stays in the coat and tangles if it's left too long.",
          "Long, silky coats (Shih Tzus, Yorkies, Maltese, Lhasa Apsos): every four to six weeks in a shorter pet cut. A long coat can go a little longer between haircuts, but only if it's brushed every day.",
          "Double coats (Huskies, German Shepherds, Golden Retrievers, Australian Shepherds): these dogs usually don't need a haircut at all. A bath and a thorough deshedding every six to eight weeks works for most, with an extra visit when they drop their coat in spring and fall. Feathered breeds like Goldens also benefit from tidy feet, ears, and feathering.",
          "Wiry coats (Schnauzers and many terriers): a trim every six to eight weeks keeps the eyebrows, beard, and outline neat and stops the furnishings on the legs and face from knotting.",
          "Short, smooth coats (Labs, Boxers, Beagles, pit bull mixes): a bath every six to eight weeks, or whenever they get into something. Short coats still shed, and they still need their nails done.",
        ],
      },
      {
        type: "p",
        text: "Whatever the coat, nails usually need attention more often than the rest of the groom. Most dogs do best with a nail trim every three to four weeks, so a dog on an eight-week grooming schedule may need a quick nail trim in between.",
      },
      { type: "h2", text: "What Can Change the Schedule" },
      {
        type: "list",
        items: [
          "Lifestyle. Dogs who run in the yard, hike, swim, or come home from a day of play covered in Georgia red clay get dirty faster and may need baths more often than the haircut schedule suggests.",
          "The season. Double-coated dogs shed hardest in spring and fall, and wet winter walks mean more mud on legs and bellies. Many owners book a little more often during those stretches.",
          "Age. Puppies do best with short, frequent visits that get them used to grooming. Senior dogs often handle shorter, more frequent sessions better than one long appointment, which is easier on stiff joints.",
          "The haircut you choose. A shorter trim buys you more time between visits. A longer, fluffier style looks great but needs more brushing and more regular upkeep.",
          "Your dog's skin. If your vet has recommended a bathing routine for a skin condition, follow your vet's schedule.",
        ],
      },
      { type: "h2", text: "Signs Your Dog Is Overdue" },
      {
        type: "list",
        items: [
          "You can hear the nails clicking on tile or hardwood.",
          "Hair is hanging in their eyes, or the beard stays wet and smelly after drinking.",
          "A comb won't slide through behind the ears, in the armpits, or under the collar.",
          "The coat smells again only a few days after a bath.",
          "Fur is balling up between the paw pads, or your dog is slipping on smooth floors.",
          "The undercoat is coming out in clumps and covering the couch.",
        ],
      },
      { type: "h2", text: "What to Do Between Grooms" },
      {
        type: "list",
        items: [
          "Brush based on the coat: a few times a week for curly and long coats, once or twice a week for double coats (more during shedding season), and a quick once-over for short coats.",
          "Check your work with a metal comb. If it won't reach the skin, there's a tangle starting.",
          "Dry your dog all the way after a bath or a rainy walk. Damp fur close to the skin mats faster and can irritate the skin.",
          "Wipe muddy paws and legs after walks, and take off sweaters and harnesses indoors so they don't rub the coat into tangles.",
          "Look in the ears once a week and brush teeth at home if your dog will let you.",
        ],
      },
      { type: "h2", text: "How a Full-Service Groom Fits In" },
      {
        type: "p",
        text: `At Bow Wags, a full-service groom is a complete appointment handled by one groomer from start to finish, for all breeds. It includes a bath with shampoo chosen for your dog's coat and skin, a complete blow-dry, brush-out and de-matting, a haircut styled to breed standard or to the length you prefer, nails trimmed and smoothed with a grinder, ear cleaning, teeth brushing, anal gland expression, a sanitary trim, and a paw pad trim. ${groomer.name}, who has groomed at Bow Wags since ${groomer.since}, can help you pick a length and a schedule that fit your dog's coat and how much brushing you'll realistically do at home.`,
      },
      { type: "h2", text: "When to Check With Your Vet" },
      {
        type: "p",
        text: "A regular groom is a good chance to notice changes, but it isn't a substitute for veterinary care. If your dog has red or flaky skin, bald patches, a strong smell from the skin or ears, constant scratching or licking, or a new lump you find while brushing, have your vet take a look rather than waiting for the next grooming appointment.",
      },
      {
        type: "p",
        text: `Grooming at Bow Wags is booked by phone, with no temperament test needed. Because pricing depends on breed, size, and coat condition, call ${business.phoneDisplay} for current rates and to put your dog on a regular grooming schedule.`,
      },
    ],
    relatedServiceSlugs: ["dog-grooming"],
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
