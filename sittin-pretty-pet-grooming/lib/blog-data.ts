// Blog content — general, evergreen pet-grooming and pet-care information,
// not specific claims about Sittin' Pretty beyond what's already verified
// elsewhere in lib/site-data.ts (experience, cage-free environment, cat
// specialization, hours, etc.). Written as structured content blocks so
// app/(site)/blog/[slug]/page.tsx can render every post the same way
// without a one-off .tsx file per post — mirrors the areaContent pattern
// used for service-area pages.

import type { ServiceSlug } from "./site-data";
import { photos } from "./site-data";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  // Optional <title> tag wording. The page's H1 and the BlogPosting headline
  // keep `title`; only the browser/search-result title uses this when set.
  seoTitle?: string;
  metaDescription: string;
  excerpt: string;
  eyebrow: string;
  publishedAt: string; // ISO date
  heroPhotoKey: keyof typeof photos;
  body: BlogBlock[];
  relatedServiceSlugs: ServiceSlug[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-often-should-you-groom-your-dog",
    title: "How Often Should You Groom Your Dog? A Seasonal Guide",
    metaDescription:
      "How often your dog needs grooming depends on coat type and season. A general guide to bath, brush, and full-groom frequency for dogs.",
    excerpt:
      "Grooming frequency depends a lot on your dog's coat type and the season. Here's a general guide to help you plan.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-09-12",
    heroPhotoKey: "tanTerrierMix",
    body: [
      {
        type: "p",
        text: "There's no single right answer to \"how often should I groom my dog\" — it depends on coat type, activity level, and the time of year. That said, some general guidelines can help you plan ahead instead of waiting until mats or heavy shedding force the issue.",
      },
      { type: "h2", text: "By Coat Type" },
      {
        type: "list",
        items: [
          "Short, smooth coats (Labs, Beagles): a bath and brush every 6–8 weeks is often plenty, with regular at-home brushing to manage shedding in between.",
          "Double coats (Huskies, Shepherds, Corgis): these breeds don't usually need haircuts, but benefit from a deshedding treatment a few times a year, especially during seasonal coat blows.",
          "Curly or continuously growing coats (Poodles, Doodles, Bichons): these need a full groom roughly every 4–6 weeks, since their coat doesn't shed out on its own and mats easily if left too long.",
          "Long, silky coats (Shih Tzus, Yorkies, Maltese): frequent brushing at home plus a full groom every 4–6 weeks helps prevent painful matting, especially around the ears and legs.",
        ],
      },
      { type: "h2", text: "Seasonal Considerations" },
      {
        type: "p",
        text: "Spring and fall are typically the heaviest shedding seasons for double-coated breeds, so that's often the best time to schedule a deshedding treatment. In summer, keeping a shorter, well-maintained coat can help dogs stay more comfortable in the heat — though it's worth talking to your groomer about the right length for your dog's specific coat, since some double coats actually protect against heat and shouldn't be shaved down.",
      },
      {
        type: "p",
        text: "If you're not sure where your dog's coat falls, or it's been a while since their last groom, a groomer can take a look and recommend a schedule that fits.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "dog-bath-and-brush", "deshedding-treatment"],
  },
  {
    slug: "signs-your-cat-could-use-a-professional-groom",
    title: "5 Signs Your Cat Could Use a Professional Groom",
    metaDescription:
      "Most cats self-groom well, but some situations call for a professional cat groomer. Five signs it might be time to book a visit.",
    excerpt:
      "Most cats handle their own grooming just fine — but a few situations call for professional help. Here's what to watch for.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-09-12",
    heroPhotoKey: "grayWhiteShihTzu",
    body: [
      {
        type: "p",
        text: "Cats are famously good at grooming themselves, which is part of why professional cat grooming isn't as widely offered as dog grooming — plenty of groomers simply don't take cats. But there are real situations where a cat benefits from professional help.",
      },
      { type: "h2", text: "Signs It Might Be Time" },
      {
        type: "list",
        items: [
          "Matting, especially around the belly, armpits, or behind the ears — mats can pull painfully on the skin and are hard to remove safely at home.",
          "A long-haired cat shedding heavily or developing a greasy, unkempt coat, which can happen as cats age and become less flexible.",
          "Overgrown nails that are starting to curl or catch on carpet and furniture.",
          "A cat that's stressed by bath time at home, where a calmer, more practiced approach can help.",
          "Senior cats who are grooming themselves less due to arthritis or reduced mobility.",
        ],
      },
      {
        type: "p",
        text: "None of these are emergencies, but left unaddressed, matting in particular can become uncomfortable enough that it needs to be shaved out rather than brushed out. Catching it early makes for a much easier visit.",
      },
      {
        type: "p",
        text: "Because not every groomer works with cats, it's worth calling ahead to confirm cat grooming is offered before you show up.",
      },
    ],
    relatedServiceSlugs: ["cat-grooming", "nail-trim-ear-cleaning"],
  },
  {
    slug: "why-cage-free-grooming-helps-nervous-pets",
    title: "Why a Cage-Free Grooming Visit Is Easier on Nervous Pets",
    metaDescription:
      "Cage-free grooming keeps pets out with their groomer instead of kenneled between steps. Here's why that can make a real difference for nervous pets.",
    excerpt:
      "Being kenneled between grooming steps can add stress for an already-nervous pet. Here's why a cage-free visit often goes more smoothly.",
    eyebrow: "Cage-Free Grooming",
    publishedAt: "2026-09-12",
    heroPhotoKey: "sheepdogBandana",
    body: [
      {
        type: "p",
        text: "A traditional grooming visit often involves a fair amount of waiting — a pet gets bathed, then waits in a kennel to dry, then waits again between steps. For a confident, easygoing pet, that's usually not a big deal. For a nervous or anxious one, all that caged waiting time can add stress on top of an already unfamiliar experience.",
      },
      { type: "h2", text: "What \"Cage-Free\" Actually Means" },
      {
        type: "p",
        text: "Cage-free grooming means a pet stays out with their groomer throughout the visit instead of being kenneled between steps. It doesn't change what's being done — a bath is still a bath, a haircut is still a haircut — but it removes the long stretches of isolated waiting that can wind a nervous pet up further.",
      },
      { type: "h2", text: "Why It Tends to Help" },
      {
        type: "list",
        items: [
          "Less isolated waiting time means less opportunity for anxiety to build between steps.",
          "Staying with a familiar groomer throughout the visit can be more reassuring than being left alone in a kennel.",
          "It tends to suit senior pets and large-breed dogs particularly well, since they're not confined to a small space for extended periods.",
        ],
      },
      {
        type: "p",
        text: "If your pet has struggled at a caged, high-volume grooming facility before, a cage-free, more personal approach is worth asking about.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "cat-grooming"],
  },
  {
    slug: "preparing-your-puppy-for-their-first-grooming-visit",
    title: "Preparing Your Puppy (or Kitten) for Their First Grooming Visit",
    metaDescription:
      "A few tips for getting your puppy or kitten ready for their first professional grooming visit, and what to expect once you're there.",
    excerpt:
      "A little preparation goes a long way toward a calm first grooming visit. Here's what to know before you go.",
    eyebrow: "New Pet Owners",
    publishedAt: "2026-09-12",
    heroPhotoKey: "whiteFluffyPuppy",
    body: [
      {
        type: "p",
        text: "A puppy or kitten's first grooming visit sets the tone for every visit after it. The goal of that first appointment usually isn't a full, intricate haircut — it's a calm, positive introduction to the grooming table, tools, and handling.",
      },
      { type: "h2", text: "Before the Visit" },
      {
        type: "list",
        items: [
          "Get your puppy or kitten comfortable with everyday handling at home — touching paws, ears, and mouth briefly and rewarding calm behavior.",
          "If possible, introduce the sound of a hair dryer or clippers from a distance beforehand so it's not a total surprise.",
          "Skip a big meal right before the appointment — a full stomach and an unfamiliar new experience don't always mix well.",
          "Mention your pet's age, breed, and coat type when you call to schedule, so the groomer can plan an appropriately short, gentle first visit.",
        ],
      },
      { type: "h2", text: "What to Expect" },
      {
        type: "p",
        text: "A first groom is typically kept short and low-key. Depending on age and coat, that might mean a light trim and a bath rather than a full haircut. The priority is a positive experience that sets your puppy or kitten up to be comfortable at every future visit — not cramming in every possible service on day one.",
      },
    ],
    relatedServiceSlugs: ["puppy-first-groom", "nail-trim-ear-cleaning"],
  },
  {
    slug: "deshedding-101-which-breeds-benefit-most",
    title: "Deshedding 101: What It Is and Which Breeds Benefit Most",
    metaDescription:
      "What a deshedding treatment actually does, how it's different from a regular bath, and which dog and cat breeds benefit from it most.",
    excerpt:
      "Deshedding treatments go deeper than a regular bath and brush. Here's what they do and which pets benefit most.",
    eyebrow: "Deshedding",
    publishedAt: "2026-09-12",
    heroPhotoKey: "creamFluffyDog",
    body: [
      {
        type: "p",
        text: "\"Deshedding\" gets used loosely, but a real deshedding treatment is more thorough than a standard bath and brush. It typically combines a specialized bath, deep brushing, and a blow-out process aimed at loosening and removing dead undercoat before it ends up on your floor and furniture.",
      },
      { type: "h2", text: "Which Pets Benefit Most" },
      {
        type: "list",
        items: [
          "Double-coated dog breeds (Huskies, Shepherds, Labs, Corgis) that grow a dense undercoat and \"blow coat\" seasonally.",
          "Long-haired cats, who can develop loose undercoat that contributes to hairballs if it's not managed.",
          "Any heavy-shedding pet during spring and fall, when seasonal coat changes are at their peak.",
        ],
      },
      { type: "h2", text: "What It Won't Do" },
      {
        type: "p",
        text: "A deshedding treatment reduces loose, dead undercoat — it doesn't stop healthy shedding altogether, and it isn't a haircut. For breeds that don't grow a double coat, or shorthaired breeds with a single coat, the benefit is usually smaller. If you're not sure whether your pet's coat type would benefit, it's a quick question to ask when you book.",
      },
    ],
    relatedServiceSlugs: ["deshedding-treatment", "dog-bath-and-brush"],
  },
  {
    slug: "why-regular-nail-trims-and-ear-cleanings-matter",
    title: "Why Regular Nail Trims and Ear Cleanings Matter",
    metaDescription:
      "Overgrown nails and neglected ears are easy to overlook between full grooms. Why regular nail trims and ear cleanings matter, and how to keep up with them.",
    excerpt:
      "Nail and ear care are easy to overlook between full grooms — here's why they're worth keeping up with on their own.",
    eyebrow: "Nail & Ear Care",
    publishedAt: "2026-09-14",
    heroPhotoKey: "corgiClipperDetail",
    body: [
      {
        type: "p",
        text: "Nail trims and ear cleaning are two of the easiest things to let slide between full grooms — a pet still looks fine day to day, so it's tempting to push them off. But both matter more than they might seem, and neither requires waiting for a full haircut to address.",
      },
      { type: "h2", text: "Why Nail Length Matters" },
      {
        type: "list",
        items: [
          "Overgrown nails can change how a dog or cat walks, putting uneven pressure on their paws and joints over time.",
          "Long nails are more likely to catch on carpet or furniture and tear, which is painful and can lead to bleeding.",
          "In severe cases, nails left too long can curl and grow into the paw pad.",
        ],
      },
      { type: "h2", text: "Why Ears Need Attention Too" },
      {
        type: "p",
        text: "Ears trap moisture, wax, and debris, especially in floppy-eared breeds with less airflow. Left unaddressed, buildup can lead to odor or irritation. A regular cleaning schedule makes it easier to catch a problem early, before it becomes uncomfortable for your pet.",
      },
      { type: "h2", text: "It Doesn't Require a Full Groom" },
      {
        type: "p",
        text: "Nail trims and ear cleaning are available as a quick, standalone visit at our Funkstown salon — you don't need to book a full groom just to keep up with them between appointments. A cage-free approach also means a fast in-and-out visit doesn't turn into a long, stressful wait for a pet who's just there for a few minutes of work.",
      },
    ],
    relatedServiceSlugs: ["nail-trim-ear-cleaning", "dog-grooming"],
  },
  {
    slug: "grooming-tips-for-senior-dogs-and-cats",
    title: "Grooming Tips for Senior Dogs and Cats",
    metaDescription:
      "Grooming needs change as pets get older. What tends to change for senior dogs and cats, and how a groomer can adjust a visit to fit.",
    excerpt:
      "Senior pets often need a gentler, more patient approach to grooming. Here's what tends to change and what to ask about.",
    eyebrow: "Senior Pets",
    publishedAt: "2026-09-17",
    heroPhotoKey: "seniorBlackDogRedBow",
    body: [
      {
        type: "p",
        text: "As pets get older, grooming often needs a gentler, more patient approach than it did when they were younger. Skin can become thinner and more sensitive, joints get stiffer, and a pet who used to stand happily through a long groom may need more frequent breaks or a shorter session altogether.",
      },
      { type: "h2", text: "What Tends to Change" },
      {
        type: "list",
        items: [
          "Skin and coat: senior pets' skin can become drier or thinner, so a gentler touch and less aggressive brushing matters more.",
          "Joints and mobility: standing for a long grooming session can be harder on stiff hips or knees, so shorter, more frequent visits sometimes work better than one long one.",
          "Nail growth: senior pets are often less active, which can mean nails wear down less naturally on their own and need more frequent trims.",
          "Patience and stress tolerance: a senior pet who handled grooming easily for years may need extra reassurance or a slower pace as they age.",
        ],
      },
      { type: "h2", text: "A Calmer Way to Groom" },
      {
        type: "p",
        text: "A cage-free approach can make a real difference for senior pets specifically — less time confined and waiting means less physical strain on stiff joints and less stress overall. Mentioning your pet's age and any mobility changes when you schedule helps your groomer plan a visit that fits where they're at now, not where they were a few years ago.",
      },
      {
        type: "p",
        text: "At our Funkstown salon, we're comfortable working at whatever pace an older pet needs — the goal is a comfortable, low-stress visit, not rushing through a checklist.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "nail-trim-ear-cleaning"],
  },
  {
    slug: "how-to-choose-a-groomer-for-your-dog-or-cat",
    title: "How to Choose a Groomer for Your Dog or Cat",
    metaDescription:
      "Not all groomers are the same. A few things worth asking about before booking a groomer for your dog or cat, from experience to how nervous pets are handled.",
    excerpt: "Not all groomers are the same. Here are a few things worth asking about before you book.",
    eyebrow: "Choosing a Groomer",
    publishedAt: "2026-09-21",
    heroPhotoKey: "catGrooming",
    body: [
      {
        type: "p",
        text: "Not every groomer is the same, and picking the right one can make a real difference in how your pet experiences every visit after the first one. A few things are worth asking about before you book, especially if it's your first time trying somewhere new.",
      },
      { type: "h2", text: "Questions Worth Asking" },
      {
        type: "list",
        items: [
          "How much experience do they have with your pet's breed or coat type? A groomer who's worked with a wide range of coats for years will generally handle tricky mats, thick undercoats, or unusual cuts more confidently than someone newer to the trade.",
          "Do they groom cats as well as dogs? Not every groomer takes cat clients — it's worth confirming upfront rather than assuming, if you have a cat.",
          "Is the facility cage-free, or does your pet wait in a kennel between steps? For a nervous or anxious pet, this can make a noticeable difference in how the visit goes.",
          "Are they comfortable with senior, large-breed, or nervous pets specifically? Some groomers are more patient and experienced with pets that need extra care or a slower pace.",
          "Is it a personal, one-on-one experience, or a high-volume operation where your pet is one of many at once?",
        ],
      },
      { type: "h2", text: "Why It's Worth Asking Upfront" },
      {
        type: "p",
        text: "A groomer's answers to these questions tell you a lot about what kind of visit to expect — not just the haircut itself, but how comfortable your pet will be getting there. At our Funkstown salon, we've been grooming dogs and cats for the greater Hagerstown area for over 40 years, take a cage-free approach, and are comfortable with nervous, senior, and large-breed pets — but the questions above are worth asking anywhere you're considering, not just here.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "cat-grooming"],
  },
  {
    slug: "brushing-at-home-between-grooms-preventing-mats",
    title: "Brushing at Home Between Grooms: How to Keep Mats From Forming",
    metaDescription:
      "What happens between professional grooms makes the biggest difference in whether a coat mats. A simple at-home brushing routine for dogs and cats, and what to do if a mat has already formed.",
    excerpt:
      "Regular professional grooming is only half of it — what happens at home in between decides whether a coat stays comfortable or mats. Here's a routine that works.",
    eyebrow: "At-Home Care",
    publishedAt: "2026-09-24",
    heroPhotoKey: "oldEnglishSheepdogBlue",
    body: [
      {
        type: "p",
        text: "Even on a regular professional grooming schedule, what happens at home between visits is what decides whether a coat stays soft and comfortable or slowly works itself into mats. Fall makes this a little harder around Washington County: damp mornings, wet leaves on walks, and the return of sweaters and harnesses all add moisture and friction — the two things mats love most.",
      },
      { type: "h2", text: "Where Mats Start" },
      {
        type: "p",
        text: "Mats almost never start on the broad, easy-to-reach parts of the back. They form where hair rubs against hair, skin, or gear — and those are exactly the spots that get skipped during a quick brush:",
      },
      {
        type: "list",
        items: [
          "Behind and under the ears, where hair is fine and gets rubbed by scratching.",
          "The armpits and the inside of the back legs, where the legs move against the body constantly.",
          "Under the collar or along the harness line — friction plus trapped moisture after a walk.",
          "The belly and chest, especially on long-haired cats and low-to-the-ground dogs that pick up damp from grass and leaves.",
          "Feathering on the legs and tail, where burrs and leaf bits tangle in and pull hair together.",
        ],
      },
      { type: "h2", text: "A Simple Routine That Actually Works" },
      {
        type: "list",
        items: [
          "Brush a few times a week for most coats, and daily for long, silky, or curly coats (Doodles, Shih Tzus, Maltese, long-haired cats). A few minutes often beats one long session once a week.",
          "Use two tools, not one: a slicker brush to work through the coat, then a metal comb to check your work. If the comb won't glide through to the skin, the brush hasn't reached it yet — that's where mats are quietly forming.",
          "Work in sections, brushing outward from the skin in layers rather than just skimming the top of the coat. Surface brushing looks tidy but leaves the undercoat to tangle.",
          "Always brush before a bath, never after. Water tightens an existing tangle into a solid mat that's much harder to remove.",
          "Dry your pet fully after rain, a muddy walk, or a bath, paying attention to armpits and belly. Damp hair left to air-dry felts together.",
          "Check the harness and sweater areas after every walk — a quick pass with the comb catches friction tangles while they're still loose.",
        ],
      },
      { type: "h2", text: "If a Mat Has Already Formed" },
      {
        type: "p",
        text: "Small, loose tangles can often be worked out from the edges with a comb and a little patience — start at the outside of the tangle and work inward, holding the hair at the base so you're not pulling on the skin. Two things to avoid: don't cut a mat out with scissors, and don't bathe a matted pet. A tight mat pulls the skin up into it, which makes scissor cuts to the skin surprisingly common, and water only makes the mat tighter.",
      },
      {
        type: "p",
        text: "A mat that's tight against the skin, or one that's spread across a larger area, is safer to have clipped out professionally with the right tools. It's not a failure on your part — it happens to attentive owners all the time, especially with fast-growing coats. If you're not sure whether what you're feeling is still brushable, call our Funkstown salon and ask. After more than 40 years of grooming dogs and cats for the Hagerstown area, it's a question we're glad to answer before a small tangle turns into a full shave-down.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "dog-bath-and-brush", "cat-grooming"],
  },
  {
    slug: "getting-your-pets-coat-ready-for-cold-weather",
    title: "Getting Your Pet's Coat and Paws Ready for Cold Weather",
    metaDescription:
      "Should you let your dog's coat grow out for winter? What cold weather, snow, and road salt mean for dog and cat coats and paws, and how to adjust grooming for the season.",
    excerpt:
      "Colder months change what a coat and paws need. Here's how to adjust grooming for winter without overdoing it or letting things slide.",
    eyebrow: "Seasonal Care",
    publishedAt: "2026-09-28",
    heroPhotoKey: "tricolorDogBandana",
    body: [
      {
        type: "p",
        text: "As fall turns to winter around Hagerstown and the rest of Washington County, a lot of pet owners wonder whether they should change their dog's or cat's grooming routine. The short answer is yes, a little. Cold, wet weather, snow, road salt, and dry indoor heat all affect coats and paws differently than summer does. The goal isn't to stop grooming for the season; it's to groom for the conditions.",
      },
      { type: "h2", text: "Should You Let the Coat Grow Out?" },
      {
        type: "p",
        text: "For many dogs, leaving the coat a bit longer through winter makes sense, but longer isn't automatically warmer if the coat isn't maintained. A long coat that's matted doesn't insulate well: mats hold moisture against the skin and leave gaps where the coat can't loft. A slightly longer, well-brushed coat does the job better than a long, neglected one.",
      },
      {
        type: "list",
        items: [
          "Double-coated breeds (Huskies, Malamutes, Shepherds) are built for cold, so their undercoat does the work. Keeping loose undercoat brushed out helps it insulate properly rather than packing down.",
          "Curly and continuously growing coats (Poodles, Doodles, Bichons) still grow all winter and still mat, so regular grooms matter just as much in January as in July. Many owners simply ask for a slightly longer trim.",
          "Short, single-coated dogs don't gain much from skipping grooms, and small or thin-coated breeds may be more comfortable in a sweater on the coldest walks.",
        ],
      },
      { type: "h2", text: "Paws Take the Brunt of Winter" },
      {
        type: "p",
        text: "Paws deal with snow, ice, and the salt and de-icer spread on sidewalks and roads. A few habits help a lot:",
      },
      {
        type: "list",
        items: [
          "Wipe paws with a damp cloth after walks on salted surfaces, since salt and de-icers can dry and irritate the pads, and dogs will lick them off.",
          "Keep the fur between the paw pads short. Long fur there collects snowballs and ice clumps that pull on the skin, and it holds onto salt. It's an easy thing to mention at your pet's next groom.",
          "Keep an eye on nail length. Dogs often walk less on hard pavement in winter, so nails wear down less on their own and can get long faster than you expect.",
        ],
      },
      { type: "h2", text: "Baths and Dry Indoor Air" },
      {
        type: "p",
        text: "Winter baths are fine as long as your pet is dried completely, down to the skin, before going back out into the cold. A damp undercoat stays cold for a long time. Dry indoor heat can also leave some dogs and cats with flaky skin or static-prone coats; regular brushing helps spread natural oils, and over-bathing can make dryness worse. Cats, especially long-haired ones who spend more time curled up indoors, can develop mats in their belly and armpit fur during the colder months, so it's worth checking them too.",
      },
      {
        type: "p",
        text: "If you'd like a coat or paws looked at before the cold really sets in, call our Funkstown salon. We've been grooming dogs and cats for the Hagerstown area through more than 40 winters, and we're happy to talk through what your pet's coat needs this season.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "deshedding-treatment", "nail-trim-ear-cleaning"],
  },
  {
    slug: "fall-tick-and-flea-checks-for-dogs-and-cats",
    title: "Fall Tick and Flea Checks: What to Look For After Walks",
    metaDescription:
      "Ticks and fleas don't disappear when summer ends. Where to check your dog or cat after fall walks, how to remove a tick safely, and signs of fleas to watch for.",
    excerpt:
      "Ticks and fleas don't quit when summer ends. Here's where to check after fall walks, and what to do if you find something.",
    eyebrow: "Seasonal Care",
    publishedAt: "2026-10-01",
    heroPhotoKey: "blackLabPinkBandana",
    body: [
      {
        type: "p",
        text: "It's easy to assume tick and flea season wraps up with summer, but fall is still an active time for both. Adult deer ticks are out in autumn and on mild winter days, and fleas brought indoors can keep breeding in a warm house long after the weather turns. Leaf piles, tall grass at field edges, and wooded trails around Washington County, from the C&O Canal towpath near Williamsport to backyard tree lines in Funkstown and Hagerstown, are all prime spots for a dog to pick something up.",
      },
      { type: "h2", text: "Where to Check After a Walk" },
      {
        type: "p",
        text: "Ticks tend to crawl to warm, sheltered spots before they attach, so a quick pass over the top of the back can miss them. Run your fingers slowly through the coat, down to the skin, and pay extra attention to:",
      },
      {
        type: "list",
        items: [
          "In and around the ears, including the folds of floppy ears.",
          "Under the collar or harness.",
          "The armpits and the groin, where the legs meet the body.",
          "Between the toes and around the paw pads.",
          "Around the eyes and along the muzzle.",
          "Under the tail and around the base of the tail.",
        ],
      },
      {
        type: "p",
        text: "A tick that's attached can feel like a small, firm bump, and it's easy to mistake for a skin tag or a burr. Thick or long coats make this harder, which is one more reason regular brushing at home pays off: you're far more likely to notice something new when you're working through the coat a few times a week.",
      },
      { type: "h2", text: "If You Find a Tick" },
      {
        type: "list",
        items: [
          "Use fine-tipped tweezers or a tick-removal tool and grasp the tick as close to the skin as you can.",
          "Pull straight out with steady, even pressure. Don't twist, squeeze the body, or jerk it out.",
          "Skip the old tricks like petroleum jelly, nail polish, or a hot match. They don't make the tick let go, and they can make things worse.",
          "Clean the spot afterward and keep an eye on it for a few days. If it looks red or swollen, or your pet seems off, check in with your vet.",
        ],
      },
      { type: "h2", text: "Signs of Fleas" },
      {
        type: "p",
        text: "Fleas are quick and hard to spot directly, so look for the clues they leave: more scratching or chewing than usual, especially around the lower back and tail base, and tiny black specks in the coat called flea dirt. To tell flea dirt from ordinary dirt, put a few specks on a damp white paper towel. If they smear reddish-brown, it's flea dirt. Cats, even indoor ones, can get fleas carried in on people or other pets, and they often over-groom rather than scratch, so thinning fur or hair in the litter box area can be a sign.",
      },
      {
        type: "p",
        text: "Prevention is a conversation for your veterinarian, who can recommend a product that suits your pet's age, size, and health. One important note: never use a dog flea product on a cat. Some ingredients that are safe for dogs are toxic to cats.",
      },
      {
        type: "p",
        text: "A bath and thorough brush-out between full grooms is also a good chance to get a close look at skin and coat. If your pet is due for one, or you've recently found fleas and want to mention it ahead of an appointment, call our Funkstown salon.",
      },
    ],
    relatedServiceSlugs: ["dog-bath-and-brush", "dog-grooming", "cat-grooming"],
  },
  {
    slug: "bath-and-brush-or-full-groom-which-does-your-dog-need",
    title: "Bath & Brush or Full Groom? How to Tell Which Your Dog Needs",
    metaDescription:
      "Not every visit needs a haircut. How to tell whether your dog is due for a bath and brush-out or a full groom, based on coat type, how the coat looks, and the season.",
    excerpt:
      "Not every grooming visit needs a haircut. Here's how to tell whether your dog is due for a bath and brush-out or a full groom.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-10-05",
    heroPhotoKey: "creamMalteseBlueBandana",
    body: [
      {
        type: "p",
        text: "When you call to book, one of the first questions is whether your dog needs a full groom or just a bath and brush. The difference is simple: a bath and brush is a thorough wash and brush-out with no haircut, while a full groom adds a breed-appropriate haircut or trim. Knowing which one your dog needs right now makes booking easier, and it helps you plan a rhythm that keeps the coat in good shape all year.",
      },
      { type: "h2", text: "When a Bath & Brush Is Enough" },
      {
        type: "list",
        items: [
          "Short-coated dogs (Labs, Beagles, Boxers, Pit Bull mixes) whose coat never really needs cutting, just cleaning and a good brush-out to clear loose hair.",
          "Double-coated breeds (Huskies, Shepherds, Golden Retrievers) between seasonal sheds, when the coat is the right length but has gotten dirty or dull.",
          "Any dog that's simply grubby after a muddy walk, a roll in something unpleasant, or a stretch of rainy weather, but whose haircut still looks good.",
          "Dogs on a full-groom schedule who need a refresh halfway between haircuts.",
        ],
      },
      { type: "h2", text: "When It's Time for a Full Groom" },
      {
        type: "list",
        items: [
          "The coat is growing over your dog's eyes, or the face and feet have lost their shape.",
          "Curly or continuously growing coats (Poodles, Doodles, Bichons, Shih Tzus) that are a few weeks past their last cut and getting long or tangled.",
          "You can feel tangles close to the skin that brushing at home isn't reaching.",
          "Hair between the paw pads is long enough to collect debris, or long fur around the rear end is staying dirty.",
        ],
      },
      { type: "h2", text: "A Simple Rhythm That Works for Many Dogs" },
      {
        type: "p",
        text: "For dogs with coats that need regular cutting, a common pattern is to alternate: a full groom, then a bath and brush a few weeks later, then the next full groom. The bath in between keeps the coat clean and brushed out, which makes the next haircut easier and lowers the chance of mats forming in the meantime. Short-coated dogs may never need more than a bath and brush plus regular nail trims, and nail trims can be booked on their own whenever they're due.",
      },
      {
        type: "p",
        text: "Seasons shift the balance a little too. As the weather turns colder around Funkstown and Hagerstown, plenty of owners keep coats a bit longer and lean on baths and brush-outs to keep them clean and tangle-free until the next trim.",
      },
      {
        type: "p",
        text: "If you're not sure which your dog needs, just tell us your dog's breed, coat, and when they were last groomed when you call, and we'll help you pick. We offer both at our Funkstown salon, in the same cage-free setting, so a quick bath visit doesn't mean a long wait in a kennel.",
      },
    ],
    relatedServiceSlugs: ["dog-bath-and-brush", "dog-grooming", "nail-trim-ear-cleaning"],
  },
  {
    slug: "hairballs-and-long-haired-cats-how-grooming-helps",
    title: "Hairballs and Long-Haired Cats: How Regular Grooming Helps",
    metaDescription:
      "Why cats get hairballs, why long-haired cats get more of them, and how brushing at home and professional cat grooming can cut down on the fur your cat swallows.",
    excerpt:
      "Hairballs come from the loose fur cats swallow while grooming themselves. Here's why long-haired cats get more of them, and how grooming helps.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-10-08",
    heroPhotoKey: "catGrayTabbiesWindow",
    body: [
      {
        type: "p",
        text: "Hairballs are one of the most common reasons cat owners start thinking about grooming. A cat's tongue is covered in tiny backward-facing barbs that pull loose fur out as they groom, and most of that fur gets swallowed. Usually it passes through without trouble. When there's more loose fur than the digestive system can handle, it collects in the stomach and comes back up as a hairball.",
      },
      { type: "h2", text: "Why Some Cats Get More Hairballs" },
      {
        type: "list",
        items: [
          "Long-haired breeds like Persians, Maine Coons, Ragdolls, and long-haired mixes simply have more fur to swallow, and it tangles more easily on the way down.",
          "Heavy shedding seasons, when cats drop their coat in spring and again in fall, mean more loose fur on the surface for them to lick up.",
          "Cats who over-groom from stress, boredom, or itchy skin swallow more fur than usual.",
          "Older cats who've slowed down sometimes groom less evenly, leaving loose undercoat in some spots and matting in others.",
        ],
      },
      { type: "h2", text: "How Grooming Cuts Down on Hairballs" },
      {
        type: "p",
        text: "The idea is simple: every bit of loose fur you remove with a brush is fur your cat doesn't swallow. For long-haired cats, a few minutes of brushing several times a week makes a real difference, especially through fall as coats change over for winter here in Washington County. A wide-toothed metal comb works well for long coats, followed by a softer brush to pick up what the comb loosens. Go gently around the belly and back legs, where many cats are sensitive.",
      },
      {
        type: "p",
        text: "Some cats won't sit still for brushing at home no matter how patient you are, and some long coats shed more undercoat than home brushing can keep up with. That's where a professional groom helps. A thorough brush-out, or a deshedding treatment for a heavy coat, clears out a large amount of loose undercoat at once and gives you a much easier coat to maintain afterward.",
      },
      { type: "h2", text: "When to Call the Vet Instead" },
      {
        type: "p",
        text: "An occasional hairball is normal for many cats. Frequent hairballs, repeated retching without bringing anything up, a loss of appetite, lethargy, or constipation are worth a call to your veterinarian, since those can point to something more than fur. Grooming helps with the fur; it doesn't replace a vet visit when something seems off.",
      },
      {
        type: "p",
        text: "Cats need a different touch than dogs, and plenty of groomers don't take cats at all. Sittin' Pretty is one of the few local groomers Funkstown and Hagerstown-area owners trust specifically for cat grooming. If your long-haired cat is leaving more hairballs around the house than usual, give our Funkstown salon a call.",
      },
    ],
    relatedServiceSlugs: ["cat-grooming", "deshedding-treatment"],
  },
  {
    slug: "what-to-tell-your-groomer-describing-the-cut-you-want",
    title: "What to Tell Your Groomer: How to Describe the Cut You Want",
    metaDescription:
      "Haircut names mean different things to different groomers. How to describe the cut you want, what to mention when you book, and why a groomer may suggest something shorter.",
    excerpt:
      "\"Puppy cut\" and \"teddy bear\" can mean different things to different groomers. Here's how to describe what you want and what to mention when you book.",
    eyebrow: "Grooming Tips",
    publishedAt: "2026-10-12",
    heroPhotoKey: "tanChihuahua",
    body: [
      {
        type: "p",
        text: "One of the most common reasons a pet owner walks out of a grooming appointment a little surprised isn't a bad groom. It's a cut that didn't match what they had in mind. Haircut names like \"puppy cut,\" \"teddy bear,\" or \"summer cut\" aren't standardized, and two groomers can picture very different lengths and shapes from the same words. A few minutes of clear description up front makes a big difference.",
      },
      { type: "h2", text: "Describe the Cut, Not Just the Name" },
      {
        type: "list",
        items: [
          "Bring a photo. A picture of your own dog after a groom you liked is ideal; a photo of a similar breed works too. It's the fastest way to get on the same page.",
          "Talk length in plain terms, like \"about an inch all over\" or \"short on the body, a little longer on the legs.\" Holding your fingers apart to show the length helps more than you'd think.",
          "Go area by area: body, legs, face, ears, feet, and tail. Many owners want the body short but the face kept round and fluffy, or the ears left long. Say so.",
          "Mention what bothered you last time, if anything. Too short around the eyes, ears cut shorter than you liked, a tail that lost its plume: specifics are easy to fix.",
        ],
      },
      { type: "h2", text: "What to Mention When You Call" },
      {
        type: "p",
        text: "At Sittin' Pretty we schedule by phone, so the call is the perfect time to share anything that helps us plan your pet's visit:",
      },
      {
        type: "list",
        items: [
          "Breed or mix, age, and roughly when they were last groomed.",
          "Anything about handling: nervousness, a spot they don't like touched, trouble with stairs or standing for long, or a history of nipping when stressed.",
          "Health notes like skin sensitivities, recent surgery, lumps, or sore joints.",
          "For cats, how they do with handling and car rides, since cats need a different approach than dogs.",
        ],
      },
      { type: "h2", text: "When a Groomer Suggests Something Shorter" },
      {
        type: "p",
        text: "Sometimes the cut you picture isn't the kindest option for the coat your pet has that day. If the coat is matted close to the skin, brushing those mats out can be painful, and a shorter clip that gets underneath them is often more comfortable for the pet. A good groomer will explain that before starting rather than surprising you at pickup. The upside: the coat grows back fresh, and with regular brushing at home you can keep it longer next time.",
      },
      {
        type: "p",
        text: "We've been grooming dogs and cats in Funkstown for more than 40 years, and pet owners around Hagerstown and Halfway regularly mention how comfortable their nervous, senior, and large-breed dogs are with us. If you have a particular look in mind, or just aren't sure what to ask for, give us a call and we'll talk it through before the appointment.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "cat-grooming", "puppy-first-groom"],
  },
  {
    slug: "grooming-large-breed-dogs-what-big-dog-owners-should-know",
    title: "Grooming Large-Breed Dogs: What Big-Dog Owners Should Know",
    metaDescription:
      "Big dogs bring big coats, long drying times, and joints that need care. What large-breed owners should know about grooming at home and at the salon.",
    excerpt:
      "Big dogs mean more coat, longer drying, and joints that deserve some extra care. Here's what large-breed owners should know about grooming.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-10-15",
    heroPhotoKey: "seniorBlackDog",
    body: [
      {
        type: "p",
        text: "Grooming a Golden Retriever, a Bernese Mountain Dog, a Husky, or a big shepherd mix isn't just a bigger version of grooming a small dog. There's simply more coat to wash, brush, and dry, and a lot more dog to lift, steady, and keep comfortable. For many owners around Hagerstown and Washington County, that's exactly where home grooming starts to fall apart.",
      },
      { type: "h2", text: "Why Big Dogs Are Harder to Groom at Home" },
      {
        type: "list",
        items: [
          "Getting a 70- or 100-pound dog into a bathtub, and back out safely, is hard on both of you, and slippery tubs are a common way for dogs to strain something.",
          "Thick double coats hold water deep near the skin. A big dog can stay damp for hours after a bath, and an undercoat that never fully dries is uncomfortable and can lead to skin irritation.",
          "Many large breeds blow their undercoat heavily in spring and fall. Brushing out that much loose fur at home can take far longer than most owners expect.",
          "Nail trims are a two-person job for a lot of big dogs, and long nails on a heavy dog put real strain on the paws and joints.",
        ],
      },
      { type: "h2", text: "What Helps Between Grooms" },
      {
        type: "list",
        items: [
          "Brush a few times a week with an undercoat rake or slicker brush, working down to the skin rather than skimming the top of the coat.",
          "Pay extra attention behind the ears, under the collar, and on the back of the legs (the \"pants\" on breeds like Goldens and shepherds), where big dogs mat first.",
          "Check nails regularly. If you can hear them clicking on the floor, they're likely due.",
          "Keep the fur between the paw pads short, especially heading into wet or snowy months.",
        ],
      },
      { type: "h2", text: "Big Dogs and Senior Joints" },
      {
        type: "p",
        text: "Large breeds tend to feel age in their hips and elbows sooner than small dogs do. Standing for a long groom can be tiring for an older big dog, so it's worth mentioning stiffness, arthritis, or any trouble with stairs when you call to schedule. A calmer, unhurried visit without long stretches spent waiting in a kennel can make a real difference for a big dog who's slowing down.",
      },
      {
        type: "p",
        text: "Large-breed owners regularly tell us their dogs are handled well and come home looking great, and our Funkstown salon has been grooming big dogs for more than 40 years in a cage-free setting. Whether your dog needs a full groom, a bath and brush-out, or a deshedding treatment to get ahead of a heavy coat blow, give us a call and we'll plan a visit that fits your dog's size and age.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "deshedding-treatment", "dog-bath-and-brush"],
  },
  {
    slug: "tear-stains-and-eye-care-for-small-long-haired-dogs",
    title: "Tear Stains and Eye Care for Shih Tzus, Maltese, and Other Small Breeds",
    metaDescription:
      "Why small, long-haired dogs get tear stains and eye gunk, how to keep the eye area clean at home, and when to call your vet instead of your groomer.",
    excerpt:
      "Tear stains and eye gunk are common in Shih Tzus, Maltese, and other small long-haired breeds. Here's how to keep the eye area clean and comfortable.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-10-19",
    heroPhotoKey: "grayWhiteShihTzuBlackCollar",
    body: [
      {
        type: "p",
        text: "If you share your home with a Shih Tzu, Maltese, Yorkie, Lhasa Apso, Poodle, or a mix of any of them, you've probably noticed reddish-brown streaks under the eyes, crusty bits in the corners, or hair that seems to grow straight toward the eyeballs. It's one of the most common things small-breed owners around Hagerstown and Funkstown ask about, and a little regular care goes a long way.",
      },
      { type: "h2", text: "Why Small Breeds Get Tear Stains" },
      {
        type: "list",
        items: [
          "Shallow eye sockets and flat or short faces mean tears spill onto the face instead of draining away normally.",
          "Long facial hair wicks moisture and holds it against the skin, which is why the staining shows up so clearly on white and light coats.",
          "The reddish color comes from natural compounds in tears and saliva that tint fur when it stays damp, which is why the same color can show up around the mouth or on paws a dog licks.",
          "Hair growing into or touching the eye can cause extra tearing on its own.",
        ],
      },
      { type: "h2", text: "Keeping the Eye Area Clean at Home" },
      {
        type: "list",
        items: [
          "Wipe gently under each eye once a day with a soft cloth or cotton pad dampened with plain warm water, using a fresh one for each eye.",
          "Comb out crusty bits with a fine-toothed comb rather than pulling them, working away from the eye.",
          "Keep the area dry. Moisture sitting in the hair is what makes stains set, so a quick pat dry after meals and walks helps.",
          "Don't trim close to the eyes yourself. A sudden head turn near scissors is one of the most common ways small dogs get hurt during home grooming.",
          "Skip anything not made for use around eyes, and talk to your vet before trying stain-removal products or supplements.",
        ],
      },
      { type: "h2", text: "Where Grooming Helps" },
      {
        type: "p",
        text: "Keeping the hair around the eyes short and tidy is one of the biggest things you can do to cut down on irritation and staining, and it's a normal part of a full groom for most small, long-haired breeds. A clean face trim keeps hair out of the eyes and lets the area dry properly between washes. Regular grooms every few weeks also mean the face never gets long enough to cause trouble in the first place.",
      },
      { type: "h2", text: "When to Call the Vet" },
      {
        type: "p",
        text: "Some tearing is normal for these breeds, but certain signs point to something a groomer can't fix: a sudden increase in tearing, thick yellow or green discharge, squinting or pawing at an eye, redness in the white of the eye, or a cloudy look to the eye itself. Those are worth a call to your veterinarian.",
      },
      {
        type: "p",
        text: "We've been grooming dogs and cats in Funkstown for more than 40 years, and a neat, comfortable face is part of a full groom for small, long-haired breeds. If your pup's eyes are looking teary or the face is getting shaggy, give us a call to schedule.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "dog-bath-and-brush", "puppy-first-groom"],
  },
  {
    slug: "lumps-bumps-and-skin-changes-what-grooming-helps-you-notice",
    title: "Lumps, Bumps, and Dry Skin: What Regular Grooming Helps You Notice",
    metaDescription:
      "Grooming is often when owners first notice a new lump, hot spot, or patch of dry skin. What to look for, a simple at-home skin check, and when to call your vet.",
    excerpt:
      "Brushing and grooming put hands on nearly every inch of your pet, which makes it the easiest time to notice a new lump or skin change. Here's what to look for.",
    eyebrow: "Skin & Coat Health",
    publishedAt: "2026-10-22",
    heroPhotoKey: "tanShorthairPinkLeash",
    body: [
      {
        type: "p",
        text: "Every grooming visit, and every brushing session at home, means hands on nearly every inch of your pet. That's why grooming is so often when owners first notice a new lump, a patch of flaky skin, or a spot that seems sore, especially on thick-coated dogs and long-haired cats, where the skin itself stays hidden most of the time. The goal isn't to diagnose anything. It's to notice changes early, so the right person can take a look.",
      },
      { type: "h2", text: "What's Worth Paying Attention To" },
      {
        type: "list",
        items: [
          "New lumps or bumps, either under the skin or on the surface. Many turn out to be harmless, especially in older dogs, but only a vet can tell which is which, so any new one is worth having checked.",
          "Red, moist, or raw patches. Hot spots can appear quickly, often where a dog has been licking or scratching, and they're more likely under dense or matted coats that stay damp.",
          "Dry, flaky skin or dandruff. This is common once the heat comes on indoors for a Washington County fall and winter, but if it doesn't improve it can point to diet, allergies, or other issues.",
          "Thinning fur or bald patches, or a cat that keeps over-grooming one spot.",
          "A spot your pet suddenly doesn't want touched, flinching or pulling away when you reach it.",
          "Ears with an unusual smell, redness, or dark discharge.",
          "Scabs, small wounds, or a cracked nail that went unnoticed under the coat.",
        ],
      },
      { type: "h2", text: "A Simple Nose-to-Tail Check at Home" },
      {
        type: "p",
        text: "Once a month or so, slow down during a brushing session and do a full check:",
      },
      {
        type: "list",
        items: [
          "Run your fingertips over the whole body against the direction of the coat, so you're feeling skin, not just fur.",
          "Don't skip the hidden spots: armpits, groin, belly, under the tail, between the toes, and under the collar.",
          "If you find a lump, note where it is and roughly how big, and take a photo with a coin next to it for scale. \"Has it changed?\" is one of the first things a vet will ask, and a dated photo answers it.",
          "Re-check any lumps you already know about each month for changes in size, shape, or texture.",
        ],
      },
      { type: "h2", text: "When to Call the Vet" },
      {
        type: "p",
        text: "A groomer can point out something that looks or feels new, but a groomer isn't a veterinarian and can't tell you what a lump is. Call your vet about any new lump, and sooner rather than later if it's growing quickly, changing shape, bleeding or oozing, or firm and fixed in place, or if your pet seems painful, is scratching hard enough to break the skin, or just isn't acting like themselves. Hot spots and skin infections usually need a vet's treatment too, not just a bath.",
      },
      { type: "h2", text: "How Grooming Helps the Skin Itself" },
      {
        type: "p",
        text: "Beyond spotting problems, regular grooming supports healthy skin. Brushing spreads natural oils through the coat, which helps with the dry, flaky skin that tends to show up in heated homes over the colder months. Keeping mats out matters just as much: a matted coat holds moisture and dirt against the skin and hides whatever is going on underneath. A thorough bath and brush-out between full grooms keeps the coat clean and the skin easier to keep an eye on. If your vet has recommended a medicated shampoo or a special skin routine, mention it when you call to book.",
      },
      {
        type: "p",
        text: "Area veterinary clinics have referred pet owners to Sittin' Pretty for decades, and we've been grooming dogs and cats in Funkstown for more than 40 years. If your pet is due for a bath, a full groom, or a cat groom, give our Funkstown salon a call. We welcome pet owners from Hagerstown, Halfway, and across Washington County.",
      },
    ],
    relatedServiceSlugs: ["dog-bath-and-brush", "dog-grooming", "cat-grooming"],
  },
  {
    slug: "how-to-bathe-your-dog-at-home",
    title: "How to Bathe Your Dog at Home (and When to Leave It to a Groomer)",
    metaDescription:
      "A step-by-step guide to bathing your dog at home: brushing first, choosing a shampoo, rinsing well, drying fully, how often to bathe, and when a groomer makes more sense.",
    excerpt:
      "Muddy fall walks mean more baths. Here's how to bathe your dog at home without leaving them itchy or damp, and when it's easier to leave it to a groomer.",
    eyebrow: "At-Home Care",
    publishedAt: "2026-10-26",
    heroPhotoKey: "blackLabSmiling",
    body: [
      {
        type: "p",
        text: "Fall walks around Funkstown and Hagerstown come with wet leaves, muddy trails, and the occasional roll in something unpleasant, so a lot of dogs end up needing a bath between grooms. Bathing at home is perfectly doable for many dogs. A few habits make the difference between a clean, comfortable dog and one who's itchy, flaky, or still damp hours later.",
      },
      { type: "h2", text: "Before the Water Goes On" },
      {
        type: "list",
        items: [
          "Brush first, all the way down to the skin. Water tightens tangles into mats, so anything you don't brush out before the bath gets harder to deal with after it.",
          "Gather everything before your dog gets in: shampoo, a cup or sprayer for rinsing, a washcloth for the face, and more towels than you think you'll need.",
          "Put a non-slip mat or towel in the tub. Slipping is what makes a lot of dogs panic in the bath, and it's an easy way for them to strain something.",
          "Use lukewarm water. Too hot is uncomfortable for dogs, and too cold makes it hard to get through a thick coat.",
        ],
      },
      { type: "h2", text: "Choosing a Shampoo" },
      {
        type: "p",
        text: "Use a shampoo made for dogs. Dog skin has a different pH than human skin, and human shampoo can leave it dry and itchy, especially with frequent baths. A plain, gentle dog shampoo works for most dogs; if your dog has sensitive skin, a fragrance-free option is a good place to start. If your vet has prescribed a medicated shampoo, follow their directions on how long to leave it on and how often to use it.",
      },
      { type: "h2", text: "Washing, Step by Step" },
      {
        type: "list",
        items: [
          "Wet the coat thoroughly, down to the skin. Double coats shed water on purpose, so it can take a few minutes of soaking to get through to the undercoat.",
          "Lather from the neck back, working the shampoo into the coat with your fingertips rather than just across the surface.",
          "Wash the face with a damp washcloth instead of pouring water over the head, and keep water and shampoo out of the eyes and ears.",
          "Rinse, then rinse again. Leftover shampoo is one of the most common causes of itching and flakes after a bath. Keep going until the water runs clear and the coat no longer feels slick.",
          "Squeeze the excess water out of the coat and legs with your hands before you reach for the towels.",
        ],
      },
      { type: "h2", text: "Drying Matters More Than Most People Think" },
      {
        type: "p",
        text: "Towel dry by pressing and squeezing rather than rubbing hard, which tangles longer coats. Then make sure your dog is dry down to the skin, especially with a thick double coat and especially in cool fall and winter weather. A damp undercoat can stay wet for hours, which is uncomfortable and can lead to odor or irritated skin. If you use a hair dryer, keep it on a cool or low setting and keep it moving; a human dryer on high heat can burn skin quickly.",
      },
      { type: "h2", text: "How Often to Bathe" },
      {
        type: "p",
        text: "Most dogs don't need weekly baths. For many, every month or two is plenty, with extra baths whenever they get into something. Bathing too often can strip the natural oils that keep skin and coat healthy, and regular brushing between baths does a lot of the work of keeping a coat clean.",
      },
      { type: "h2", text: "When to Leave It to a Groomer" },
      {
        type: "p",
        text: "Some baths are just easier at a salon: a big dog who's hard to lift in and out of the tub, a heavy double coat that takes hours to dry, a coat that's already matted, or a dog who panics in the bathtub. That's what our Dog Bath & Brush service is for, a thorough bath and brush-out without a haircut. Our Funkstown salon is cage-free, so your dog isn't kenneled between steps, and we've been bathing and grooming dogs for Hagerstown, Halfway, and the rest of Washington County for more than 40 years. If your dog is due, give us a call to schedule.",
      },
    ],
    relatedServiceSlugs: ["dog-bath-and-brush", "dog-grooming", "deshedding-treatment"],
  },
  {
    slug: "how-to-trim-your-cats-nails-at-home",
    title: "How to Trim Your Cat's Nails at Home (and When to Get Help)",
    metaDescription:
      "A calm, step-by-step guide to trimming your cat's nails at home: getting your cat used to paw handling, how much to cut, avoiding the quick, and when a groomer is the better call.",
    excerpt:
      "Indoor cats need regular nail trims, and many owners dread doing them. Here's a calm, step-by-step way to do it at home, and when to get help.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-10-29",
    heroPhotoKey: "catGrooming",
    body: [
      {
        type: "p",
        text: "As the weather cools off around Funkstown and Hagerstown, a lot of cats spend more of their time indoors, and indoor cats don't wear their nails down the way outdoor cats can. Long, sharp nails snag on carpet and blankets, get stuck in furniture, and can make scratches on people a lot more painful. In older cats, nails can thicken and even curl back toward the paw pad. Regular trims prevent all of that, and with some patience many cats learn to tolerate them at home.",
      },
      { type: "h2", text: "Start With Paw Handling, Not Clippers" },
      {
        type: "p",
        text: "Most nail-trim battles start because the cat is surprised. For a week or so before the first trim, get your cat used to having their paws touched when they're relaxed, like after a meal or while they're dozing on your lap. Hold a paw for a second or two, gently press a toe pad, then let go and offer a treat. Once that's no big deal, let them sniff the clippers and hear the click near them without actually cutting anything.",
      },
      { type: "h2", text: "Trimming, Step by Step" },
      {
        type: "list",
        items: [
          "Use clippers made for cats. Small scissor-style or guillotine-style clippers work well; large dog clippers are hard to control on tiny nails.",
          "Pick a calm moment and a spot with good light. Many owners find it easiest with the cat on their lap, facing away from them.",
          "Gently press the top and bottom of a toe to extend the claw.",
          "Look for the quick, the pink part inside the nail where the blood vessel and nerve are. Only clip the sharp, clear tip in front of it. On dark nails where you can't see the quick, take off just a tiny bit at a time.",
          "Don't forget the dewclaw on the inside of each front paw. It doesn't touch the ground, so it's the nail most likely to overgrow.",
          "Stop while it's still going well. One or two paws today and the rest tomorrow is completely fine, and it keeps nail trims from turning into a wrestling match.",
        ],
      },
      {
        type: "p",
        text: "If you do nick the quick, stay calm. A small amount of styptic powder, or plain cornstarch if that's what you have, pressed onto the nail tip will usually stop the bleeding quickly. Give your cat a break and a treat, and try again another day.",
      },
      { type: "h2", text: "How Often to Trim" },
      {
        type: "p",
        text: "Every few weeks is a good rhythm for most indoor cats. Keeping a scratching post around helps cats maintain their claws and saves your furniture, but it doesn't replace trimming. Senior cats are worth checking more often, since thicker nails that grow faster than they wear down are common as cats age.",
      },
      { type: "h2", text: "When to Leave It to a Groomer" },
      {
        type: "p",
        text: "Some cats simply won't allow it at home, no matter how patient you are, and that's okay. It's also worth getting help if a nail is already curling toward the paw pad, if your senior cat's nails have become thick and hard to cut, or if you can't see the quick at all. Nail trims are available as a quick, standalone visit at our Funkstown salon, so you don't need to book a full groom just to keep nails short. Cats need a different touch than dogs, and Sittin' Pretty is one of the few local groomers cat owners across Hagerstown, Halfway, and Washington County trust specifically for cat grooming. Give us a call if your cat is due.",
      },
    ],
    relatedServiceSlugs: ["nail-trim-ear-cleaning", "cat-grooming"],
  },
  {
    slug: "how-to-clean-your-dogs-ears-at-home",
    title: "How to Clean Your Dog's Ears at Home (and Signs It's Time for the Vet)",
    metaDescription:
      "Which dogs need regular ear cleaning, how to check and clean your dog's ears safely at home, how often to do it, and the warning signs that mean a vet visit instead.",
    excerpt:
      "Floppy ears, hairy ear canals, and damp weather all make ear care more important. Here's how to check and clean your dog's ears safely at home.",
    eyebrow: "Nail & Ear Care",
    publishedAt: "2026-11-02",
    heroPhotoKey: "triColorLonghairBandana",
    body: [
      {
        type: "p",
        text: "Ears are easy to forget until a dog starts shaking their head or scratching at one side. A quick weekly look and a gentle cleaning when needed can catch problems early, and it's simple to do at home once you know what you're looking for. Damp fall and winter weather around Funkstown and Hagerstown, plus more baths after muddy walks, means more moisture finding its way into ears, which is exactly what makes regular checks worth the habit.",
      },
      { type: "h2", text: "Which Dogs Need Ear Care Most" },
      {
        type: "list",
        items: [
          "Floppy-eared breeds like Cocker Spaniels, Basset Hounds, Labs, and Golden Retrievers, where the ear flap traps warmth and moisture.",
          "Dogs with a lot of hair in the ear canal, such as Poodles, Doodles, Shih Tzus, and Schnauzers, since the hair holds onto wax and debris.",
          "Dogs who swim or get bathed often, because water left in the ear canal is a common starting point for irritation.",
          "Dogs with allergies, which often show up as itchy, red ears.",
        ],
      },
      { type: "h2", text: "A Quick Weekly Check" },
      {
        type: "p",
        text: "Lift each ear flap and take a look and a sniff. A healthy ear is pale pink inside, with little or no wax and no strong smell. A small amount of light-colored wax is normal. Dark, crumbly debris, a yeasty or sour odor, redness, swelling, or a dog who pulls away when you touch the ear are all signs to stop and call your vet rather than clean.",
      },
      { type: "h2", text: "How to Clean Your Dog's Ears" },
      {
        type: "list",
        items: [
          "Use an ear cleaner made for dogs. Your vet can recommend one, especially if your dog has had ear trouble before. Skip hydrogen peroxide, alcohol, and vinegar, which can irritate the ear.",
          "Gently hold the ear flap up and fill the ear canal with the cleaner as directed on the bottle.",
          "Massage the base of the ear for about 20 to 30 seconds. You should hear a soft squishing sound as the cleaner loosens wax.",
          "Step back and let your dog shake their head. This is how most of the loosened debris comes out, so it's a good idea to do this outside or somewhere easy to wipe down.",
          "Wipe the inside of the ear flap and the opening of the canal with a cotton ball or gauze. Never push cotton swabs down into the ear canal, which can pack debris deeper or injure the ear.",
          "Finish with a treat so ear cleaning becomes something your dog doesn't mind.",
        ],
      },
      { type: "h2", text: "How Often to Clean" },
      {
        type: "p",
        text: "It depends on the dog. Some do fine with a cleaning every few weeks or only when the ears look dirty, while dogs prone to ear trouble may need a regular schedule from their vet. More isn't always better: cleaning healthy ears too often can irritate them. After a bath or a swim, gently drying the outer ear with a towel is a good habit for every dog.",
      },
      { type: "h2", text: "When to Call the Vet" },
      {
        type: "p",
        text: "Cleaning is for healthy ears. Head shaking, scratching or rubbing an ear, a head tilt, a strong odor, dark or bloody discharge, redness, swelling, or pain when the ear is touched all point to something a cleaning won't fix, like an infection, ear mites, or something stuck in the ear. Those need a veterinarian. Cats are a different story too: most cats keep their own ears clean, so dirty or itchy ears in a cat are usually worth a vet visit rather than a home cleaning.",
      },
      {
        type: "p",
        text: "At Sittin' Pretty, ear cleaning is available as part of a full groom or on its own, so you can leave it to us between grooms if you'd rather not do it at home. Area veterinary clinics have referred pet owners to our Funkstown salon for decades, and we've been caring for dogs and cats from Hagerstown, Halfway, and across Washington County for more than 40 years. Give us a call to schedule.",
      },
    ],
    relatedServiceSlugs: ["nail-trim-ear-cleaning", "dog-grooming", "dog-bath-and-brush"],
  },
  {
    slug: "lion-cuts-and-sanitary-trims-for-long-haired-cats",
    title: "Lion Cuts and Sanitary Trims for Long-Haired Cats: When a Shorter Cut Helps",
    seoTitle: "Lion Cut & Sanitary Trim for Long-Haired Cats",
    metaDescription:
      "What is a lion cut for cats? When a lion cut or sanitary trim helps a matted Persian, Maine Coon or other long-haired cat, and what to know first.",
    excerpt:
      "Long-haired cats can mat fast, especially as they age. Here's what lion cuts and sanitary trims are, when they help, and what to consider heading into winter.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-11-05",
    heroPhotoKey: "catGrooming",
    body: [
      {
        type: "p",
        text: "Persians, Maine Coons, Ragdolls, Himalayans, and long-haired mixes have gorgeous coats, but those coats can mat quickly, especially as cats get older, put on weight, or slow down and stop reaching every spot. Two shorter cuts come up often when brushing isn't keeping up: the sanitary trim and the lion cut. With colder weather settling over Funkstown and Hagerstown, a lot of owners also wonder whether a shorter cut is a good idea this time of year.",
      },
      { type: "h2", text: "What a Sanitary Trim Is" },
      {
        type: "p",
        text: "A sanitary trim keeps the fur short around the rear end, the belly, and the backs of the hind legs, where long fur tends to get soiled or tangle from litter box use. The rest of the coat stays long. For many senior or heavier cats, this small trim is all they need to stay clean and comfortable.",
      },
      { type: "h2", text: "What a Lion Cut Is" },
      {
        type: "p",
        text: "A lion cut clips the body short while leaving the fur longer on the head and neck, the lower legs, and a tuft at the end of the tail. It looks dramatic, but it's usually about comfort rather than style: it removes a coat that has become too matted or too hard for the cat to manage and gives everyone a fresh start.",
      },
      { type: "h2", text: "Is a Lion Cut Right for a Maine Coon or Persian?" },
      {
        type: "p",
        text: "It can be. Long-haired breeds like Maine Coons, Persians, Ragdolls, and Himalayans are the cats most likely to need one, because their thick, fine coats mat faster than many cats can keep up with on their own. A lion cut makes the most sense when mats have spread across the body or sit tight against the skin. If the trouble is limited to the rear end, the belly, or the backs of the hind legs, a sanitary trim or clipping just the matted spots often solves it while the rest of the coat stays long. A lion cut doesn't replace brushing, either: as the coat grows back over the following months, regular combing is what keeps new mats from forming.",
      },
      { type: "h2", text: "When a Shorter Cut Can Help" },
      {
        type: "list",
        items: [
          "Mats that are tight against the skin or spread across large areas, where brushing them out would be painful.",
          "Senior, arthritic, or overweight cats who can no longer groom their back half on their own.",
          "Cats who keep developing new mats even with regular brushing at home.",
          "Long fur around the rear end that keeps getting soiled.",
        ],
      },
      { type: "h2", text: "What to Know Before You Decide" },
      {
        type: "list",
        items: [
          "Never cut mats out with scissors at home. A cat's skin is thin and stretches up into a tight mat, so it's very easy to cut the skin along with the fur.",
          "Coats grow back, but slowly, often over several months, and the texture can look a little different at first.",
          "In colder months, a cat with a short body clip will feel the chill more. Keep them indoors with warm bedding, and if the mats are limited to a few areas, a sanitary trim or spot clipping may be a better winter choice than a full lion cut.",
          "Regular brushing as the coat grows back, with a wide-toothed metal comb, helps keep new mats from forming.",
          "If a cat who always kept themselves tidy suddenly starts matting, mention it to your vet. A change in self-grooming can be a sign of arthritis, dental pain, weight change, or another health issue.",
        ],
      },
      {
        type: "p",
        text: "Cats need a different touch than dogs, and Sittin' Pretty is one of the few local groomers cat owners in Funkstown, Hagerstown, Halfway, and across Washington County trust specifically for cat grooming. If your long-haired cat is matting or struggling to stay clean, give our Funkstown salon a call to talk through what would work best for their coat.",
      },
    ],
    relatedServiceSlugs: ["cat-grooming", "deshedding-treatment"],
  },
  {
    slug: "grooming-short-haired-dogs",
    title: "Grooming Short-Haired Dogs: Why Labs, Beagles, and Pugs Still Need Regular Care",
    metaDescription:
      "Short coats aren't no-maintenance. How to manage shedding, bathing, nails, ears, and skin folds for short-haired dogs, plus what changes in winter.",
    excerpt:
      "Short coats don't need haircuts, but they still shed, get dirty, and grow nails. Here's a simple care routine for short-haired dogs.",
    eyebrow: "Dog Grooming",
    publishedAt: "2026-11-09",
    heroPhotoKey: "tanPugMixBowtie",
    body: [
      {
        type: "p",
        text: "It's easy to assume a short-haired dog is basically maintenance-free. There's no haircut to schedule and no long coat to tangle. But anyone who has owned a Lab, a Beagle, or a Pug around Funkstown and Hagerstown knows the hair still ends up everywhere, especially once everyone is spending more time indoors for the winter. Short coats need a different routine than long ones, not no routine at all.",
      },
      { type: "h2", text: "Short Coats Still Shed, Sometimes a Lot" },
      {
        type: "p",
        text: "Many short-coated breeds, including Labs, Pugs, Beagles, and Dalmatians, shed steadily all year, and some, like Labs and Pugs, have a dense undercoat underneath the short outer coat. The short, stiff hairs work their way into furniture and clothing more stubbornly than long fur does. A weekly brushing with a rubber curry brush or grooming mitt loosens dead hair before it falls out on its own, and a soft bristle brush afterward picks up what's loose and spreads natural oils for a shinier coat. For heavy shedders, a deshedding treatment can clear out a large amount of loose undercoat at once.",
      },
      { type: "h2", text: "A Simple Routine for Short Coats" },
      {
        type: "list",
        items: [
          "Brush once a week, a little more often during heavy shedding in spring and fall.",
          "Bathe every month or two, or whenever your dog gets into something. Short coats dry quickly, but they still need a dog shampoo and a thorough rinse.",
          "Check nails regularly. If you can hear them clicking on the floor, they're due for a trim.",
          "Look in the ears once a week, especially on floppy-eared breeds like Labs and Beagles, where moisture and debris collect.",
        ],
      },
      { type: "h2", text: "Skin Folds Need Extra Attention" },
      {
        type: "p",
        text: "Wrinkly breeds like Pugs, Bulldogs, and Shar-Peis have folds that trap moisture, food, and debris, which can lead to irritation and odor if they're left alone. A few times a week, gently wipe inside the folds with a soft, damp cloth and then dry them completely. Redness, a strong smell, discharge, or a fold your dog doesn't want touched is worth a call to your vet.",
      },
      { type: "h2", text: "Short Coats in Washington County Winters" },
      {
        type: "p",
        text: "A short, single coat doesn't hold much warmth, so smaller or thin-coated dogs may be more comfortable in a sweater on the coldest walks. Dry indoor heat can also leave short coats flaky or dull. Regular brushing helps by spreading the skin's natural oils, and bathing too often can make dryness worse.",
      },
      {
        type: "p",
        text: "Short-haired dogs don't need a haircut, but they do benefit from a thorough wash and brush-out every so often. That's exactly what our Dog Bath & Brush service is for, and nail trims can be booked on their own whenever they're due. Our Funkstown salon is cage-free and has been caring for dogs from Hagerstown, Halfway, and across Washington County for more than 40 years. Give us a call to schedule.",
      },
    ],
    relatedServiceSlugs: ["dog-bath-and-brush", "deshedding-treatment", "nail-trim-ear-cleaning"],
  },
  {
    slug: "car-rides-and-carriers-on-grooming-day",
    title: "Getting There Calmly: Car Ride and Carrier Tips for Grooming Day",
    metaDescription:
      "For many dogs and cats, the hardest part of grooming day is the trip. Tips for calmer car rides, carrier training for cats, and safe travel in cold weather.",
    excerpt:
      "For a lot of pets, the stressful part of grooming day starts in the driveway. Here's how to make the car ride and the carrier easier for dogs and cats.",
    eyebrow: "Grooming Day Tips",
    publishedAt: "2026-11-13",
    heroPhotoKey: "whiteFluffyYellowBandana",
    body: [
      {
        type: "p",
        text: "For plenty of dogs and most cats, the most stressful part of a grooming visit isn't the bath or the brush. It's the trip. If the only time a pet rides in the car is on the way to somewhere unfamiliar, they can arrive already wound up. Whether you're coming from Hagerstown, Halfway, or elsewhere in Washington County, a little practice before grooming day can make the whole visit calmer.",
      },
      { type: "h2", text: "For Cats: Make the Carrier Part of the Furniture" },
      {
        type: "list",
        items: [
          "Leave the carrier out in a room your cat already likes, door open, with a soft towel inside, instead of bringing it out only on travel days.",
          "Toss treats or a favorite toy inside now and then so the carrier becomes a place good things happen.",
          "A carrier with a top opening, or one that comes apart, makes it easier to get a cat in and out without tipping them.",
          "On the day, carry it level and from underneath rather than by the handle alone, and drape a light towel over it so your cat can't see everything going by.",
        ],
      },
      { type: "h2", text: "For Dogs: Practice Short, Boring Rides" },
      {
        type: "p",
        text: "If your dog only rides to the vet or the groomer, try a few short trips that end somewhere pleasant, or just a loop around the block that ends back home with a treat. Keep the mood relaxed and matter-of-fact. Skip a big meal right before the drive, which helps dogs prone to car sickness. If your dog gets carsick or very anxious in the car no matter what, talk to your vet about options.",
      },
      { type: "h2", text: "Traveling Safely" },
      {
        type: "list",
        items: [
          "Keep pets secured: a carrier buckled in on the back seat for cats and small dogs, or a crate or travel harness for larger dogs.",
          "Keep pets out of the front seat, where an airbag can seriously injure them.",
          "Don't let dogs ride with their head out the window, where debris can hit their eyes.",
          "In cold weather, warm the car up first, and never leave a pet waiting alone in a parked car in winter or summer.",
        ],
      },
      { type: "h2", text: "When You Arrive" },
      {
        type: "p",
        text: "Stay calm and keep goodbyes short; pets pick up on our nerves. Bring anything that helps, like a familiar blanket in the carrier. And if your pet is nervous, mention it when you call to schedule so the visit can be planned around it.",
      },
      {
        type: "p",
        text: "Our Funkstown salon is cage-free, so pets aren't kenneled between steps once they arrive, which helps keep a calm trip from turning into a stressful afternoon. Cats need a different touch than dogs, and Sittin' Pretty is one of the few local groomers pet owners trust specifically for cat grooming. Give us a call to schedule.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "cat-grooming", "puppy-first-groom"],
  },
  {
    slug: "do-cats-need-baths",
    title: "Do Cats Need Baths? When a Bath Helps and How to Make It Easier",
    metaDescription:
      "Most cats rarely need a bath, but some do. When a bath helps a cat, how to bathe a cat at home more calmly, and when it's better left to a cat groomer.",
    excerpt:
      "Most healthy cats keep themselves clean, but there are times a bath really helps. Here's when, and how to make it go more smoothly.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-11-16",
    heroPhotoKey: "catGrooming",
    body: [
      {
        type: "p",
        text: "Most healthy cats don't need routine baths. Their rough tongues and constant self-grooming do a remarkable job of keeping their coats clean. But there are times when a bath genuinely helps, and cat owners around Funkstown and Hagerstown ask about it often, especially as cats settle in indoors for the colder months and long coats start to look a little greasy or unkempt.",
      },
      { type: "h2", text: "When a Bath Can Help" },
      {
        type: "list",
        items: [
          "Long-haired cats whose coats have become greasy, dull, or clumpy, especially along the back and around the tail.",
          "Senior, overweight, or arthritic cats who can no longer reach every spot to groom themselves.",
          "A litter box mishap or anything sticky or messy caught in the fur.",
          "Skin conditions where your veterinarian has recommended a medicated shampoo.",
          "As part of a professional groom, where a bath and thorough dry help lift out loose undercoat.",
        ],
      },
      {
        type: "p",
        text: "One important exception: if your cat gets into something that could be toxic, like antifreeze, essential oils, cleaning products, or anything you're unsure of, call your vet right away. Cats swallow whatever is on their fur while they groom, so the vet should be your first call, not the bathtub.",
      },
      { type: "h2", text: "If You Bathe Your Cat at Home" },
      {
        type: "list",
        items: [
          "Brush thoroughly first. Water tightens tangles into mats, especially in long coats.",
          "Trim nails a day ahead if you can, for your own sake.",
          "Use a shampoo made for cats. Never use a dog shampoo, and especially never a dog flea shampoo, since some ingredients that are safe for dogs are toxic to cats.",
          "Use a sink or tub with just a few inches of lukewarm water and a towel or non-slip mat on the bottom so your cat has secure footing.",
          "Skip the face. Clean it gently with a damp washcloth instead.",
          "Rinse thoroughly. Leftover shampoo can irritate the skin and gets licked off later.",
          "Towel dry well and keep your cat in a warm, draft-free room until the coat is completely dry, which matters more in November than in July.",
          "Keep it short, stay calm, and have a second person help if you can.",
        ],
      },
      { type: "h2", text: "When to Leave It to a Groomer" },
      {
        type: "p",
        text: "Some cats simply panic in water, and that's not a battle worth fighting at home. A professional groom also makes more sense for long-haired cats with a heavy undercoat, cats that are already matted, and seniors who need gentle, careful handling. Cats need a different touch than dogs, and Sittin' Pretty is one of the few local groomers cat owners in Funkstown, Hagerstown, Halfway, and across Washington County trust specifically for cat grooming. Our Funkstown salon is cage-free, so your cat isn't kenneled between steps. Give us a call if your cat could use some help.",
      },
    ],
    relatedServiceSlugs: ["cat-grooming", "deshedding-treatment"],
  },
  {
    slug: "puppy-coat-to-adult-coat-what-changes",
    title: "From Puppy Fluff to Adult Coat: What Changes and How to Stay Ahead of Mats",
    metaDescription:
      "What is puppy fluff? It's the soft first coat your puppy sheds as the adult coat grows in, often between 4 and 12 months. What changes, and how to stop mats.",
    excerpt:
      "That soft puppy fluff doesn't last forever. Here's what happens when the adult coat comes in, and how to keep it from turning into mats.",
    eyebrow: "Puppy Grooming",
    publishedAt: "2026-12-12",
    heroPhotoKey: "whiteFluffyYellowBandana",
    body: [
      {
        type: "p",
        text: "A lot of puppy owners in Funkstown and Hagerstown get a surprise somewhere in the first year: the coat that was soft and easy to brush suddenly starts tangling, shedding, or looking patchy. Nothing is wrong. Your puppy is trading the puppy coat for the adult one, and that stretch is when a little extra brushing saves a lot of trouble later.",
      },
      { type: "h2", text: "What Is Puppy Fluff?" },
      {
        type: "p",
        text: "Puppy fluff is the soft, fine first coat a puppy grows. It is lighter and wispier than an adult coat, which is why young puppies look so fuzzy. It doesn't last: as your puppy matures, the adult coat grows in underneath and the fluff sheds out or gets mixed in. Groomers sometimes call that stretch the coat change, and it is the time when tangles and mats show up fastest.",
      },
      { type: "h2", text: "What's Actually Happening" },
      {
        type: "p",
        text: "Most puppies start out with a soft, fine coat. As they grow, the adult coat comes in underneath and gradually takes over. For many breeds that happens somewhere between about 4 and 12 months, but it varies a lot, and some curly-coated breeds and doodles can take well into their second year to finish the change.",
      },
      { type: "h2", text: "What It Looks Like by Coat Type" },
      {
        type: "list",
        items: [
          "Curly and wavy coats (Poodles, Doodles, Bichons): the adult hair is coarser and tighter than the puppy fluff, and the two textures tangle together fast. This is the most common time for a young doodle to mat.",
          "Double coats (Huskies, Shepherds, Corgis, Goldens): the dense undercoat comes in and the puppy fluff sheds out, sometimes in clumps. Expect a lot of loose fur for a while.",
          "Long, silky coats (Shih Tzus, Yorkies, Maltese): the coat gets longer and finer, and tangles start forming behind the ears, in the armpits, and on the legs.",
          "Short, smooth coats (Labs, Beagles, Pugs): usually the easiest change, though you may notice more shedding and a slightly coarser feel.",
        ],
      },
      { type: "h2", text: "Staying Ahead of Mats at Home" },
      {
        type: "list",
        items: [
          "Brush more often during the change than you think you need to. A few minutes most days beats one long session a week.",
          "Brush all the way down to the skin, a small section at a time, not just across the top of the coat.",
          "Run a metal comb through afterward. If it snags, that spot needs more work.",
          "Pay extra attention to behind the ears, the armpits, the collar line, and the backs of the legs, where friction tangles hair first.",
          "Never bathe a tangled coat before brushing it out. Water tightens tangles into mats.",
        ],
      },
      { type: "h2", text: "How Grooming Helps During the Change" },
      {
        type: "p",
        text: "Regular grooming visits during this stretch keep small tangles from turning into mats close to the skin. For curly and long-coated puppies, a shorter, easy-care trim while the adult coat comes in can make home brushing far more manageable. For double-coated puppies, a deshedding treatment can help lift out the loose puppy fluff and undercoat. And puppies who already know the grooming table from their early visits handle this extra attention much better.",
      },
      {
        type: "p",
        text: "Some shedding and a scruffy look are normal during the change. Bald patches, red or flaky skin, sores, or constant scratching are not, and are worth a call to your veterinarian.",
      },
      { type: "h2", text: "When to Book" },
      {
        type: "p",
        text: "If your puppy hasn't been to a groomer yet, a gentle first visit before the adult coat arrives makes everything easier. Sittin' Pretty's Puppy's First Groom is a gentle, low-stress introduction to the grooming table for puppies and kittens, and our Funkstown salon is cage-free, so young pets aren't kenneled between steps. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["puppy-first-groom", "dog-grooming", "deshedding-treatment"],
  },
  {
    slug: "doodle-grooming-guide",
    title: "Doodle Grooming Guide: Keeping a Goldendoodle or Labradoodle Coat Mat-Free",
    metaDescription:
      "Goldendoodles and Labradoodles are among the hardest coats to keep mat-free. How often to groom, how to brush at home, and what to ask for at the groomer.",
    excerpt:
      "Doodle coats are soft, fluffy, and famously easy to mat. Here's how often to book, how to brush between visits, and how to pick a cut you can keep up with.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-14",
    heroPhotoKey: "tanTerrierMix",
    body: [
      {
        type: "p",
        text: "Goldendoodles, Labradoodles, Bernedoodles, and the rest of the doodle family have become some of the most popular dogs around Funkstown, Hagerstown, and Halfway, and it's easy to see why. But that soft, teddy-bear coat is also one of the most demanding coats a dog can have. Doodles don't shed much, so the loose hair that would normally fall out stays trapped in the coat, and that's exactly how mats form.",
      },
      { type: "h2", text: "Know Which Doodle Coat You Have" },
      {
        type: "p",
        text: "Because doodles are a mix, coats vary a lot, even within the same litter. Knowing which one your dog has helps you set expectations:",
      },
      {
        type: "list",
        items: [
          "Curly coats lean toward the Poodle side. They shed the least but mat the fastest, and need the most frequent brushing and grooming.",
          "Wavy or fleece coats are the classic shaggy doodle look. They're a little more forgiving than tight curls but still tangle easily, especially where the coat rubs.",
          "Straight or flat coats lean toward the Golden or Lab side. They mat less but tend to shed more, so the \"non-shedding\" label doesn't always hold.",
        ],
      },
      {
        type: "p",
        text: "One more thing worth knowing: no dog is truly hypoallergenic. Lower-shedding doodles can be easier for some allergy sufferers, but regular bathing and brushing does more to keep dander down than the breed label does.",
      },
      { type: "h2", text: "How Often Should a Doodle Be Groomed?" },
      {
        type: "p",
        text: "Most doodles do best with a full groom every 4 to 8 weeks. Curlier coats and dogs kept in a longer, fluffier style sit at the more frequent end of that range; dogs kept in a short, easy-care cut can usually stretch a little longer. Waiting until the coat looks overgrown usually means mats have already started close to the skin, where you can't see them.",
      },
      { type: "h2", text: "Brushing Between Grooms" },
      {
        type: "p",
        text: "A quick brush across the top of the coat isn't enough for a doodle. The tangles start underneath, near the skin, so the goal is to reach all the way down:",
      },
      {
        type: "list",
        items: [
          "Line brush: part the coat with one hand and brush a small section at a time with a slicker brush, working from the skin outward.",
          "Follow with a metal comb. If the comb can't glide from skin to tip, that spot isn't finished yet.",
          "Focus on the friction spots: behind the ears, under the collar or harness, the armpits, the belly, and the backs of the legs.",
          "Aim for a few minutes most days rather than one long session a week. Small tangles brush out easily; mats don't.",
          "Brush out tangles before a bath, never after. Water tightens tangles into mats, and a doodle coat that air-dries tangled is hard to save.",
        ],
      },
      { type: "h2", text: "Choosing a Cut You Can Keep Up With" },
      {
        type: "p",
        text: "There's no single \"doodle cut.\" The right length depends on how much brushing you can realistically do at home. A longer, fluffier teddy-bear style looks great but needs daily brushing to stay mat-free. A shorter all-over cut is far easier to live with between visits, and many owners go shorter during busy stretches or muddy, snowy Washington County winters, then let the coat grow back when they have more time. When you book, describe how often you actually brush, not how often you'd like to, so the cut matches your routine.",
      },
      {
        type: "p",
        text: "If a doodle's coat does become heavily matted, it often has to be clipped short. Brushing out mats that are tight to the skin is painful for the dog, and clipping underneath them is the kinder option. The coat grows back, and starting fresh with a regular schedule is the easiest way to keep it from happening again.",
      },
      { type: "h2", text: "Don't Forget Ears, Eyes, and Paws" },
      {
        type: "list",
        items: [
          "Ears: doodles often have floppy ears with hair growing into the ear canal, which can trap moisture. Check and gently clean them regularly, and talk to your veterinarian if you notice redness, odor, or head shaking.",
          "Eyes: hair around the eyes can poke and irritate them. A tidy trim around the face keeps their vision clear.",
          "Paws: hair between the paw pads collects mud, burrs, and winter ice. Keeping it trimmed helps with traction and cleanup.",
          "Nails: like any dog, doodles need regular nail trims so walking stays comfortable.",
        ],
      },
      { type: "h2", text: "Doodle Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so pets aren't kenneled between steps. That's a real comfort for energetic or nervous doodles. Our full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate haircut or trim, and a Dog Bath & Brush is a good refresh between full grooms. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "dog-bath-and-brush", "nail-trim-ear-cleaning"],
  },
  {
    slug: "shih-tzu-grooming-guide",
    title: "Shih Tzu Grooming Guide: Puppy Cuts, Face Care, and Keeping the Coat Tangle-Free",
    metaDescription:
      "How to groom a Shih Tzu: how often to book a full groom, how to brush the coat at home, which cut fits your routine, and how to keep that face clean.",
    excerpt:
      "That long, silky Shih Tzu coat takes real upkeep. Here's how often to book, how to brush between visits, and how to choose a cut you can live with.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-17",
    heroPhotoKey: "grayWhiteShihTzuBlackCollar",
    body: [
      {
        type: "p",
        text: "Shih Tzus are one of the most popular small breeds in Funkstown, Hagerstown, and everywhere else, and they're easy to love. Their coat is another story. A Shih Tzu has hair that keeps growing rather than shedding out on a cycle, so loose hair stays caught in the coat instead of landing on your couch. That's great for your floors and hard on the coat, because trapped hair is what turns into tangles and mats.",
      },
      { type: "h2", text: "How Often Should a Shih Tzu Be Groomed?" },
      {
        type: "p",
        text: "Most Shih Tzus do best with a full groom every 4 to 6 weeks. Dogs kept in a longer coat need the shorter end of that range and daily brushing at home. Dogs kept in a short, easy-care cut can sometimes stretch a little longer, but the face, feet, and sanitary areas still grow fast enough that going much past 6 to 8 weeks usually means hair in the eyes and tangles behind the ears.",
      },
      { type: "h2", text: "Picking a Cut That Fits Your Routine" },
      {
        type: "list",
        items: [
          "Short all-over cut (often called a puppy cut): the coat is trimmed to an even, manageable length over the whole body. This is the most popular choice for family pets because a quick daily brush keeps it in good shape.",
          "Teddy bear style: a short body with a fuller, rounded face. It looks soft and sweet but the longer facial hair needs regular combing and wiping.",
          "Long coat: the classic flowing look. It's beautiful, and it takes daily brushing all the way to the skin plus a topknot or regular trimming to keep hair out of the eyes.",
        ],
      },
      {
        type: "p",
        text: "When you book, be honest about how much brushing actually happens at home. A shorter cut you can keep up with is better for your dog than a long coat that ends up matted and has to be clipped short anyway.",
      },
      { type: "h2", text: "Brushing a Shih Tzu at Home" },
      {
        type: "list",
        items: [
          "Brush in small sections, lifting the hair and working from the skin outward with a slicker or pin brush.",
          "Follow with a metal comb. If it catches, keep working that spot gently before moving on.",
          "Check the tangle hot spots every time: behind the ears, the armpits, the collar or harness line, the belly, and the backs of the back legs.",
          "Keep sessions short and calm. A few minutes most days with a treat at the end beats one long wrestling match on the weekend.",
          "Brush out tangles before a bath, never after. Water tightens tangles into mats.",
        ],
      },
      { type: "h2", text: "That Face Needs Extra Attention" },
      {
        type: "p",
        text: "Shih Tzus have a short muzzle, prominent eyes, and hair that grows toward the eyes, so the face is where a lot of everyday care happens. Wipe the corners of the eyes gently with a soft, damp cloth, keep the hair above the eyes trimmed short or pulled up in a topknot, and comb the beard and mustache after meals so food doesn't dry into the hair. Reddish-brown staining under the eyes is common in light-coated Shih Tzus. If you notice squinting, cloudiness, a lot of discharge, or redness in the eye itself, that's a question for your veterinarian rather than your groomer.",
      },
      { type: "h2", text: "Ears, Paws, and Nails" },
      {
        type: "list",
        items: [
          "Ears: Shih Tzus have floppy ears with hair that can grow into the ear canal and trap moisture. Check them weekly and keep them clean and dry, and talk to your veterinarian about odor, redness, or frequent head shaking.",
          "Paws: hair grows between the pads and over the feet. Keeping it trimmed helps with traction on slick floors and keeps mud, snow, and ice from balling up between the toes in winter.",
          "Nails: small dogs often don't wear their nails down on walks, so regular trims keep their stride comfortable.",
          "Sanitary trim: keeping the hair short around the rear end helps your dog stay clean between grooms.",
        ],
      },
      { type: "h2", text: "When Mats Have Already Formed" },
      {
        type: "p",
        text: "If a Shih Tzu's coat has matted close to the skin, the kindest option is often to clip it short and start fresh. Brushing out tight mats pulls on the skin and is genuinely painful for the dog. The coat grows back, and a regular grooming schedule from there keeps it from happening again.",
      },
      { type: "h2", text: "Shih Tzu Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so small dogs aren't kenneled between steps. Our full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate haircut or trim, and Nail Trim & Ear Cleaning is available as part of a full groom or on its own. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "nail-trim-ear-cleaning", "dog-bath-and-brush"],
  },
  {
    slug: "husky-and-malamute-grooming-guide",
    title: "Husky and Malamute Grooming Guide: Undercoat, Coat Blows, and Why Not to Shave",
    metaDescription:
      "Huskies and Malamutes have a double coat built for cold. How to brush out the undercoat, get through a coat blow, bathe and dry properly, and why shaving usually backfires.",
    excerpt:
      "A Husky or Malamute coat is built for December weather. Here's how to keep the undercoat healthy, get through a coat blow, and why shaving usually isn't the fix.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-18",
    heroPhotoKey: "tricolorDogBandana",
    body: [
      {
        type: "p",
        text: "Siberian Huskies and Alaskan Malamutes are at their happiest this time of year. A cold, snowy December morning in Funkstown or Hagerstown is exactly their kind of weather, and their coat is the reason. Both breeds have a double coat: a dense, woolly undercoat close to the skin and longer, coarser guard hairs on top. Kept in good shape, that coat handles cold, wet, and snow remarkably well. The catch is that it only works when the undercoat is brushed out and able to breathe, and that takes more upkeep than a lot of new owners expect.",
      },
      { type: "h2", text: "How the Double Coat Works" },
      {
        type: "p",
        text: "The soft undercoat traps a layer of air against the skin for warmth. The guard hairs shed water and snow and protect the skin from sun, scrapes, and burrs. When dead undercoat isn't brushed out, it packs down into a dense, felted layer. A packed coat holds moisture and heat against the skin instead of insulating, it hides whatever is going on with the skin underneath, and it's a common place for hot spots to start.",
      },
      { type: "h2", text: "Coat Blows: What to Expect" },
      {
        type: "p",
        text: "Most Huskies and Malamutes shed lightly year-round, then \"blow\" their undercoat heavily about twice a year, usually in spring and again in fall. During a blow the undercoat comes out in clumps and tufts, and it can go on for a few weeks. Dogs who live mostly indoors in heated homes sometimes shed more steadily through the year instead of in two big rounds. Either way, every bit of loose undercoat you remove on purpose is undercoat that doesn't end up packed into the coat or drifting across your floors.",
      },
      { type: "h2", text: "Brushing a Husky or Malamute at Home" },
      {
        type: "list",
        items: [
          "Brush at least once or twice a week, and every day or two during a coat blow.",
          "Start with an undercoat rake to pull out loose undercoat, go over the coat with a slicker brush, then finish with a wide-toothed metal comb. If the comb catches, there's still loose undercoat in that spot.",
          "Line brush: part the coat with one hand and work a small section at a time from the skin outward. Brushing only across the guard hairs leaves the packed undercoat underneath untouched.",
          "Spend extra time where the coat packs first: the \"pants\" on the backs of the thighs, the base and underside of the tail, behind the ears, and the thick ruff around the neck.",
          "Go easy with bladed deshedding tools. Used too hard or too often, they can cut and thin the guard hairs that keep the coat weatherproof.",
          "Brush out loose undercoat before any bath. Wet undercoat clumps and tightens, which makes it much harder to get out afterward.",
        ],
      },
      { type: "h2", text: "Why Shaving Usually Isn't the Answer" },
      {
        type: "p",
        text: "When a Husky is shedding on everything or a Malamute seems warm, shaving can look like the obvious fix. For these breeds it usually backfires. The double coat insulates against heat as well as cold, and the guard hairs protect the skin from sunburn and bug bites. A shaved double coat can also grow back unevenly, with the undercoat returning faster than the guard hairs, leaving a fuzzy, patchy coat that tangles more easily. In some dogs the coat is slow to come back at all. And shaving doesn't stop shedding: the hair that grows back still sheds, just shorter.",
      },
      {
        type: "p",
        text: "There are exceptions. A coat that's severely matted or packed tight against the skin sometimes has to be clipped for the dog's comfort, and your veterinarian may need an area shaved for a medical reason. Outside of situations like those, brushing out the undercoat does far more for a Husky or Malamute than taking the coat off.",
      },
      { type: "h2", text: "Baths and Drying" },
      {
        type: "p",
        text: "Huskies and Malamutes tend to be clean, low-odor dogs, and most don't need frequent baths. A few times a year, or whenever they've rolled in something or come home caked in mud, is plenty for many of them. The hard part is drying. That thick undercoat holds water close to the skin, and a coat that's only towel-dried on top can stay damp underneath for hours. In cold weather that's uncomfortable, and a damp, packed undercoat is a common place for skin irritation to start. Make sure your dog is dry all the way down to the skin before heading back out into the cold.",
      },
      { type: "h2", text: "Paws, Nails, and Skin" },
      {
        type: "list",
        items: [
          "Keep the fur between the paw pads neatly trimmed so snow and ice don't ball up between the toes, and wipe paws after walks on salted sidewalks.",
          "Check nails regularly. Dogs often cover fewer miles on pavement in winter, so nails can get long faster than you'd expect.",
          "While you brush, part the coat and look at the skin. Red, moist, or raw patches, bald spots, flaky skin that doesn't improve, or a spot your dog suddenly guards are worth a call to your veterinarian. A groomer can point out something new, but only a vet can diagnose and treat it.",
        ],
      },
      { type: "h2", text: "Husky and Malamute Grooming in Funkstown" },
      {
        type: "p",
        text: "If your dog's undercoat has gotten ahead of you, our Deshedding Treatment is a deeper treatment for heavy-coated dogs that cuts down on loose fur, and a Dog Bath & Brush is a good refresh between seasonal sheds. Nail Trim & Ear Cleaning is available as part of a visit or on its own. Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, our salon is cage-free, so big dogs aren't kenneled between steps, and owners regularly mention how comfortable their large-breed dogs are with us. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["deshedding-treatment", "dog-bath-and-brush", "nail-trim-ear-cleaning"],
  },
  {
    slug: "golden-retriever-grooming-guide",
    title: "Golden Retriever Grooming Guide: Shedding, Feathering, and Keeping Ears Healthy",
    metaDescription:
      "Golden Retrievers shed year-round, grow long feathering that tangles, and are prone to ear trouble. How often to groom a Golden and how to keep up at home.",
    excerpt:
      "Goldens are easygoing dogs with a coat that's anything but low-maintenance. Here's how to handle the shedding, keep the feathering tidy, and protect those floppy ears.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-21",
    heroPhotoKey: "whiteFluffyPuppy",
    body: [
      {
        type: "p",
        text: "Golden Retrievers are one of the most familiar family dogs on walks around Funkstown, Hagerstown, and Halfway, and anyone who has lived with one knows about the hair. Goldens shed some every day and a lot twice a year, and their long feathering on the legs, chest, belly, and tail tangles more easily than most owners expect. With a regular routine, though, a Golden's coat is very manageable.",
      },
      { type: "h2", text: "The Golden Coat: Two Layers Plus Feathering" },
      {
        type: "p",
        text: "Goldens have a double coat: a soft, dense undercoat that insulates, and a longer, water-resistant outer coat on top. On top of that comes the feathering, the longer hair behind the legs, on the chest and belly, behind the ears, and along the tail. The undercoat is where the shedding comes from; the feathering is where the tangles start.",
      },
      {
        type: "p",
        text: "Because the double coat protects against both cold and sun, shaving a Golden is generally not recommended. Tidy trims and a good deshedding keep the coat comfortable without taking away what it's there to do.",
      },
      { type: "h2", text: "How Often Should a Golden Be Groomed?" },
      {
        type: "p",
        text: "Most Goldens do well with a professional bath, brush-out, and tidy every 6 to 8 weeks, with extra attention during the spring and fall sheds, when the undercoat comes out in clumps. Goldens who swim, roll in the yard, or spend a lot of time outdoors in Washington County's muddy months may need a bath in between.",
      },
      { type: "h2", text: "Brushing Between Visits" },
      {
        type: "list",
        items: [
          "Brush two or three times a week, and daily during heavy shedding. A slicker brush works the feathering; an undercoat rake reaches the dense layer underneath.",
          "Work in sections down to the skin, especially on the chest, the \"pants\" behind the back legs, and the tail.",
          "Check behind the ears every time. The fine, soft hair there tangles faster than anywhere else on a Golden.",
          "Finish with a metal comb through the feathering. If it catches, keep working that spot before it becomes a mat.",
          "Brush before a bath, not after. Loose undercoat that gets wet packs down and is much harder to remove.",
        ],
      },
      { type: "h2", text: "What a Golden \"Tidy\" Includes" },
      {
        type: "p",
        text: "Goldens aren't given a breed haircut the way Poodles or Shih Tzus are. Instead, a groomer keeps the natural look neat with light trims: shaping the feathering on the legs and tail, tidying the hair around the paws and between the pads, neatening the fringe behind and under the ears, and keeping the sanitary area clean. It keeps the coat looking like a Golden, just easier to live with.",
      },
      { type: "h2", text: "Ears, Hot Spots, and Other Trouble Spots" },
      {
        type: "list",
        items: [
          "Ears: Goldens' floppy, heavily furred ears trap warmth and moisture, especially after swimming or baths. Check them weekly and dry them well after water. Redness, odor, or head shaking are worth a call to your veterinarian.",
          "Hot spots: a dense undercoat that stays damp, or packed-in loose fur, can contribute to red, irritated patches. Drying thoroughly and keeping the undercoat brushed out helps.",
          "Paws: hair between the pads collects mud, burrs, and winter ice and can make floors slippery. Keeping it trimmed helps.",
          "Nails: like any dog, Goldens need regular nail trims so walking stays comfortable.",
          "Lumps and bumps: Goldens are a breed where it's especially worth noticing new lumps. Regular brushing and grooming make changes easier to spot, and anything new is worth showing your veterinarian.",
        ],
      },
      { type: "h2", text: "Golden Retriever Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so dogs aren't kenneled between steps. Pet owners regularly mention how comfortable their large-breed dogs are with us. Our full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate trim, our Deshedding Treatment is a deeper treatment that cuts down on loose fur during heavy shedding, and a Dog Bath & Brush is a good refresh between full grooms. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "deshedding-treatment", "dog-bath-and-brush"],
  },
  {
    slug: "corgi-grooming-guide",
    title: "Corgi Grooming Guide: Shedding, Low-Riding Bellies, and Fluffy Coats",
    metaDescription:
      "Corgis shed more than their size suggests. How to brush a Corgi's double coat, keep the belly and feet clean, care for a fluffy Corgi, and why not to shave.",
    excerpt:
      "Corgis are small dogs with a big-dog shedding habit. Here's how to keep up with the undercoat, the muddy belly, and the feet, plus what's different about a fluffy Corgi.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-22",
    heroPhotoKey: "corgiClipperDetail",
    body: [
      {
        type: "p",
        text: "Corgi owners around Funkstown and Hagerstown tend to say the same thing after the first year: nobody warned them about the hair. Pembroke and Cardigan Welsh Corgis are short-legged herding dogs with a thick double coat, and they shed like a much bigger dog. Add a belly that rides a few inches off the ground through every wet lawn and muddy path, and a Corgi needs more regular grooming than their size suggests. The good news is that a simple routine keeps it under control.",
      },
      { type: "h2", text: "The Corgi Coat" },
      {
        type: "p",
        text: "Both Corgi breeds have a double coat: a soft, dense undercoat for insulation and a weather-resistant outer coat on top. They shed steadily all year and heavily about twice a year, usually in spring and fall, when the undercoat comes loose in clumps. Like other double-coated breeds, the undercoat packs down if it isn't brushed out, and a packed coat holds dirt and moisture against the skin.",
      },
      { type: "h2", text: "Brushing a Corgi at Home" },
      {
        type: "list",
        items: [
          "Brush two or three times a week, and every day during a heavy shed. Ten minutes of regular brushing beats one long battle every month.",
          "Use an undercoat rake or slicker brush to pull out loose undercoat, then check with a metal comb. If the comb catches, there's still loose coat in that spot.",
          "Work in small sections from the skin outward, not just across the top of the coat.",
          "Give extra time to the thick \"pants\" on the back legs, the ruff around the neck and chest, and the base of the tail, where the coat packs first.",
          "Brush before a bath. Loose undercoat that gets wet clumps and is much harder to get out afterward.",
        ],
      },
      { type: "h2", text: "The Low-Riding Belly and Feet" },
      {
        type: "p",
        text: "Short legs mean a Corgi's chest, belly, and feet take the brunt of every walk. In a Washington County winter that means wet grass, mud, slush, and road salt. Towel the belly, chest, and legs dry after wet walks rather than letting your Corgi settle down damp, wipe the paws after walking on salted sidewalks, and keep the fur between the pads trimmed so less mud and ice collects between the toes. A neat sanitary trim helps keep the backside clean, too.",
      },
      { type: "h2", text: "Fluffy Corgis Need More Brushing" },
      {
        type: "p",
        text: "Some Corgis are born with a long coat, often called a \"fluffy.\" A fluffy Corgi has longer hair on the ears, chest, legs, and feet, and that longer hair tangles and mats far more easily than a standard Corgi coat, especially behind the ears and in the armpits. If you have a fluffy, plan on brushing more often and on regular grooms to keep the feathering tidy and the feet neat.",
      },
      { type: "h2", text: "Why Shaving Isn't the Fix" },
      {
        type: "p",
        text: "When a Corgi is shedding on everything, a short shave can look tempting. For a double coat it usually isn't a good idea. The coat insulates against heat as well as cold and protects the skin from sun, and a shaved double coat can grow back patchy or with a different texture. Shaving also doesn't stop shedding: the hair that grows back still sheds. Brushing out the undercoat does far more. If a coat is badly matted, a groomer may need to clip it for the dog's comfort, but that's the exception.",
      },
      { type: "h2", text: "Nails, Ears, and Backs" },
      {
        type: "list",
        items: [
          "Keep nails trimmed. Long nails change how a dog stands, and that matters on a long-backed, short-legged dog.",
          "Check the ears weekly. Corgis' upright ears get good airflow, but dirt and wax still build up. Redness, odor, or a lot of head shaking are reasons to call your veterinarian.",
          "Support the back. When you lift a Corgi in or out of the tub or car, support the chest and the hindquarters together rather than lifting from the middle. If your Corgi shows back pain, wobbliness, or reluctance to jump, see your veterinarian.",
          "While you brush, feel for lumps, scabs, or sore spots. A groomer can point out something new, but only a vet can diagnose it.",
        ],
      },
      { type: "h2", text: "Corgi Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so dogs aren't kenneled between steps. Our Deshedding Treatment is a deeper treatment that cuts down on loose fur during heavy shedding, a Dog Bath & Brush is a good refresh between full grooms, and full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate trim. Nail Trim & Ear Cleaning is available as part of a visit or on its own. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["deshedding-treatment", "dog-bath-and-brush", "dog-grooming"],
  },
  {
    slug: "poodle-grooming-guide",
    title: "Poodle Grooming Guide: Clipping Schedules, Popular Cuts, and Curly-Coat Care",
    metaDescription:
      "How to groom a Poodle: how often Toy, Miniature, and Standard Poodles need a clip, which cuts are easiest to live with, and how to brush a curly coat at home.",
    excerpt:
      "A Poodle's coat never stops growing, so grooming isn't optional. Here's how often to book, the cuts most pet Poodles wear, and how to keep curls from matting.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-24",
    heroPhotoKey: "tanTerrierMix",
    body: [
      {
        type: "p",
        text: "Toy, Miniature, and Standard Poodles are smart, athletic dogs with a lot of fans around Funkstown, Hagerstown, and Halfway. They're also the breed most people picture when they think of a dog that needs a groomer. A Poodle's curly coat grows continuously and sheds very little, so without regular clipping it keeps getting longer, and the loose hair it does drop gets caught in the curls and tangles.",
      },
      { type: "h2", text: "Understanding the Poodle Coat" },
      {
        type: "p",
        text: "Poodles have a single, dense coat of tight curls rather than the undercoat-and-topcoat setup of a Golden or Husky. That's why they don't leave hair on the couch the way shedding breeds do, and why their coat can be shaped and clipped into so many styles. The tradeoff is that the coat has to be cut on a schedule. A Poodle coat that's left to grow doesn't stay fluffy for long; it felts and mats close to the skin.",
      },
      { type: "h2", text: "How Often Should a Poodle Be Groomed?" },
      {
        type: "p",
        text: "Most pet Poodles do best with a full groom, including bath, brush-out, clip, and a tidy face and feet, every 4 to 6 weeks. Dogs kept in a shorter cut can sometimes stretch a little longer; dogs kept fluffy and full usually can't. Size doesn't change the schedule much: a Toy Poodle's coat grows just as steadily as a Standard's, there's just less of it.",
      },
      { type: "h2", text: "Popular Cuts for Pet Poodles" },
      {
        type: "p",
        text: "The elaborate show cuts with pom-poms and shaved sections are mostly for the show ring. Pet Poodles usually wear something simpler:",
      },
      {
        type: "list",
        items: [
          "Puppy or teddy-bear cut: an even, moderate length all over with a rounded face. Easy to maintain and one of the most common pet styles.",
          "Lamb cut: a little longer on the legs than the body, for a fuller look without a lot of extra upkeep.",
          "Sporting or kennel cut: short all over with a slightly longer topknot and tail. The most practical choice for active dogs, swimmers, and busy households.",
          "Clean face and feet: many Poodle owners like the face, feet, and base of the tail clipped close for the classic look, while others prefer a fuller, fuzzier face. Either is fine; just say which you want.",
        ],
      },
      {
        type: "p",
        text: "When you book, describe your dog's lifestyle and how much brushing you'll realistically do at home. A shorter cut during the muddy, snowy Washington County winter is a common choice, letting the coat grow fuller again in spring.",
      },
      { type: "h2", text: "Brushing a Curly Coat at Home" },
      {
        type: "list",
        items: [
          "Brush a few times a week, or every day for a longer cut. Curly coats tangle from the skin outward, so a quick pass over the top won't catch them.",
          "Line brush with a slicker brush: lift a section of coat, brush down to the skin, then move on to the next section.",
          "Check your work with a metal comb. If it can't slide from the skin to the tips, that spot isn't done.",
          "Spend extra time on the ears, armpits, collar line, and the backs of the legs, where friction mats curls first.",
          "Always brush out tangles before a bath. Water tightens tangles in a curly coat, and a wet Poodle coat left to air-dry can mat quickly.",
        ],
      },
      { type: "h2", text: "Ears, Eyes, and Nails" },
      {
        type: "list",
        items: [
          "Ears: Poodles grow hair inside the ear canal, and their ears hang down over it, which can hold in wax and moisture. Check them weekly and keep them clean and dry. Redness, odor, or head shaking are worth a call to your veterinarian.",
          "Eyes: many Poodles, especially lighter-colored Toys and Minis, get tear staining around the eyes. Gently wiping the area daily and keeping the hair there trimmed short helps.",
          "Nails: Poodles are light on their feet and nails grow quickly. Regular trims keep walking comfortable and protect your floors.",
        ],
      },
      { type: "h2", text: "Poodle Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so dogs aren't kenneled between steps. Our full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate haircut or trim, and Nail Trim & Ear Cleaning is available as part of a full groom or on its own. If you have a Poodle puppy, our Puppy's First Groom is a gentle, low-stress introduction to the grooming table that sets them up for a lifetime of regular clips. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "nail-trim-ear-cleaning", "puppy-first-groom"],
  },
  {
    slug: "yorkie-grooming-guide",
    title: "Yorkie Grooming Guide: Puppy Cuts, Silky Coats, and Small-Dog Care",
    metaDescription:
      "How to groom a Yorkshire Terrier: how often a Yorkie needs a haircut, the puppy cut vs. a long coat, brushing silky hair at home, and ear, eye, and teeth care.",
    excerpt:
      "A Yorkie's silky hair keeps growing and tangles easily. Here's how often to book, which cuts are easiest to live with, and how to care for that coat at home.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-25",
    heroPhotoKey: "tanChihuahua",
    body: [
      {
        type: "p",
        text: "Yorkshire Terriers pack a big personality into a very small dog, and they're a common sight on leashes around Funkstown, Hagerstown, and Williamsport. That fine, glossy coat is a big part of their charm, and it's also why Yorkies are regulars at the grooming salon. Their hair grows continuously and sheds very little, so it keeps getting longer and catches every tangle unless it's cut and brushed on a schedule.",
      },
      { type: "h2", text: "Understanding the Yorkie Coat" },
      {
        type: "p",
        text: "A Yorkie has a single coat of fine, silky hair, much closer in texture to human hair than to the fur of a Lab or a Husky. With no thick undercoat, they leave very little hair around the house. The tradeoff is that the hair they do lose gets caught in the coat instead of falling out, and fine hair tangles and knots quickly, especially where it rubs.",
      },
      {
        type: "p",
        text: "If you have a Yorkie puppy, expect the coat to change. Most are born mostly black with tan points, and the black gradually lightens toward the steel-blue and tan of an adult over the first year or two. The texture often changes as the adult coat comes in too, and that in-between stage is when tangles can show up faster than before.",
      },
      { type: "h2", text: "How Often Should a Yorkie Be Groomed?" },
      {
        type: "p",
        text: "Most pet Yorkies kept in a shorter cut do well with a full groom every 4 to 6 weeks: a bath, a thorough brush-out, a haircut, a tidy face, feet, and sanitary area, and nails and ears. A Yorkie kept in a long, flowing coat needs much more work at home, usually daily brushing, and still benefits from regular baths and trims to keep the ends, feet, and hygiene areas neat.",
      },
      { type: "h2", text: "Popular Cuts for Pet Yorkies" },
      {
        type: "list",
        items: [
          "Puppy cut: an even, short-to-moderate length all over with a rounded, tidy face. By far the most popular choice for pet Yorkies because it's comfortable and easy to brush.",
          "Teddy-bear face: a puppy-cut body with the hair on the head left a little fuller and rounded, for a softer look.",
          "Topknot: some owners keep the hair on top of the head longer and tie it up in a small bow or band to keep it out of the eyes.",
          "Long coat: the floor-length look seen in the show ring. Beautiful, but it takes daily care, and most busy households find a shorter cut far easier to live with.",
        ],
      },
      {
        type: "p",
        text: "Many groomers also trim the hair on the top third or so of a Yorkie's ears short. It's a traditional part of the look, and it lightens the ear so it's easier for it to stand up. When you book, tell us how much brushing you'll realistically do at home. During a wet, muddy Washington County winter, plenty of owners go a little shorter and let the coat grow out again in spring.",
      },
      { type: "h2", text: "Brushing a Silky Coat at Home" },
      {
        type: "list",
        items: [
          "Brush a few times a week for a puppy cut, and every day for a longer coat. Short, gentle sessions work better than one long one for a small dog.",
          "Use a pin brush or soft slicker brush, then check with a fine metal comb. If the comb can't slide from the skin to the tips, keep working that spot gently.",
          "Pay extra attention behind the ears, under the collar or harness, in the armpits, and on the back legs, where fine hair knots first.",
          "Mist the coat lightly with water or a dog-safe detangling spray before brushing. Brushing a completely dry silky coat can break the hair.",
          "Don't bathe over tangles. Water tightens knots, so brush them out first or leave them for your groomer.",
        ],
      },
      { type: "h2", text: "Eyes, Ears, Nails, and Teeth" },
      {
        type: "list",
        items: [
          "Eyes: hair near the eyes can poke and irritate them, and some Yorkies get tear staining. Keeping that hair trimmed or tied up, and gently wiping the area each day, helps.",
          "Ears: check them weekly. Some Yorkies grow hair inside the ear canal that can hold in wax. Redness, odor, or a lot of head shaking or scratching are worth a call to your veterinarian.",
          "Nails: a Yorkie is light enough that nails rarely wear down on their own, so regular trims keep their small feet comfortable. Don't forget the dewclaws.",
          "Teeth: small breeds like Yorkies have a lot of teeth in a small mouth, and many owners find tartar builds up quickly. Brushing at home helps, and your veterinarian is the right person to check their teeth and recommend dental care.",
        ],
      },
      {
        type: "p",
        text: "Small dogs also get chilly after a bath in cold weather. Plan to keep your Yorkie inside and warm for a while after a groom on a cold day, and if you ever notice lumps, sore spots, or skin changes while brushing, have your veterinarian take a look.",
      },
      { type: "h2", text: "Yorkie Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so small dogs aren't kenneled between steps. Our full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate haircut or trim, and Nail Trim & Ear Cleaning is available as part of a full groom or on its own. If you've just brought home a Yorkie puppy, our Puppy's First Groom is a gentle, low-stress introduction to the grooming table. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "nail-trim-ear-cleaning", "puppy-first-groom"],
  },
  {
    slug: "persian-cat-grooming-guide",
    title: "Persian Cat Grooming Guide: Daily Combing, Face Care, and Preventing Mats",
    metaDescription:
      "How to groom a Persian cat: why the long, fine coat mats so easily, how to comb at home, keeping that flat face clean, and how often to see a professional groomer.",
    excerpt:
      "Persians have one of the most beautiful coats in the cat world, and one of the most demanding. Here's how to keep it mat-free and keep that sweet face clean.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-28",
    heroPhotoKey: "catGrooming",
    body: [
      {
        type: "p",
        text: "Persian cats are famous for their long, flowing coats and calm personalities, and they have plenty of devoted owners around Funkstown, Hagerstown, and Halfway. But a Persian's coat isn't one a cat can keep up with on her own. The hair is long, fine, and dense, and without regular help from you, it mats, sometimes all the way down to the skin.",
      },
      { type: "h2", text: "Why the Persian Coat Mats So Easily" },
      {
        type: "p",
        text: "Persians have a thick, soft undercoat under a long outer coat, and the hair is finer than most cats'. Loose undercoat doesn't fall away; it gets caught in the long hair around it and starts to knot. Mats tend to form first in the places that move or rub the most: behind the ears, under the chin and collar area, in the armpits, along the belly, and on the britches behind the back legs. A Persian's own grooming can't keep up, and swallowing all that long hair is also why Persians are prone to hairballs.",
      },
      { type: "h2", text: "Combing at Home: A Little Every Day" },
      {
        type: "list",
        items: [
          "Aim for a short session every day. Five minutes daily is far easier on you and your cat than a long battle once a week.",
          "Use a wide-tooth metal comb first, then a finer comb. Work in small sections and comb all the way to the skin, not just across the top of the coat.",
          "Hold the hair near the skin when you hit a tangle so you aren't pulling on your cat's skin, and work the tangle out from the ends.",
          "Never cut a mat out with scissors. Cat skin is thin and gets pulled up into the mat, and it's very easy to cut the skin by accident. Leave tight mats for a professional.",
          "Keep sessions calm and short, and stop before your cat gets fed up. Treats at the end help a lot.",
        ],
      },
      { type: "h2", text: "Caring for That Flat Face" },
      {
        type: "p",
        text: "A Persian's short nose and large, round eyes are part of the breed's charm, but they also mean many Persians have runny eyes and tear staining, and food can collect in the folds around the face. Gently wipe around the eyes and face daily with a soft, damp cloth or cotton pad, using a fresh one for each eye, and dry the area afterward. If the discharge changes color, gets heavier, or your cat is squinting or pawing at an eye, call your veterinarian.",
      },
      { type: "h2", text: "How Often Should a Persian Be Professionally Groomed?" },
      {
        type: "p",
        text: "Many Persians do well with a professional groom every 4 to 8 weeks, depending on how much combing happens at home and how quickly their coat tangles. A professional groom for a Persian can include a thorough brush-out and dematting, a sanitary trim to keep the rear end clean, nail trims, and, for cats whose coats have gotten away from their owners, a shorter clip such as a lion cut so the coat can start fresh. Senior Persians and cats who no longer groom themselves well often need help more often.",
      },
      { type: "h2", text: "Persian Cat Grooming in Funkstown" },
      {
        type: "p",
        text: "Cats need a different touch than dogs, and Sittin' Pretty Pet Grooming is one of the few groomers in the Hagerstown and Washington County area that pet owners trust specifically for cat grooming. Our Funkstown salon has more than 40 years of grooming experience and is cage-free, so cats aren't kenneled between steps. Our Cat Grooming service is for owners who'd rather leave it to an experienced groomer, and Nail Trim & Ear Cleaning is available as part of a full groom or on its own. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["cat-grooming", "nail-trim-ear-cleaning", "deshedding-treatment"],
  },
  {
    slug: "maltese-grooming-guide",
    title: "Maltese Grooming Guide: Puppy Cuts, White-Coat Care, and Keeping Tangles Away",
    metaDescription:
      "How to groom a Maltese: how often to book a haircut, the easiest cuts for pets, brushing a fine white coat at home, and caring for eyes, ears, and teeth.",
    excerpt:
      "A Maltese's long white hair is gorgeous, and it tangles fast. Here's how often to book, which cuts are easiest to live with, and how to keep that coat bright at home.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-29",
    heroPhotoKey: "creamFluffyDog",
    body: [
      {
        type: "p",
        text: "The Maltese is a small, gentle dog with a long, pure white coat, and Maltese and Maltese mixes are favorite companions all over Funkstown, Hagerstown, and Boonsboro. That coat is the first thing people notice. It's also the reason a Maltese needs regular grooming: the hair keeps growing, it's fine enough to knot easily, and it shows every bit of dirt, food, and tear staining.",
      },
      { type: "h2", text: "Understanding the Maltese Coat" },
      {
        type: "p",
        text: "A Maltese has a single coat of silky hair with no thick undercoat, so you won't find tumbleweeds of fur around the house. The hair that does come loose tends to stay caught in the coat instead of falling out, though, and fine hair tangles quickly wherever it rubs: behind the ears, under the collar or harness, in the armpits, and on the backs of the legs. Left alone for a few weeks, those small tangles tighten into mats close to the skin.",
      },
      { type: "h2", text: "How Often Should a Maltese Be Groomed?" },
      {
        type: "p",
        text: "Most pet Maltese in a shorter cut do well with a full groom every 4 to 6 weeks: a bath, a thorough brush-out, a haircut, a tidy face, feet, and sanitary area, and nails and ears. A Maltese kept in a long coat needs brushing at home every day and still benefits from regular professional baths and trims. If you'd like more time between haircuts, a bath and brush partway between full grooms keeps the coat clean and tangle-free.",
      },
      { type: "h2", text: "Popular Cuts for Pet Maltese" },
      {
        type: "list",
        items: [
          "Puppy cut: an even, short-to-moderate length all over with a neat, rounded face. It's the most popular choice for pets because it's comfortable and much easier to brush.",
          "Teddy-bear face: a puppy-cut body with the hair on the head and muzzle left fuller and rounded, for a softer look.",
          "Topknot: the hair on top of the head is kept longer and tied up with a small band or bow, which keeps it out of the eyes.",
          "Long coat: the floor-length look from the show ring. It's beautiful, but it takes daily care, and most busy households find a shorter cut easier to live with.",
        ],
      },
      {
        type: "p",
        text: "When you book, tell us how much brushing you'll realistically do between visits, and we can suggest a length that fits. Plenty of owners go a little shorter through the muddy Washington County winter and let the coat grow back in spring.",
      },
      { type: "h2", text: "Brushing and Keeping the Coat White at Home" },
      {
        type: "list",
        items: [
          "Brush a few times a week for a puppy cut, and every day for a longer coat. Keep sessions short and gentle for a small dog.",
          "Use a pin brush or soft slicker brush, then check with a fine metal comb. If the comb can't slide from the skin to the tips, keep working that spot gently.",
          "Mist the coat lightly with water or a dog-safe detangling spray before brushing. Brushing a completely dry, fine coat can break the hair.",
          "Don't bathe over tangles. Water tightens knots, so brush them out first or leave them for your groomer.",
          "Wipe the beard after meals. Food and water left in the hair around the mouth can stain a white coat and start to smell.",
          "Dry the coat all the way after a bath or a wet walk. Damp hair close to the skin mats faster and can irritate the skin.",
        ],
      },
      { type: "h2", text: "Eyes, Ears, Nails, and Teeth" },
      {
        type: "list",
        items: [
          "Eyes: many Maltese get reddish-brown tear staining under the eyes, and it shows clearly on white hair. Keeping the hair around the eyes trimmed or tied up, and gently wiping and drying the area each day, helps.",
          "Ears: Maltese have drop ears covered in long hair, which can hold in warmth and moisture. Check them weekly, and call your veterinarian if you notice redness, odor, discharge, or a lot of head shaking or scratching.",
          "Nails: a Maltese is light enough that nails rarely wear down on their own. Regular trims keep their feet comfortable, and don't forget the dewclaws.",
          "Teeth: small breeds have a lot of teeth in a small mouth, and many owners find tartar builds up quickly. Brushing at home helps, and your veterinarian is the right person to check their teeth and recommend dental care.",
        ],
      },
      {
        type: "p",
        text: "If tear staining appears suddenly, the eyes look red or cloudy, or your dog is squinting or pawing at their face, have your veterinarian take a look. The same goes for any lumps, sore spots, or skin changes you notice while brushing.",
      },
      { type: "h2", text: "Maltese Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so small dogs aren't kenneled between steps. Our full-service Dog Grooming includes a bath, brush-out, and a breed-appropriate haircut or trim, Dog Bath & Brush is a refresh between full grooms, and Nail Trim & Ear Cleaning is available as part of a full groom or on its own. Bringing home a Maltese puppy? Our Puppy's First Groom is a gentle, low-stress introduction to the grooming table. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-grooming", "dog-bath-and-brush", "nail-trim-ear-cleaning", "puppy-first-groom"],
  },
  {
    slug: "maine-coon-grooming-guide",
    title: "Maine Coon Grooming Guide: Shaggy Coats, Seasonal Shedding, and Big-Cat Care",
    metaDescription:
      "How to groom a Maine Coon: where the shaggy coat mats, how often to comb at home, handling seasonal shedding, and when a professional cat groomer helps.",
    excerpt:
      "Maine Coons have a rugged, shaggy coat that's easier than a Persian's but still needs help. Here's where it mats, how to keep up at home, and what to do at shedding time.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2026-12-31",
    heroPhotoKey: "catGrooming",
    body: [
      {
        type: "p",
        text: "Maine Coons are gentle giants: big, friendly, and often as social as a dog. They're popular with cat lovers in Funkstown, Hagerstown, and Halfway, and their thick, shaggy coat is a big part of their look. That coat was built for cold winters, and it's more practical than a Persian's, but a Maine Coon still can't keep all of it in order alone, especially as it gets older or heavier.",
      },
      { type: "h2", text: "How the Maine Coon Coat Is Built" },
      {
        type: "p",
        text: "A Maine Coon's coat is uneven on purpose. It's shorter on the head and shoulders and gets longer and fuller down the back and sides, with a long ruff around the chest, shaggy \"britches\" on the back legs, a heavily furred belly, and a big plumed tail. Many have tufts on the ears and between the toes. The outer coat is somewhat water-resistant, and there's a soft undercoat beneath it. The coat is silkier and less prone to felting than a Persian's, but the longest areas still tangle.",
      },
      { type: "h2", text: "Where Maine Coons Mat" },
      {
        type: "list",
        items: [
          "The belly and the insides of the back legs, where the coat is longest and rubs as the cat walks.",
          "The britches, which can also get soiled and matted around the rear end.",
          "The armpits and the chest ruff, where the front legs move against the coat.",
          "Behind the ears and under the collar line, where the fine hair tangles quickly.",
          "Big, older, or overweight Maine Coons often can't reach their back half well, so mats there are a common sign a cat needs more help.",
        ],
      },
      { type: "h2", text: "Combing at Home" },
      {
        type: "list",
        items: [
          "Comb two or three times a week, and more often during heavy shedding. A wide-tooth metal comb, followed by a finer comb, works well on this coat.",
          "Comb in sections all the way to the skin, paying the most attention to the belly, britches, and armpits.",
          "Go gently on the belly and back legs, where many cats are sensitive. Short, calm sessions with treats work far better than one long struggle.",
          "Leave tight mats alone rather than cutting them with scissors. Cat skin is thin and easily nicked, and a professional can remove them safely.",
        ],
      },
      { type: "h2", text: "Shedding Season" },
      {
        type: "p",
        text: "Maine Coons tend to shed most heavily in spring, when the thick winter coat comes out, and again in the fall. During those weeks, loose undercoat that isn't combed out gets trapped in the long hair and starts to mat, and more of it ends up swallowed as hairballs. Extra combing at home, plus a deshedding treatment at the start of the season, helps a lot.",
      },
      { type: "h2", text: "Nails, Ears, and Bathing" },
      {
        type: "p",
        text: "Maine Coons are big cats with big paws, so regular nail trims protect your furniture, and you. Check those tufted ears now and then for dirt or wax, and call your veterinarian if you notice redness, odor, or scratching. Most Maine Coons don't need frequent baths, but an occasional professional bath and thorough dry can help a greasy or heavily shedding coat, and a sanitary trim keeps the britches clean.",
      },
      { type: "h2", text: "Maine Coon Grooming in Funkstown" },
      {
        type: "p",
        text: "Cats need a different touch than dogs, and Sittin' Pretty Pet Grooming is one of the few groomers in the Hagerstown and Washington County area that pet owners trust specifically for cat grooming. Our Funkstown salon has more than 40 years of grooming experience and is cage-free, so cats aren't kenneled between steps. Our Cat Grooming service is for owners who'd rather leave it to an experienced groomer, our Deshedding Treatment is a deeper treatment for heavy-coated cats to cut down on loose fur, and Nail Trim & Ear Cleaning is available as part of a full groom or on its own. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["cat-grooming", "deshedding-treatment", "nail-trim-ear-cleaning"],
  },
  {
    slug: "chihuahua-grooming-guide",
    title: "Chihuahua Grooming Guide: Smooth and Long Coats, Nail Care, and Small-Dog Comfort",
    metaDescription:
      "How to groom a Chihuahua: caring for smooth and long coats, how often to bathe, why nail trims matter most, and keeping a tiny dog warm and comfortable.",
    excerpt:
      "Chihuahuas don't need fancy haircuts, but they do need regular care. Here's how to look after a smooth or long coat, keep nails short, and make grooming easy on a tiny dog.",
    eyebrow: "Breed Grooming Guides",
    publishedAt: "2027-01-01",
    heroPhotoKey: "tanPugMixBowtie",
    body: [
      {
        type: "p",
        text: "Chihuahuas are the smallest dogs most of us will ever meet, with big eyes, big ears, and plenty of personality. Chihuahuas and Chihuahua mixes are everywhere in Funkstown, Hagerstown, and Williamsport, and because they don't need elaborate haircuts, their grooming can be easy to overlook. A Chihuahua still needs regular baths, brushing, and, above all, nail care to stay comfortable.",
      },
      { type: "h2", text: "Smooth Coat or Long Coat?" },
      {
        type: "p",
        text: "Chihuahuas come in two coat types. A smooth-coat Chihuahua has short, glossy hair that lies close to the body. A long-coat Chihuahua has soft, longer hair with feathering on the ears, a ruff around the neck, fringe on the legs, and a plumed tail. Both shed, usually a little year-round with heavier shedding in spring and fall. Neither coat normally needs a full haircut, but the long coat needs more brushing and a regular tidy.",
      },
      { type: "h2", text: "How Often Should a Chihuahua Be Groomed?" },
      {
        type: "list",
        items: [
          "Smooth coat: a bath and brush every 6 to 8 weeks is plenty for most, or sooner if they roll in something. Frequent baths can dry out the skin of a small, short-coated dog.",
          "Long coat: a bath and brush every 4 to 6 weeks, with the feet, ear fringe, and sanitary area tidied so the longer hair stays clean and tangle-free.",
          "Both: nails every 3 to 4 weeks. For many Chihuahuas, this matters more than anything else on the list.",
        ],
      },
      { type: "h2", text: "Why Nails Matter So Much" },
      {
        type: "p",
        text: "A Chihuahua weighs so little that walking barely files the nails down, especially for a dog who gets carried a lot or spends the winter indoors. Long nails push the toes out of position, make it harder to grip smooth floors, and can curl around and catch on blankets and carpet. The dewclaws on the inside of the legs never touch the ground, so they can grow into a curve if they're forgotten. And the longer a nail gets, the longer the quick inside it grows, which makes it harder to bring the nail back to a healthy length. Regular, short trims keep all of that from starting.",
      },
      { type: "h2", text: "Brushing at Home" },
      {
        type: "list",
        items: [
          "Smooth coat: once a week with a soft bristle brush or a rubber grooming mitt lifts out loose hair and spreads natural oils through the coat.",
          "Long coat: two or three times a week with a pin brush or soft slicker, then a fine comb. Check behind the ears, in the armpits, on the back of the legs, and on the tail, where the soft hair tangles first.",
          "Use a light touch. A tiny dog has thin skin, and a slicker brush pressed too hard can scrape it.",
          "Keep sessions short and end with a treat, so brushing is something your dog looks forward to.",
        ],
      },
      { type: "h2", text: "Keeping a Tiny Dog Comfortable" },
      {
        type: "list",
        items: [
          "Chihuahuas get cold quickly. After a bath, dry them completely before they go outside, especially during a Washington County winter.",
          "A sweater or coat helps on cold walks, but take it off indoors. On a long-coated Chihuahua, clothing rubbing all day can tangle the hair underneath.",
          "Support their whole body when you lift them, and don't let them jump down from a grooming table, counter, or high bed. Small legs are easy to hurt.",
          "Handle the paws, ears, and mouth for a few seconds at a time during quiet moments at home. It makes nail trims and ear checks much easier for everyone.",
        ],
      },
      { type: "h2", text: "Eyes, Ears, and Teeth" },
      {
        type: "list",
        items: [
          "Eyes: those big, prominent eyes can collect tear residue in the corners. Wipe gently with a soft, damp cloth.",
          "Ears: large upright ears catch dust and debris. A quick look each week helps you notice redness, wax buildup, or odor early.",
          "Teeth: Chihuahuas have a full set of teeth in a very small mouth, and tartar tends to build up quickly. Brushing at home helps, and your veterinarian is the right person to check their teeth and recommend dental care.",
        ],
      },
      {
        type: "p",
        text: "Grooming is a good time to notice changes, but it isn't a substitute for veterinary care. If you see red or cloudy eyes, squinting, ear redness or odor, bad breath or sore gums, bald patches, itchy skin, or a limp or skipping step on a back leg, have your veterinarian take a look.",
      },
      { type: "h2", text: "Chihuahua Grooming in Funkstown" },
      {
        type: "p",
        text: "Sittin' Pretty Pet Grooming has been grooming dogs in the Funkstown area for over 40 years, and our salon is cage-free, so small dogs aren't kenneled between steps. Local pet owners regularly mention how comfortable their nervous dogs are during and after their groom. Dog Bath & Brush is a thorough bath and brush-out that suits most Chihuahuas well, Nail Trim & Ear Cleaning is available as part of a groom or on its own, and full-service Dog Grooming adds a trim for long coats that need tidying. Bringing home a Chihuahua puppy? Our Puppy's First Groom is a gentle, low-stress introduction to the grooming table. Call (301) 790-0466 to schedule. We're open Tuesday through Friday 8 AM to 4 PM and Saturday 8 AM to 2 PM.",
      },
    ],
    relatedServiceSlugs: ["dog-bath-and-brush", "nail-trim-ear-cleaning", "dog-grooming", "puppy-first-groom"],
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
