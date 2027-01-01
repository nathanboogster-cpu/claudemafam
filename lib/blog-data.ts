import { PATHS } from "./site-data";

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  // Optional search-result title (the <title> tag). The page's H1 keeps `title`.
  seoTitle?: string;
  description: string;
  date: string; // ISO date, e.g. "2026-08-18"
  category: string;
  excerpt: string;
  content: BlogContentBlock[];
  relatedPath: string;
  relatedLabel: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-often-to-groom-your-dog-in-the-high-desert-heat",
    title: "How Often Should You Groom Your Dog in the High Desert Heat?",
    description:
      "How Victorville's hot, dry summers affect your dog's coat and skin, and how often to schedule grooming to keep them comfortable.",
    date: "2026-08-05",
    category: "Grooming Tips",
    excerpt:
      "Victorville summers are hot and dry, and that combination is tougher on a dog's coat and skin than most pet parents realize.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Victorville summers are hot and dry, and that combination is tougher on a dog's coat and skin than most pet parents realize. Heat and low humidity dry out skin, and a matted or overgrown coat traps warmth right against the body instead of letting it escape.",
      },
      { type: "heading", text: "Why coat condition matters more in summer" },
      {
        type: "paragraph",
        text: "A dog's coat is part of their temperature regulation system, not just their appearance. Mats and heavy undercoat buildup block airflow to the skin and can make it harder for a dog to cool down. Regular brushing and deshedding during the warmer months helps their natural cooling actually work.",
      },
      { type: "heading", text: "A general grooming schedule" },
      {
        type: "list",
        items: [
          "Short-coated breeds: every 6–8 weeks, with more frequent brushing at home",
          "Double-coated breeds (Huskies, Shepherds, etc.): deshedding every 4–6 weeks during shedding season",
          "Long-haired or curly-coated breeds: every 4–6 weeks to prevent matting",
          "Any breed, any coat: check paw pads and between toes more often in summer — hot pavement and dry skin cause more irritation this time of year",
        ],
      },
      {
        type: "paragraph",
        text: "Every dog's coat and skin are different, so these are general guidelines rather than a fixed rule — a quick call is the easiest way to figure out the right interval for your specific dog.",
      },
    ],
  },
  {
    slug: "mobile-vs-in-store-grooming-which-is-right-for-your-pet",
    title: "Mobile vs. In-Store Grooming: Which Is Right for Your Pet?",
    description:
      "The real tradeoffs between mobile pet grooming and a traditional in-store appointment, so you can pick what actually fits your pet and your schedule.",
    date: "2026-08-19",
    category: "Grooming Tips",
    excerpt:
      "Neither option is universally \"better\" — it comes down to your pet's temperament, your schedule, and what you're trying to solve for.",
    relatedPath: PATHS.mobile,
    relatedLabel: "Learn about Pampered Puppies At Your Door",
    content: [
      {
        type: "paragraph",
        text: "Mobile grooming has grown a lot in popularity, but that doesn't mean it's automatically the right fit for every pet. Neither option is universally \"better\" — it comes down to your pet's temperament, your schedule, and what you're trying to solve for.",
      },
      { type: "heading", text: "When mobile grooming tends to make sense" },
      {
        type: "list",
        items: [
          "Pets that get anxious around other animals or unfamiliar spaces",
          "Senior pets or pets with mobility issues who'd rather skip the car ride",
          "Multi-pet households where coordinating one in-store trip is a hassle",
          "Busy schedules where a groomer coming to you saves real time",
        ],
      },
      { type: "heading", text: "When an in-store visit still fits better" },
      {
        type: "list",
        items: [
          "Pets that do fine with new environments and enjoy the outing",
          "More involved services that benefit from a full studio setup",
          "Pet parents who prefer the lower per-visit cost of an in-store appointment",
        ],
      },
      {
        type: "paragraph",
        text: "Mobile visits typically run a bit higher than the same in-store service, since it covers the groomer's travel and setup at your home. If you're not sure which makes sense for your pet, it's worth just asking — a quick conversation about your pet's personality and your routine usually makes the answer obvious.",
      },
    ],
  },
  {
    slug: "getting-your-anxious-dog-ready-for-their-first-groom",
    title: "Getting Your Anxious Dog Ready for Their First Groom",
    description:
      "Practical, low-stress ways to prepare a nervous or first-time dog for their grooming appointment, from handling practice to what to tell your groomer.",
    date: "2026-09-02",
    category: "Pet Care",
    excerpt:
      "A little preparation at home can make a real difference in how your dog experiences their first appointment.",
    relatedPath: PATHS.anxious,
    relatedLabel: "See our Anxious & Senior Dog Grooming page",
    content: [
      {
        type: "paragraph",
        text: "A nervous first grooming visit is one of the most common worries pet parents bring up — and it's a completely reasonable one. Clippers, water, and being handled by someone new are all new experiences for a dog, and a little preparation at home can make a real difference in how they experience their first appointment.",
      },
      { type: "heading", text: "Before the appointment" },
      {
        type: "list",
        items: [
          "Get your dog comfortable being touched on their paws, ears, and face during normal petting at home",
          "Let them hear the sound of clippers or a hair dryer from a distance (a video works fine) so it's not their first time hearing it at the groomer",
          "Keep the morning of the appointment calm — a walk beforehand can help burn off nervous energy",
          "Avoid a big breakfast right before if your dog tends to get carsick or anxious",
        ],
      },
      { type: "heading", text: "What to tell your groomer" },
      {
        type: "paragraph",
        text: "Always mention any past bad experiences, specific triggers (nail trims, dryers, being crated), or medical issues before the appointment starts. A groomer who knows what to expect can adjust their pace and approach instead of discovering it mid-groom.",
      },
      {
        type: "paragraph",
        text: "For dogs who are especially anxious or senior dogs who need a slower pace, a patient, low-cage-time approach makes a real difference — it's worth asking specifically how a groomer handles nervous dogs before booking.",
      },
    ],
  },
  {
    slug: "why-cats-need-professional-grooming-too",
    title: "Why Cats Need Professional Grooming Too",
    description:
      "Cats groom themselves, but self-grooming has real limits — here's when a professional cat groom actually helps, from mats to hairballs to overdue nail trims.",
    date: "2026-11-05",
    category: "Pet Care",
    excerpt:
      "Self-grooming has real limits — here's when your cat could use some professional help, and why it matters more than most pet parents realize.",
    relatedPath: PATHS.cat,
    relatedLabel: "See our Cat Grooming services",
    content: [
      {
        type: "paragraph",
        text: "It's a common assumption that cats don't need grooming help since they groom themselves — and for plenty of short-haired, healthy adult cats, that's mostly true. But self-grooming has real limits, and knowing when a cat could use some extra help keeps their coat and skin genuinely healthy, not just tidy.",
      },
      { type: "heading", text: "What self-grooming doesn't cover" },
      {
        type: "paragraph",
        text: "A cat's tongue is great at maintaining a healthy coat day to day, but it can't do everything. Loose fur a cat swallows while grooming has to go somewhere — more hairballs are often a sign there's more loose coat than self-grooming can keep up with. Cats also can't reach every spot on their own body, so mats tend to form in the same few places: behind the legs, under the arms, and around the belly. And grooming doesn't include nail trims, which still need to happen on their own schedule.",
      },
      { type: "heading", text: "Signs your cat could use a groom" },
      {
        type: "list",
        items: [
          "Visible mats or tangles, especially behind the legs, under the arms, or on the belly",
          "More hairballs than usual, or excessive loose fur around the house",
          "Nails long enough to catch on fabric or furniture",
          "A senior or overweight cat who seems to be grooming less than they used to",
          "A coat that looks oily, dull, or has a noticeable odor",
        ],
      },
      {
        type: "paragraph",
        text: "Mats that are tight against the skin can be genuinely painful and sometimes mask irritation or sores underneath — if a mat looks severe or your cat reacts painfully when you touch it, it's worth having it checked by a veterinarian rather than working it out at home.",
      },
      {
        type: "paragraph",
        text: "Even short-haired cats benefit from an occasional professional groom, and long-haired breeds typically need it more regularly to stay comfortable. A groomer experienced with cats can also make the whole experience far less stressful than most pet parents expect.",
      },
    ],
  },
  {
    slug: "when-to-schedule-your-puppys-first-grooming-appointment",
    title: "When Should You Schedule Your Puppy's First Grooming Appointment?",
    description:
      "When to book your puppy's first grooming visit, why early positive exposure matters, and what a first appointment typically looks like.",
    date: "2026-11-09",
    category: "Pet Care",
    excerpt:
      "Starting early and keeping the first visit low-key sets the tone for every grooming appointment that follows.",
    relatedPath: PATHS.puppy,
    relatedLabel: "See our Puppy Grooming page",
    content: [
      {
        type: "paragraph",
        text: "One of the most common questions new puppy owners ask is when to start grooming — too early and it feels unnecessary, too late and a puppy can already have developed matting or a fear of the process. Getting the timing right makes grooming a normal, low-stress part of their routine instead of something to dread.",
      },
      { type: "heading", text: "Why early exposure matters" },
      {
        type: "paragraph",
        text: "Puppies go through a key socialization window roughly between 8 and 16 weeks of age, when new experiences are much more likely to be accepted calmly rather than feared. A positive first grooming visit during this window — gentle handling, the sound of clippers or a dryer, being on a grooming table — helps a puppy grow into an adult dog who's relaxed about grooming rather than anxious about it.",
      },
      { type: "heading", text: "What a first visit typically looks like" },
      {
        type: "list",
        items: [
          "Shorter and lighter than an adult groom — often just a bath, a light trim around the face, feet, and sanitary areas, and getting comfortable with being handled",
          "A slower pace with more breaks, prioritizing a calm experience over a perfectly polished result",
          "Many groomers ask about vaccination status before a puppy's first visit, since they'll be around other animals and shared equipment",
          "Breeds with fast-growing or curly coats (poodles, doodles, and similar) may need their first trim earlier than breeds with a slower-growing coat",
        ],
      },
      {
        type: "paragraph",
        text: "If your puppy already seems nervous by the time you're ready to book, the same patient, go-slow approach used for anxious dogs works well for puppies too — there's no reason a first grooming experience has to be stressful for either of you.",
      },
    ],
  },
  {
    slug: "is-a-pet-grooming-membership-worth-it",
    title: "Is a Pet Grooming Membership Worth It?",
    description:
      "How to tell if a pet grooming membership or loyalty plan actually pays off, and what a good one should include.",
    date: "2026-11-12",
    category: "Pet Care",
    excerpt:
      "Grooming is a recurring cost, not a one-time one — which makes it worth asking whether a membership plan actually saves you money.",
    relatedPath: PATHS.membership,
    relatedLabel: "Learn about our VIP Membership",
    content: [
      {
        type: "paragraph",
        text: "Most pets need professional grooming on a repeating schedule — every 4 to 8 weeks depending on coat type — which means it's a recurring cost, not a one-time one. That's exactly what makes it worth asking whether a membership or loyalty plan actually saves you money over a year of visits, rather than just assuming it does.",
      },
      { type: "heading", text: "What a good grooming membership should include" },
      {
        type: "list",
        items: [
          "A straightforward discount on every visit, not just your first one",
          "No blackout dates or complicated restrictions on when the discount applies",
          "Some kind of scheduling benefit, like priority booking, since grooming slots fill up",
          "A fee structure where the math actually works out for how often your pet needs grooming",
        ],
      },
      { type: "heading", text: "Running the numbers before you sign up" },
      {
        type: "paragraph",
        text: "The simplest way to check if a membership is worth it: take your pet's typical per-visit cost, multiply the plan's discount percentage against it, then multiply that savings by how many times a year your pet actually gets groomed. If that total savings is close to or more than the membership fee itself, it's a good deal — if your pet only gets groomed once or twice a year, the math usually doesn't favor a membership.",
      },
      {
        type: "paragraph",
        text: "Our own PPG VIP Membership is a straightforward example of this: $99 a year for 18% off every grooming visit plus priority scheduling, no blackout dates. For a pet groomed every 6–8 weeks, that discount adds up quickly — it's worth asking your groomer directly whether a plan like this makes sense for your specific pet and schedule.",
      },
    ],
  },
  {
    slug: "winter-coat-and-paw-care-for-your-dog",
    title: "Winter Coat and Paw Care for Your Dog in the High Desert",
    description:
      "How cold, dry High Desert winters affect a dog's coat and paws differently than summer heat, and what grooming adjustments help.",
    date: "2026-11-16",
    category: "Grooming Tips",
    excerpt:
      "High Desert winters bring cold, dry air that affects a dog's coat and paws in different ways than summer heat does — and the grooming approach should shift with it.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "High Desert days can still feel mild in winter, but nights and mornings drop cold, and the air stays dry year-round. That combination affects a dog's coat and paws differently than summer heat does, and it's worth adjusting grooming habits for the season rather than sticking with a summer routine straight through winter.",
      },
      { type: "heading", text: "Don't over-shave in cold months" },
      {
        type: "paragraph",
        text: "A dog's coat is natural insulation, and shaving it down too short right before cold weather removes that protection when they need it most. For breeds that are typically trimmed short, keeping a slightly longer length through the winter months — rather than the shortest possible cut — helps them stay comfortably warm without sacrificing a tidy look.",
      },
      { type: "heading", text: "Paw care in cold, dry weather" },
      {
        type: "list",
        items: [
          "Trim the fur between paw pads so it doesn't collect ice, mud, or de-icing chemicals on walks",
          "Check pads regularly for cracking or dryness — cold pavement and low humidity are hard on paw skin",
          "Wipe paws down after walks on treated sidewalks or roads to remove salt or ice-melt residue",
          "Keep nails trimmed — longer nails can make it harder for a dog to get solid footing on cold, slick surfaces",
        ],
      },
      {
        type: "paragraph",
        text: "If a paw pad looks cracked, raw, or your dog is limping or favoring a paw, that goes beyond routine grooming — have a veterinarian take a look before it gets worse. For everything else, a seasonal check-in with your groomer about coat length and paw care is an easy way to keep your dog comfortable all winter.",
      },
    ],
  },
  {
    slug: "grooming-considerations-for-senior-dogs",
    title: "Grooming Considerations for Senior Dogs",
    description:
      "How grooming needs shift as a dog ages, from skin and joint changes to session length, and what to ask your groomer for an older dog.",
    date: "2026-11-19",
    category: "Pet Care",
    excerpt:
      "A senior dog's grooming needs aren't about fear the way a nervous dog's can be — they're about physical comfort, and that calls for a different approach.",
    relatedPath: PATHS.anxious,
    relatedLabel: "See our Anxious & Senior Dog Grooming page",
    content: [
      {
        type: "paragraph",
        text: "A senior dog's grooming needs aren't about fear the way a nervous dog's can be — they're about physical comfort. As dogs age, their skin, joints, and stamina all change, and a grooming routine that worked fine for years can need some real adjustments to stay comfortable.",
      },
      { type: "heading", text: "What changes as dogs age" },
      {
        type: "list",
        items: [
          "Skin tends to get thinner and drier, making it more sensitive to handling and water temperature",
          "Joint stiffness or arthritis can make standing for a long groom, or holding certain positions, uncomfortable",
          "Coats can mat more easily if an older dog is less active and self-maintaining than they used to be",
          "Nails may grow thicker or more brittle, and quicker to overgrow if a senior dog is walking less",
        ],
      },
      { type: "heading", text: "Grooming adjustments that help" },
      {
        type: "paragraph",
        text: "Shorter sessions with more breaks, warm water, and extra support getting on and off the grooming table all make a real difference for an older dog. More frequent brushing between appointments also helps prevent the kind of matting that would otherwise require a longer, more involved dematting session later. A patient, low-cage-time approach — the same one that helps anxious dogs — tends to suit senior dogs well too.",
      },
      {
        type: "paragraph",
        text: "If you notice new lumps, bumps, unusual sensitivity, or signs of pain during grooming, it's worth having your veterinarian take a look rather than waiting until the next appointment. Otherwise, letting your groomer know your dog is a senior — and what specifically has gotten harder for them — helps them adjust their pace and approach from the start.",
      },
    ],
  },
  {
    slug: "flea-and-tick-prevention-what-grooming-can-and-cant-do",
    title: "Flea and Tick Prevention: What Grooming Can (and Can't) Do",
    seoTitle: "Do Groomers Remove Ticks and Fleas? What a Groom Can Do",
    description:
      "Do groomers remove ticks and get rid of fleas? Yes, during the bath and brush-out. Here's what a groom can handle, what it can't, and when to call your vet.",
    date: "2026-11-23",
    category: "Pet Care",
    excerpt:
      "Grooming is genuinely useful against fleas and ticks, but it's easy to overestimate what it can do on its own.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "A professional groom is genuinely useful against fleas and ticks — but it's easy to overestimate what it can do on its own. Knowing the difference between what grooming handles well and what it can't replace helps keep your pet actually protected, not just freshly bathed.",
      },
      { type: "heading", text: "Do groomers remove ticks?" },
      {
        type: "paragraph",
        text: "Yes. Tick removal is part of our regular service list for both dogs and cats at Pampered Puppies. A groom is one of the best chances to find ticks, because the groomer works through the whole coat by hand during the bath and brush-out, including the spots that are hard to check at home: inside and behind the ears, between the toes, under the collar, in the armpits and around the tail. The safe way to take a tick off is to grip it close to the skin with a tick tool or fine tweezers and pull it out with steady pressure, so the head doesn't stay behind. If the bite area looks red or swollen afterward, or part of the tick may still be in the skin, have your veterinarian take a look.",
      },
      { type: "heading", text: "Can a groomer get rid of fleas?" },
      {
        type: "paragraph",
        text: "A groomer can get rid of the fleas that are on your pet that day. A bath with flea treatment followed by a thorough comb-out removes live fleas and flea dirt from the coat. Flea treatment and removal are on our service list for dogs, and flea removal for cats. What a groom can't do is clear fleas from your home and yard or stop new ones from jumping back on afterward. That takes a vet-recommended preventive used on every pet in the house. If you know your pet has fleas, mention it when you book so we can plan for it.",
      },
      { type: "heading", text: "What grooming can do" },
      {
        type: "list",
        items: [
          "Catch fleas, ticks, or flea dirt during the groom that you might not have noticed at home",
          "Remove fleas and ticks already present through bathing and flea/tick treatment",
          "Spot early skin irritation, hot spots, or scabbing caused by bites",
          "Find ticks hiding in dense, long, or matted fur that's hard to check at home",
        ],
      },
      { type: "heading", text: "What grooming can't do" },
      {
        type: "paragraph",
        text: "A single grooming appointment removes what's already there — it doesn't create ongoing protection between visits. New fleas and ticks can still latch on the day after a groom. Year-round prevention really comes down to a vet-prescribed product (oral, topical, or a collar), not grooming frequency. Grooming is a good way to catch a problem early and deal with what's already present, but it works alongside prevention, not instead of it.",
      },
      {
        type: "paragraph",
        text: "If you find a tick still attached, notice signs of flea allergy dermatitis (excessive scratching, hair loss, scabbing), or your pet seems unusually itchy or lethargic, that's a question for your veterinarian rather than something grooming alone can resolve. Flea treatment and tick removal are part of our regular service list for both dogs and cats, so it's worth mentioning any concerns when you book.",
      },
    ],
  },
  {
    slug: "why-teeth-brushing-belongs-in-your-dogs-grooming-routine",
    title: "Why Teeth Brushing Belongs in Your Dog's Grooming Routine",
    seoTitle: "Do Groomers Brush Dogs' Teeth? What to Expect",
    description:
      "Do groomers brush dogs' teeth? Many do, and it's on our dog grooming list in Victorville. What a groomer's brushing helps with and what needs a vet.",
    date: "2026-11-26",
    category: "Grooming Tips",
    excerpt:
      "Most grooming routines focus on coat and nails, but dental care deserves a place in the rotation too.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Most grooming routines focus on coat, nails, and ears — dental care is easy to overlook in the mix. But a dog's teeth and gums benefit from regular attention just as much as their coat does, and it's worth building into the same routine rather than treating it as a separate concern.",
      },
      { type: "heading", text: "Do groomers brush dogs' teeth?" },
      {
        type: "paragraph",
        text: "Many do, and at Pampered Puppies teeth brushing is part of our regular dog grooming service list, so you can ask for it at any appointment. A brushing at the groomer's clears surface plaque and freshens breath, but it doesn't remove hardened tartar or clean below the gumline. That takes a dental cleaning at your vet. For the best results, pair it with brushing at home a few times a week.",
      },
      { type: "heading", text: "Why it matters beyond fresh breath" },
      {
        type: "paragraph",
        text: "Plaque and tartar buildup isn't just cosmetic — left unaddressed, it can lead to gum disease, which affects more than just the mouth over time. Bad breath is often the first sign pet parents notice, but by the time it's noticeable, some buildup has usually already set in.",
      },
      { type: "heading", text: "What helps between grooming visits" },
      {
        type: "list",
        items: [
          "Brushing a few times a week with a dog-safe toothpaste — never human toothpaste, which can contain ingredients that are unsafe for dogs",
          "Dental chews or toys designed to help scrape plaque off naturally during normal chewing",
          "Routine veterinary checkups, which typically include a look at your dog's teeth and gums",
          "Watching for bad breath, bleeding gums, loose teeth, or your dog seeming reluctant to chew",
        ],
      },
      {
        type: "paragraph",
        text: "If you notice loose teeth, bleeding or swollen gums, or your dog showing pain while eating, that goes beyond what grooming can address — have a veterinarian take a look. Teeth brushing is part of our regular dog grooming service list, so it's an easy thing to add to a routine appointment if you're not keeping up with it at home.",
      },
    ],
  },
  {
    slug: "understanding-double-coats-why-deshedding-matters",
    title: "Understanding Double Coats: Why Deshedding Matters for Huskies, Shepherds, and Similar Breeds",
    seoTitle: "Double Coat Dogs: Why Deshedding Beats Shaving",
    description:
      "What is a double coat? Guard hairs over a soft undercoat. Which breeds have one, why shaving can backfire and why deshedding works better in Victorville.",
    date: "2026-11-30",
    category: "Grooming Tips",
    excerpt:
      "Double-coated breeds have two distinct layers of fur working together, and that difference changes how they should actually be groomed.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Breeds like Huskies, German Shepherds, Corgis, and Golden Retrievers all share something that changes how they should be groomed: a double coat. Unlike a single-coated breed, a double coat has two distinct layers working together, and treating it like a regular coat can do more harm than good.",
      },
      { type: "heading", text: "What makes a double coat different" },
      {
        type: "paragraph",
        text: "The topcoat is made of longer guard hairs that repel dirt and moisture and shield skin from sun. Underneath it, the undercoat is dense and soft, trapping air close to the skin for insulation. That trapped air actually helps regulate temperature in both directions — it's not just a winter feature. Shaving a double coat down for summer is a common instinct, but it removes the very layer that helps keep a dog cool and protects their skin from sunburn.",
      },
      { type: "heading", text: "Why deshedding beats shaving" },
      {
        type: "list",
        items: [
          "Deshedding tools remove loose, dead undercoat without cutting or damaging the topcoat",
          "Shaving a double coat can lead to uneven, patchy regrowth and removes natural sun protection",
          "Regular brushing between grooms helps prevent matting where the two coat layers meet",
          "Shedding season (typically spring and fall) calls for more frequent deshedding sessions than the rest of the year",
        ],
      },
      { type: "heading", text: "Which breeds have a double coat?" },
      {
        type: "paragraph",
        text: "If your dog sheds tufts of soft, fluffy fur that is lighter than the outer coat, that's undercoat, and your dog is double-coated. Common double-coated breeds include Siberian Huskies, Alaskan Malamutes, German Shepherds, Golden Retrievers, Labrador Retrievers, Corgis, Australian Shepherds, Border Collies, Pomeranians, Shiba Inus, Chow Chows and Bernese Mountain Dogs. Many mixes of these breeds inherit the double coat too.",
      },
      { type: "heading", text: "Deshedding at Pampered Puppies" },
      {
        type: "paragraph",
        text: "Deshedding is on our dog services list, both at the Victorville studio on Bear Valley Road and on Pampered Puppies At Your Door mobile visits around the High Desert. Final pricing depends on breed, coat condition and temperament, and we confirm it at the consultation. Call 760-881-3171 to book.",
      },
      {
        type: "paragraph",
        text: "If you have a double-coated breed, it's worth asking your groomer specifically for deshedding rather than a shave-down — especially heading into summer, when the instinct to shave is strongest but the coat is doing the most work to keep your dog comfortable.",
      },
    ],
  },
  {
    slug: "at-home-ear-care-between-grooming-appointments",
    title: "At-Home Ear Care Between Grooming Appointments",
    description:
      "Why ears are easy to overlook between grooms, what floppy vs. upright ear shapes mean for upkeep, and what to check at home.",
    date: "2026-12-03",
    category: "Pet Care",
    excerpt:
      "Ears are easy to overlook between grooming visits, but a quick weekly check can catch a problem long before it becomes a bigger one.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Coat and nails tend to get most of the attention between grooming visits, but ears are just as worth keeping an eye on. How much upkeep they need really depends on the shape of a dog's ears, and a quick weekly check at home can catch a problem long before it becomes a bigger one.",
      },
      { type: "heading", text: "Why ear shape matters between visits" },
      {
        type: "paragraph",
        text: "Floppy-eared breeds — think Cocker Spaniels, Basset Hounds, or retrievers — trap warmth and moisture against the ear canal, which creates an easy environment for yeast or bacteria to grow. Upright-eared breeds generally get better airflow, but that doesn't mean they're maintenance-free; buildup and debris can still go unnoticed for weeks without a regular check either way.",
      },
      { type: "heading", text: "What you can do at home" },
      {
        type: "list",
        items: [
          "Check ears weekly for odor, redness, or discharge — catching it early makes a real difference",
          "Use a vet-approved ear cleaner only, and never insert a cotton swab deep into the ear canal",
          "Dry ears thoroughly after swimming or baths, especially for floppy-eared breeds",
          "Leave ear hair plucking to a groomer or vet rather than attempting it yourself if you're unsure",
        ],
      },
      {
        type: "paragraph",
        text: "If you notice a strong odor, dark discharge, redness, or your dog shaking their head and scratching at their ears frequently, that's usually a sign of an infection beyond what grooming alone can resolve — have a veterinarian take a look. Ear cleaning and ear hair removal are both part of our regular dog grooming service list, so it's an easy thing to have checked at your next appointment.",
      },
    ],
  },
  {
    slug: "why-nail-trims-matter-and-what-helps",
    title: "Why Nail Trims Are a Bigger Deal Than They Look",
    description:
      "Why overgrown nails cause more problems than most pet parents realize, why dogs often dread the clippers, and what makes nail trims easier.",
    date: "2026-12-07",
    category: "Grooming Tips",
    excerpt:
      "Nail trims tend to get put off longer than other grooming tasks, but overgrown nails cause more problems than most pet parents realize.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Nail trims tend to get put off longer than other grooming tasks — there's no visible coat change to notice, so it's easy to lose track of how overdue they are. But overgrown nails cause more problems than most pet parents realize, and getting ahead of them makes the whole process easier on everyone.",
      },
      { type: "heading", text: "Why overgrown nails are a bigger deal than they seem" },
      {
        type: "paragraph",
        text: "Long nails change how a dog's foot bears weight, which can affect posture and gait over time, not just the paw itself. They're also more likely to catch, snag, or tear, which is genuinely painful. In more serious cases, a nail can curl around and grow into the pad — that's a situation for a veterinarian, not something to address with grooming alone.",
      },
      { type: "heading", text: "Why dogs dread it — and what helps" },
      {
        type: "list",
        items: [
          "The quick (a blood vessel inside the nail) makes an overly aggressive trim risky, which is part of why dogs sense tension and get nervous about it",
          "Smaller, more frequent trims mean less is cut each time — letting nails grow long and then needing one big cut tends to be more stressful",
          "Filing can be a gentler alternative to clipping for a dog who's especially sensitive about their paws",
          "The same calm, go-slow handling that helps an anxious dog through a full groom helps just as much for nail trims specifically",
        ],
      },
      {
        type: "paragraph",
        text: "If a nail is bleeding and won't stop, has curled into the pad, or your dog is limping afterward, that's a question for your veterinarian rather than something to manage at home. Nail trim and filing are part of our regular dog grooming service list, and keeping them on a regular schedule is the easiest way to avoid a harder trim later.",
      },
    ],
  },
  {
    slug: "why-matting-happens-and-why-it-matters",
    title: "Why Matting Happens — and Why It's More Than a Cosmetic Problem",
    description:
      "How mats actually form against a pet's skin, why they're more than a tangled-hair issue, and what to watch for before it becomes a bigger problem.",
    date: "2026-12-10",
    category: "Pet Care",
    excerpt:
      "Mats often get dismissed as tangled hair, but once you understand how they form against the skin, it's clear why they're a bigger deal than that.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Mats often get written off as a cosmetic issue — just tangled hair that needs a trim. But once you understand how a mat actually forms against the skin, it's clear why it's a bigger deal than that, and why catching it early matters.",
      },
      { type: "heading", text: "How mats actually form" },
      {
        type: "paragraph",
        text: "A mat starts with loose undercoat that isn't brushed out, which tangles together with the topcoat instead of shedding away cleanly. High-friction spots mat first — behind the ears, under the legs and arms, around the collar, and at the base of the tail. Moisture speeds the whole process up, which is why mats tend to show up fastest after a bath or a swim that wasn't followed by a thorough brush-out and dry.",
      },
      { type: "heading", text: "Why matting is more than cosmetic" },
      {
        type: "list",
        items: [
          "A tight mat pulls directly on the skin underneath, which is genuinely painful, not just uncomfortable",
          "Mats trap moisture and bacteria against the skin, which can lead to hot spots or skin infections",
          "They can hide what's underneath — irritation, wounds, or parasites — until the mat is removed",
          "A pet in pain from matting may scratch or bite at the area, which can make the skin underneath worse",
        ],
      },
      {
        type: "paragraph",
        text: "If a mat is pulled tight against the skin, looks red or swollen underneath, or your pet reacts painfully when you touch the area, it's worth having a veterinarian check it — severe matting sometimes needs medical attention before or after it's removed. Dematting is part of our regular dog grooming service list, and regular brushing between appointments is the best way to keep mats from forming in the first place.",
      },
    ],
  },
  {
    slug: "holiday-grooming-touches-safe-festive-flair",
    title: "Holiday Grooming Touches: Safe Ways to Add Festive Flair",
    description:
      "How to add temporary color, bandanas, or other festive touches to a holiday grooming appointment safely, and what to skip.",
    date: "2026-12-14",
    category: "Grooming Tips",
    excerpt:
      "The holidays are a popular time to add a little extra flair to a grooming appointment — done the right way, it doesn't have to come at your pet's expense.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "The holidays are a popular time to add a little extra flair to a grooming appointment — a festive accent color, a bandana for photos, something a bit more fun than the usual trim. Done the right way, it doesn't have to come at your pet's expense.",
      },
      { type: "heading", text: "What's genuinely safe to add" },
      {
        type: "list",
        items: [
          "Temporary or semi-permanent color formulated specifically for pets, never human hair dye",
          "A small accent — chest, tail, or ear tips — rather than color applied all over",
          "A bandana or bow for photos, removed before your pet is left alone or unsupervised",
          "The same options are available for cats as well as dogs, not just dogs",
        ],
      },
      { type: "heading", text: "What to skip or check first" },
      {
        type: "paragraph",
        text: "Anything applied near the eyes, nose, or mouth is worth skipping altogether. Any accessory — a bandana, a bow, a bell — should come off before your pet is left alone, since it's a choking or ingestion risk unsupervised. And it's worth checking your pet's temperament honestly: a pet who's already stressed by grooming doesn't need an extra step added to an already long appointment, however festive it is.",
      },
      {
        type: "paragraph",
        text: "If you're interested in adding something festive to your pet's next visit, just ask your groomer what's available — it's a nice extra, not something every appointment needs.",
      },
    ],
  },
  {
    slug: "anal-gland-expression-what-it-is-and-why-it-matters",
    title: "Anal Gland Expression: What It Is and Why It's Part of a Groom",
    description:
      "What anal glands do, why some dogs need help emptying them, and the signs that a dog is overdue for expression.",
    date: "2026-12-17",
    category: "Pet Care",
    excerpt:
      "It's not the most popular topic at a grooming appointment, but skipping it causes real discomfort when a dog's glands don't empty on their own.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Anal gland expression isn't the most popular topic to bring up at a grooming appointment, but skipping it causes real discomfort for a dog whose glands don't empty on their own. A quick look at what these glands actually do makes it easier to understand why it's part of a routine groom in the first place.",
      },
      { type: "heading", text: "What anal glands do" },
      {
        type: "paragraph",
        text: "Dogs have two small glands near the rear that normally release a small amount of fluid on their own during a bowel movement. For most dogs that's the end of it — but some dogs, often smaller breeds or those with a certain body type, don't empty these glands fully on their own, and the fluid builds up over time instead.",
      },
      { type: "heading", text: "Signs a dog is overdue" },
      {
        type: "list",
        items: [
          "Scooting along the floor on their rear",
          "Excessive licking or biting at the area under the tail",
          "A strong, distinct odor that wasn't there before",
          "Visible swelling or your dog seeming uncomfortable sitting down",
        ],
      },
      {
        type: "paragraph",
        text: "If the area looks red, swollen, or draining, or the glands seem impacted repeatedly despite regular expression, that goes beyond routine grooming — have a veterinarian take a look, since a true impaction sometimes needs medical treatment. Anal gland expression is part of our regular dog grooming service list, so it's an easy thing to have checked and handled at a routine appointment rather than something to manage on your own.",
      },
    ],
  },
  {
    slug: "cbd-for-pets-at-the-groomer-what-to-know-first",
    title: "CBD for Pets at the Groomer: What to Know First",
    description:
      "What CBD treats for pets are typically used for, what to check before trying one, and why it works best alongside — not instead of — patient handling.",
    date: "2026-12-21",
    category: "Pet Care",
    excerpt:
      "CBD treats have become a popular add-on at grooming visits, but it's worth understanding what they actually are before trying one.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "CBD treats have become a popular add-on at grooming visits, often marketed as a way to help a pet stay calmer during the appointment. Before trying one, it's worth understanding what it actually is — and isn't.",
      },
      { type: "heading", text: "What CBD treats are typically used for" },
      {
        type: "paragraph",
        text: "CBD (cannabidiol) products marketed for pets are usually offered as a calming aid, and sometimes for mild stiffness or everyday discomfort. It's not a sedative, and it won't guarantee a calm groom on its own — it tends to work best alongside the same patient, go-slow handling that helps any anxious pet through an appointment, not as a replacement for it.",
      },
      { type: "heading", text: "What to check before trying it" },
      {
        type: "list",
        items: [
          "Use a product made specifically for pets — never a human CBD product, since formulations and concentrations differ and some human products contain ingredients that are unsafe for pets",
          "If your pet takes any other medication or has an existing health condition, ask your veterinarian first, since interactions and appropriate dosing are a medical question",
          "Ask exactly what's in the product being offered rather than assuming all pet CBD treats are the same",
          "Think of it as an add-on, not a fix for the underlying reason a pet is anxious in the first place",
        ],
      },
      {
        type: "paragraph",
        text: "CBD treats and treatments are part of our regular add-on list for both dogs and cats, so it's worth asking your groomer about it if you're curious — just check with your vet first if your pet is on medication or has a health condition that makes it a question worth asking.",
      },
    ],
  },
  {
    slug: "what-conditioning-treatments-do-for-skin-and-coat",
    title: "What Conditioning Treatments Actually Do for Skin and Coat",
    description:
      "Why a conditioning treatment is about more than a shiny coat, who benefits most, and when ongoing dry or flaky skin is worth a vet visit.",
    date: "2026-12-24",
    category: "Grooming Tips",
    excerpt:
      "A shiny coat is the most visible result of a conditioning treatment, but what it's actually doing works at the skin level, not just the surface of the fur.",
    relatedPath: PATHS.cat,
    relatedLabel: "See our Cat Grooming services",
    content: [
      {
        type: "paragraph",
        text: "A shiny coat is the most visible result of a conditioning treatment, but what it's actually doing works at the skin level, not just the surface of the fur. Understanding what's happening underneath makes it easier to tell whether your pet could actually benefit from it.",
      },
      { type: "heading", text: "What's actually happening during conditioning" },
      {
        type: "paragraph",
        text: "A conditioning treatment puts moisture back into skin and coat that bathing, dry air, or sun exposure has stripped away. It also smooths the hair cuticle, which reduces frizz and static and makes the coat easier to brush through without tugging or pulling. For the skin underneath, that added moisture helps the skin barrier stay healthier between baths instead of drying out.",
      },
      { type: "heading", text: "Who benefits most" },
      {
        type: "list",
        items: [
          "Pets with naturally dry or flaky skin",
          "Any pet bathed frequently — even a gentle shampoo strips some natural oils over repeated washes",
          "Long-haired or double-coated pets prone to tangles and static",
          "Pets in dry climates, or during winter months when indoor heating dries out skin further",
        ],
      },
      {
        type: "paragraph",
        text: "If dry or flaky skin keeps coming back despite regular conditioning, or you notice redness, sores, or excessive scratching, that's worth having a veterinarian check for an underlying skin condition rather than something a grooming product alone can fix. Conditioning treatments are on our regular service list for both dogs and cats, so it's worth asking about at your next visit.",
      },
    ],
  },
  {
    slug: "new-year-grooming-schedule-that-actually-sticks",
    title: "Starting the New Year With a Grooming Schedule That Actually Sticks",
    description:
      "Why grooming schedules tend to slip over time, and a few practical ways to build one that actually holds up through the year.",
    date: "2026-12-28",
    category: "Pet Care",
    excerpt:
      "The New Year is a common time to reset routines — including how often a pet actually gets groomed versus how often you meant to book them.",
    relatedPath: PATHS.membership,
    relatedLabel: "Learn about our VIP Membership",
    content: [
      {
        type: "paragraph",
        text: "The New Year is a common time to reset routines, and a pet's grooming schedule is an easy one to lose track of. Unlike a vet visit tied to a specific date, grooming is the kind of thing that's easy to push back a few weeks at a time — until the coat, nails, or matting all catch up at once.",
      },
      { type: "heading", text: "Why grooming schedules tend to slip" },
      {
        type: "paragraph",
        text: "There's rarely one clear trigger that says it's time for a groom — it's more of a slow drift, where \"next week\" turns into a month, then two. The result is usually a longer, more involved appointment than if the schedule had been kept, since more coat, more matting, and longer nails all take more time to handle.",
      },
      { type: "heading", text: "What makes a schedule actually stick" },
      {
        type: "list",
        items: [
          "Book the next appointment before leaving the current one, instead of \"I'll call when it's time\"",
          "Set a reminder around the interval that actually fits your pet's coat — generally every 4–6 weeks for fast-growing or curly coats, 6–8 weeks for others",
          "Stick with the same groomer and routine where you can — less has to be \"caught up\" each visit when the gap stays consistent",
          "A standing appointment or membership removes the step of having to remember at all",
        ],
      },
      {
        type: "paragraph",
        text: "Our own VIP Membership is one way some pet parents remove that friction — priority scheduling and a consistent discount make it easier to just show up on the interval rather than re-deciding every time. But the real point is picking whatever system actually works for your household, and sticking with it through the year rather than just for January.",
      },
    ],
  },
  {
    slug: "curly-and-wavy-coats-why-they-need-a-different-approach",
    title: "Curly and Wavy Coats: Why They Need a Different Approach Than Straight Fur",
    description:
      "Why curly and wavy coats like poodles and doodles mat more easily than straight fur, and what actually helps keep them manageable between grooms.",
    date: "2026-12-31",
    category: "Grooming Tips",
    excerpt:
      "Curly and wavy coats work differently than straight fur, and treating them the same way usually means more mats, not less shedding.",
    relatedPath: PATHS.dog,
    relatedLabel: "See our Dog Grooming services",
    content: [
      {
        type: "paragraph",
        text: "Curly and wavy coats — poodles, doodles, bichons, and similar breeds — work differently than straight fur, and treating them the same way usually leads to more mats, not less shedding. Understanding why makes it a lot easier to keep a curly coat comfortable between grooms.",
      },
      { type: "heading", text: "Why curly coats mat more easily" },
      {
        type: "paragraph",
        text: "A curly or wavy coat tends to keep growing rather than shedding out on a cycle the way straight fur does. Loose hair that would normally fall away instead gets caught in the curl itself, tangling with new growth if it isn't brushed through regularly. The result is that a curly coat with the same amount of loose hair as a straight one mats far faster, simply because that hair has nowhere to go.",
      },
      { type: "heading", text: "What actually helps" },
      {
        type: "list",
        items: [
          "Brush all the way down to the skin, not just over the surface — mats start underneath, where it's easy to miss them",
          "A slicker brush or comb made for curly or wavy coats works much better than a basic bristle brush",
          "Regular trims, typically every 4–6 weeks, keep the coat at a length that's easier to manage between grooms",
          "A bath alone doesn't prevent matting, and can actually make it worse if the coat isn't brushed out thoroughly before and after",
        ],
      },
      {
        type: "paragraph",
        text: "If mats have already set in close to the skin, professional dematting is usually safer and more comfortable than trying to work them out at home — a mat pulled tight against the skin can be genuinely painful, so that's a question for your groomer or vet rather than something to handle yourself. It's worth asking your groomer about the right trim and brushing schedule for your dog's specific coat.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
