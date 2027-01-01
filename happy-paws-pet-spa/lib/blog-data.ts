// Blog posts as data. Each post answers one question a Lakeland pet owner
// actually searches, opens with the short answer, and links back to the
// service page it supports (which in turn lists the post). Prices and
// policies quoted here are the ones in lib/site-data.ts; general grooming
// advice stays general, and anything medical points to the vet.
//
// To add a post: append an entry. The blog index, the sitemap, the related
// links on service pages and /llms.txt pick it up on the next build.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** 60 characters or fewer, shown as the page <title>. */
  seoTitle: string;
  /** 160 characters or fewer. */
  description: string;
  publishedAt: string;
  updatedAt?: string;
  photo: string;
  /** The question the post answers, and the answer in two or three sentences. */
  question: string;
  shortAnswer: string;
  relatedServiceSlugs: string[];
  blocks: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "dog-grooming-cost-lakeland-fl",
    title: "How Much Does Dog Grooming Cost in Lakeland, FL?",
    seoTitle: "Dog Grooming Cost in Lakeland, FL: Prices by Size & Breed",
    description:
      "How much does dog grooming cost? At our Lakeland salon: baths from $35, full grooms from $80 (Shih Tzu, Yorkie), Labs from $100, doodles from $130.",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-28",
    photo: "shih-tzu-daisy-bandana",
    question: "How much does dog grooming cost in Lakeland, FL?",
    shortAnswer:
      "At Happy Paws Pet Spa in south Lakeland, a bath for a short-haired dog starts at $35 and a full groom with a haircut starts at $80 for small dogs, $80–90 for medium dogs, $100 for large dogs and $130 for doodles and poodles. Size, coat and behavior set the final price, which we quote when we see your dog.",
    relatedServiceSlugs: ["dog-grooming", "doodle-poodle-grooming"],
    blocks: [
      { type: "p", text: "Grooming prices look confusing until you see what they're built from: how big the dog is, how much coat there is, and how much of it needs cutting. Here is how our own price list works, so you can estimate before you call." },
      { type: "h2", text: "Three levels of service" },
      { type: "list", items: [
        "Bath only, for short-haired breeds: $35 small, $45 medium, $55–60 large, $80–90 and up for extra large, $90 and up for giant breeds.",
        "Face, feet and tail, for medium and long-haired breeds: a bath and brush plus a trim of the face, feet and tail. $75 and up small, $90 and up medium, $110 and up large, $130 and up extra large to giant.",
        "Full grooming: the bath and brush-out plus a full-body haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim. $80 and up small, $80–90 medium, $100 and up large, $120 and up extra large.",
      ] },
      { type: "h2", text: "Prices for popular breeds" },
      { type: "p", text: "Most of the price comes from size and coat, so here is where common breeds land on our price list. These are starting prices for a dog in good coat." },
      { type: "list", items: [
        "Shih Tzu, Yorkie and Maltese: a full groom from $80, or $75 and up for a bath with a face, feet and tail trim.",
        "Cocker Spaniel and Border Collie: a full groom $80–90, or face, feet and tail from $90.",
        "Golden Retriever: face, feet and tail from $110.",
        "Labrador Retriever: a bath $55–60, or a full groom from $100.",
        "Husky and German Shepherd: a full groom from $120, depending on coat length.",
        "Chihuahua and Jack Russell: a bath $35. Beagle and French Bulldog: a bath $45.",
        "Goldendoodles, labradoodles and other doodles: from $130. Standard poodles from $135.",
      ] },
      { type: "h2", text: "Why doodles and poodles cost more" },
      { type: "p", text: "Curly coats take longer at every step: brushing out, drying and scissoring. Doodles and poodle mixes start at $130 and standard poodles at $135." },
      { type: "h2", text: "What changes the price" },
      { type: "list", items: [
        "Matting. Small mats are usually brushed out at no charge. Heavier matting is charged by the extra time it takes, from about $10.",
        "Coat length on big dogs. A long-coated extra large dog takes longer than a short-coated one.",
        "Behavior. A dog that needs a slower, more careful groom takes more time.",
        "Add-ons: teeth brushing $5, specialty shampoo $5, a NAGAYU CO2 spa bath $5, a de-shedding brushout $10–20 and up.",
      ] },
      { type: "h2", text: "Small jobs" },
      { type: "p", text: "Walk-in nail trims are $20 for small dogs and $25 for large dogs. Added to a bath or a groom, a nail trim is $5." },
      { type: "callout", text: "These prices are a guide. Call (863) 644-4223 or text (863) 393-6530 with your dog's breed and size and we'll tell you where your dog is likely to land, then confirm when we see the coat." },
    ],
  },
  {
    slug: "cat-lion-cut-guide",
    title: "Lion Cuts for Cats: What They Are and When They Help",
    seoTitle: "Lion Cut for Cats: What It Is and When It Helps",
    description:
      "What is a lion cut? The cat's body is clipped short while the head, lower legs and tail tip stay fluffy. When it helps, aftercare and Lakeland prices.",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-25",
    photo: "tuxedo-cat-dragon-cut",
    question: "What is a lion cut for a cat?",
    shortAnswer:
      "A lion cut is a haircut where the cat's body is clipped short while the fur on the head, lower legs and the tip of the tail is left long, like a lion's mane. Owners choose it for matted coats, heavy shedding and long-haired cats that can't keep up with their own grooming. At Happy Paws Pet Spa in Lakeland, cat haircuts start at $110.",
    relatedServiceSlugs: ["cat-grooming"],
    blocks: [
      { type: "p", text: "Cat grooming is the thing our Google reviewers mention most, and the lion cut is the haircut they ask about by name. Here is what it is and how to decide whether your cat needs one." },
      { type: "h2", text: "What a lion cut looks like" },
      { type: "p", text: "The body, from behind the shoulders to the base of the tail, is clipped short. The fur on the head and around the neck stays full like a mane, the lower legs keep fluffy \"boots\", and the end of the tail keeps a tuft. You may also hear it called a lion clip, a lion shave or a lion's mane cut. They all mean the same haircut." },
      { type: "h2", text: "When a lion cut makes sense" },
      { type: "list", items: [
        "The coat is matted. Tight mats pull at the skin and can't always be brushed out comfortably. Clipping under them is kinder than hours of pulling.",
        "A long-haired cat has stopped keeping up with its coat, which is common in older or heavier cats.",
        "Shedding and hairballs are a constant problem and you want a reset.",
      ] },
      { type: "h2", text: "When a bath and brush-out is enough" },
      { type: "p", text: "If the coat is tangle-free and you just want it clean and less shedding, a cat bath ($60 for any breed) or a brush, sanitary trim and nails without a bath ($40) may be all your cat needs. Tell us what the coat is like when you call and we'll say which fits." },
      { type: "h2", text: "What the price depends on" },
      { type: "p", text: "Cat haircuts start at $110 for long or short-haired cats. Two things move the price: how matted the coat is and your cat's temperament. We confirm the price when we see your cat, before we start." },
      { type: "h2", text: "After the cut" },
      { type: "p", text: "The coat grows back. Until it does, a clipped cat has less protection from sun and cold, so keeping a freshly cut cat indoors is the simple answer. If your cat has a skin condition or other health issue, ask your vet before booking a full clip." },
      { type: "callout", text: "Not sure whether your cat needs a lion cut or just a bath? Call (863) 644-4223 or text (863) 393-6530 and describe the coat. We'll tell you honestly." },
    ],
  },
  {
    slug: "how-often-to-groom-a-doodle",
    title: "How Often Should You Groom a Doodle in Florida?",
    seoTitle: "How Often Should You Groom a Doodle in Florida?",
    description:
      "Most doodles do best with a professional groom every 4 to 8 weeks plus brushing at home. Where doodle coats mat first and how to keep the coat long.",
    publishedAt: "2026-12-11",
    photo: "white-doodle-teddy-bear-cut",
    question: "How often should a doodle be groomed?",
    shortAnswer:
      "Most doodles do best with a professional groom every 4 to 8 weeks, with brushing at home in between. The longer you want the coat, the closer to 4 weeks you should book, because a long curly coat mats faster than a short one.",
    relatedServiceSlugs: ["doodle-poodle-grooming"],
    blocks: [
      { type: "p", text: "Goldendoodles, labradoodles, bernedoodles and poodle mixes all share a coat that keeps growing and curls back on itself. It doesn't shed out the way a lab's coat does, so loose hair stays in the coat and tangles." },
      { type: "h2", text: "Where doodle coats mat first" },
      { type: "list", items: [
        "Behind the ears",
        "Under the collar or harness",
        "In the armpits",
        "Anywhere that stays damp after swimming or rain",
      ] },
      { type: "p", text: "Mats form close to the skin, where a quick brush over the top of the coat never reaches. A coat can look fluffy on the outside and be tight underneath." },
      { type: "h2", text: "Brushing between grooms" },
      { type: "p", text: "Brush all the way to the skin, a section at a time, and check the spots above with your fingers. If you can part the coat and see skin everywhere, you're keeping up." },
      { type: "h2", text: "Short for summer, or long?" },
      { type: "p", text: "Plenty of Lakeland owners go shorter for the hot months because a short coat is easier to keep clean and brushed. If you want to keep the coat long, it can be done as long as the coat is brushed out and not matted. Tell us the length you want when you call." },
      { type: "h2", text: "If the coat is already matted" },
      { type: "p", text: "Tight mats pull on the skin. We'll recommend a shorter cut so your dog stays comfortable, and the coat grows back. From there, a regular schedule keeps it from happening again." },
      { type: "callout", text: "Doodles and poodle mixes start at $130 at Happy Paws Pet Spa. Booking your next visit at pick-up is the easiest way to stay on a 4 to 8 week rhythm." },
    ],
  },
  {
    slug: "puppy-first-groom-checklist",
    title: "Your Puppy's First Groom: How to Get Ready",
    seoTitle: "Puppy First Grooming: When to Book & What to Expect",
    description:
      "When should a puppy have its first grooming? Once your vet says vaccines are done. What a first puppy groom includes, first haircut vs bath, and how to prepare.",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-31",
    photo: "shih-tzu-puppy-topknot-bow",
    question: "How do I get my puppy ready for a first groom?",
    shortAnswer:
      "Handle your puppy's paws, ears and face every day, brush for a few minutes with a treat afterwards, and ask your vet when vaccines are complete. Then book a short first visit, a bath, brush, nails and a light tidy, so your puppy learns that grooming is calm and ordinary.",
    relatedServiceSlugs: ["puppy-grooming"],
    blocks: [
      { type: "p", text: "A puppy's first groom isn't about the haircut. It's about the dryer, the table, the clippers' hum and a stranger's hands all turning out to be fine. Get that right and grooming is easy for the rest of your dog's life." },
      { type: "h2", text: "Practice at home first" },
      { type: "list", items: [
        "Touch and hold each paw for a few seconds, every day.",
        "Lift the ears and look inside.",
        "Hold the chin gently, the way a groomer does to trim a face.",
        "Brush for a few minutes and follow it with a treat.",
      ] },
      { type: "h2", text: "When to book" },
      { type: "p", text: "Ask your vet when your puppy's vaccines are complete, then call us. Starting while your puppy is young matters more than waiting until the coat is long enough to need a cut." },
      { type: "h2", text: "What happens at the first visit" },
      { type: "p", text: "A first visit is a bath and brush, a nail trim, ear cleaning and a tidy trim around the face, feet and rear. Price depends on your puppy's breed and size, so call for a quote." },
      { type: "h2", text: "First grooming or first haircut?" },
      { type: "p", text: "A puppy's first grooming and first haircut are often two different visits. The first grooming is about getting used to the salon: the bath, the dryer, nails and a light tidy, with no full-body cut. The first real haircut comes once the coat has grown enough to need shaping, and that depends on the breed. Puppies with coats that keep growing, such as doodles, poodles, Shih Tzus and Yorkies, get there first. Short-coated breeds may only ever need baths and nail trims." },
      { type: "p", text: "When your puppy is ready for a first haircut, tell us the length you want or bring a photo. A Shih Tzu puppy cut is one owners ask for by name." },
      { type: "h2", text: "What to tell us" },
      { type: "p", text: "Tell us your puppy's breed and age, and anything that already worries them, such as the hair dryer at home, having nails touched or being away from you. It lets us plan the visit around your puppy." },
      { type: "callout", text: "Puppies with coats that keep growing, such as doodles, poodles, Shih Tzus and Yorkies, will be groomed every few weeks for life. The first visits are when that becomes normal." },
    ],
  },
  {
    slug: "matted-dog-brush-out-or-shave",
    title: "Matted Dog Coat: Brush It Out or Shave It Down?",
    seoTitle: "Matted Dog Coat: Brush It Out or Shave It Down?",
    description:
      "How a groomer decides between dematting and a shave-down, what each costs at our Lakeland salon, and how to stop mats coming back.",
    publishedAt: "2026-12-11",
    photo: "groomer-scissoring-poodle-mix",
    question: "Should a matted dog be brushed out or shaved?",
    shortAnswer:
      "It depends on how tight the mats are. Small, loose mats can be brushed out, usually at no extra charge. Heavier matting takes extra time and is charged from about $10. When the coat is matted tight to the skin, shaving under the mats is the kind option, because brushing them out pulls on the skin for a long time.",
    relatedServiceSlugs: ["dog-grooming", "doodle-poodle-grooming"],
    blocks: [
      { type: "p", text: "From time to time a coat develops tangles or knots. Once hair is tangled it only gets worse, and it ends up pulling tightly on the skin. That's uncomfortable for your dog, which is why we decide what to do based on comfort first and looks second." },
      { type: "h2", text: "Three levels of matting" },
      { type: "list", items: [
        "Small mats: brushed out during the groom. We usually don't charge for these.",
        "More matting: dematting takes extra time on top of the haircut, and the charge is based on that time, from about $10.",
        "Severe matting: brushing out isn't a fair thing to ask of a dog. We shave the coat close enough to get underneath the mats.",
      ] },
      { type: "h2", text: "Will the coat grow back?" },
      { type: "p", text: "Yes. A shave-down is a reset. The coat grows back, and it's much easier to keep a new coat mat-free than to rescue an old one." },
      { type: "h2", text: "We tell you before we start" },
      { type: "p", text: "We can't judge matting over the phone. We look at the coat when you drop off, tell you which of the three it is and give you a price before any work starts." },
      { type: "h2", text: "Keeping mats from coming back" },
      { type: "list", items: [
        "Brush to the skin, not just over the top of the coat.",
        "Check behind the ears, under the collar and in the armpits.",
        "Brush before and after baths and swims. Water tightens tangles.",
        "Keep a regular grooming schedule. Longer coats that keep growing do best every 4 to 8 weeks.",
      ] },
      { type: "callout", text: "If you think your dog is matted, call (863) 644-4223 or text (863) 393-6530. We'd rather see it early, when brushing out is still an option." },
    ],
  },
  {
    slug: "cat-nail-caps",
    title: "Nail Caps for Cats: How They Work and Whether Your Cat Needs Them",
    seoTitle: "Cat Nail Caps: Do They Work and How Long Do They Last?",
    description:
      "Do cat nail caps work? Soft caps blunt the claws so scratching does less damage. How they work, when they fall off, who they suit and the $25 cost in Lakeland.",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-28",
    photo: "long-haired-cat-after-groom",
    question: "What are nail caps for cats?",
    shortAnswer:
      "Nail caps are small, soft covers glued over the tips of a cat's claws so scratching doesn't tear furniture or skin. The cat can still stretch, scratch and pull its claws in as normal. They fall off on their own as the nail grows, usually within a few weeks. At Happy Paws Pet Spa in Lakeland, nail cap application is $25.",
    relatedServiceSlugs: ["cat-grooming"],
    blocks: [
      { type: "p", text: "Scratching is normal cat behavior. Cats scratch to stretch, to mark their spot and to shed the old outer layer of their claws. You can't train it out of them, and you shouldn't try. Nail caps let your cat keep doing it without shredding the couch or the kids' arms." },
      { type: "h2", text: "How nail caps work" },
      { type: "list", items: [
        "The nails are trimmed first, then a soft cap is fitted over each claw and held on with an adhesive made for the job.",
        "Most owners cap the front paws only, since that's where the furniture damage comes from.",
        "The cat can still extend and pull back its claws. The caps just blunt the tips.",
        "As the nail grows and the old outer layer sheds, the caps come off with it. They usually last several weeks, and they don't all fall off at once.",
      ] },
      { type: "h2", text: "Do cat nail caps work?" },
      { type: "p", text: "For scratching damage, yes. The soft caps blunt the claw tips, so a scratch slides off the couch or your arm instead of tearing it. They don't stop your cat from scratching, and they aren't meant to: your cat still stretches and scratches as usual. Each cap stays on until the nail underneath grows out and it falls off on its own, usually over several weeks, so the caps need replacing as they come off." },
      { type: "h2", text: "Cats that do well with nail caps" },
      { type: "list", items: [
        "Indoor cats that scratch furniture, carpet or doors.",
        "Homes with babies, small children or older adults with thin skin.",
        "Owners looking for a humane alternative to declawing.",
      ] },
      { type: "h2", text: "When nail caps aren't a good fit" },
      { type: "p", text: "Outdoor cats need their claws to climb and to get away from trouble, so caps aren't a good idea for a cat that goes outside. If your cat has a problem with a toe or a nail, such as a cracked or bleeding nail, swelling, or a nail growing into the pad, that's a vet visit first." },
      { type: "h2", text: "The first few days" },
      { type: "p", text: "Most cats sniff and lick at the caps for a day or two and then forget about them. Check the paws now and then. When a cap comes off, the nail underneath has simply grown out. If your cat keeps chewing at the caps, or a toe looks red, swollen or sore, call your vet." },
      { type: "h2", text: "Pair them with a regular nail trim" },
      { type: "p", text: "Short nails are the start of any nail cap plan. If you'd rather skip the caps, regular nail trims still take the sharp tips off. Our brush, sanitary and nails visit, with no bath, is $40, and nail trims are part of our full cat haircut package." },
      { type: "callout", text: "Nail cap application is $25 at Happy Paws Pet Spa on South Florida Avenue. Call (863) 644-4223 or text (863) 393-6530 to book. We're open Tuesday to Saturday, 8am–5pm." },
    ],
  },
  {
    slug: "senior-dog-grooming-tips",
    title: "Grooming an Older Dog: How to Keep It Comfortable",
    seoTitle: "Senior Dog Grooming: Keeping an Older Dog Comfortable",
    description:
      "How grooming changes as your dog ages: what to tell the groomer, which service fits, care between visits and when to see the vet first. Lakeland, FL.",
    publishedAt: "2026-12-18",
    photo: "groomer-finishing-small-white-dog",
    question: "How should an older dog be groomed?",
    shortAnswer:
      "Keep grooms regular, so the coat never gets badly matted and each visit stays simpler. When you book, tell the groomer about stiff joints, hearing or sight loss and any health problems, so the groom can be planned around your dog. If your dog has a heart, breathing or seizure condition, check with your vet before booking.",
    relatedServiceSlugs: ["dog-grooming"],
    blocks: [
      { type: "p", text: "Senior dog grooming is one of the topics Google picks out from our reviews. An older dog still needs a clean coat, short nails and clean ears, but standing on a table, being handled and the noise of a dryer are harder at 12 than at 3. A good senior groom is planned around the dog, not the haircut." },
      { type: "h2", text: "Why grooming matters more as dogs age" },
      { type: "list", items: [
        "Long nails change how a dog stands and grips. For a stiff older dog on tile or wood floors, that makes slipping more likely.",
        "Older dogs tend to groom themselves less, so tangles build up faster, especially around the back legs and rear.",
        "Bathing and brushing put hands over the whole body, which is often when a new lump, a sore spot or a smelly ear gets noticed.",
      ] },
      { type: "h2", text: "What to tell us when you book" },
      { type: "list", items: [
        "Stiff or sore joints, especially hips and back legs, and how long your dog can comfortably stand.",
        "Hearing or sight loss. A dog that can't hear or see well startles more easily when touched without warning.",
        "Health issues such as heart or breathing problems, seizures, diabetes or a recent surgery.",
        "Anything that already bothers your dog: nail trims, the dryer, or being handled around the face.",
      ] },
      { type: "p", text: "That lets us plan the groom around your dog. Behavior and coat condition can change the price, so we confirm it when we see your dog." },
      { type: "h2", text: "Pick the visit that fits your dog now" },
      { type: "p", text: "A full haircut isn't always the right answer for a senior. Match the visit to the coat and to what your dog can comfortably manage:" },
      { type: "list", items: [
        "Bath only, for short-haired dogs that don't need a haircut: $35 for small dogs, $45 medium, $55–60 large.",
        "Face, feet and tail, for medium and long-haired dogs whose body coat is still in good shape: the bath and brush plus a trim of the face, feet and tail, from $75 for small dogs.",
        "Full grooming, when the whole coat needs cutting: bath and brush-out, haircut, ear cleaning, nail trim, gland expression and paw pad trim in one visit, from $80 for small dogs.",
        "Nails only: walk-in nail trims are $20 for small dogs and $25 for large dogs.",
      ] },
      { type: "h2", text: "A shorter cut is often kinder" },
      { type: "p", text: "Many owners of older long-coated dogs switch to a shorter, simpler cut. It dries faster, tangles less and needs less brushing from a dog that doesn't want to stand for long. If the coat is already matted tight, we'll recommend a short cut rather than a long brush-out, because pulling at mats hurts. If you go short this winter, a light sweater on chilly Lakeland mornings helps an older dog until the coat grows in." },
      { type: "h2", text: "Between visits at home" },
      { type: "list", items: [
        "Brush a few minutes at a time. If standing is hard, let your dog lie on one side, then the other.",
        "Keep nails short so your dog can grip the floor. Rugs or runners on slick floors help too.",
        "Gently wipe around the eyes and the rear if your dog has trouble keeping those areas clean.",
        "Keep a regular grooming schedule. A coat that never gets badly matted means shorter, easier grooms.",
      ] },
      { type: "h2", text: "When to see the vet first" },
      { type: "p", text: "A groomer isn't a vet. If you notice a new or growing lump, red or smelly ears, sore or broken skin, a cracked or bleeding nail, or your dog seems to hurt when touched, have your vet look before the groom. If your dog has a heart, breathing or seizure condition, ask your vet whether a bath and dryer visit is a good idea right now." },
      { type: "callout", text: "Booking a groom for an older dog? Call (863) 644-4223 or text (863) 393-6530 and tell us your dog's age, health and what bothers them. We're on South Florida Avenue in south Lakeland, open Tuesday to Saturday, 8am–5pm." },
    ],
  },
  {
    slug: "de-shedding-brushout-dog",
    title: "Does Your Dog Need a De-Shedding Brushout?",
    seoTitle: "De-Shedding Brushout for Dogs in Lakeland, FL",
    description:
      "Labs, huskies, shepherds and goldens shed all year in Florida. What a de-shedding brushout does, why shaving isn't the fix and what it costs in Lakeland.",
    publishedAt: "2026-12-22",
    photo: "groomer-golden-retriever",
    question: "What is a de-shedding brushout, and does my dog need one?",
    shortAnswer:
      "A de-shedding brushout removes the loose undercoat that's about to fall out, so it comes out at the salon instead of on your floors and furniture. It helps most with dogs that shed heavily, like labs, huskies, shepherds and golden retrievers. At Happy Paws Pet Spa in Lakeland it's an add-on to a bath or groom, $10–20 and up depending on your dog's size and coat length.",
    relatedServiceSlugs: ["dog-grooming"],
    blocks: [
      { type: "p", text: "If you sweep up a pile of dog hair every day and your dog still looks like they have more to give, a regular bath won't fix it on its own. The hair you're finding is mostly undercoat, and it has to be brushed out on purpose." },
      { type: "h2", text: "Which dogs it helps" },
      { type: "list", items: [
        "Double-coated breeds: huskies, German shepherds, golden retrievers, Australian shepherds, corgis and Pomeranians. These have a soft, dense undercoat under a longer outer coat.",
        "Labs and other short, thick coats that shed constantly, even though they never need a haircut.",
        "Dogs whose coat looks tufty, dull or lumpy, which usually means loose undercoat is packed in under the top layer.",
      ] },
      { type: "p", text: "Poodles, doodles, Shih Tzus and other coats that keep growing are a different job. They don't shed much hair onto the floor; it tangles into the coat instead. Those dogs need regular haircuts and brushing to the skin, not a de-shed." },
      { type: "h2", text: "Why Florida dogs seem to shed all year" },
      { type: "p", text: "In colder places, many double-coated dogs drop their undercoat in two big rounds, spring and fall. In Florida, with warm weather most of the year and dogs spending time in air-conditioned homes, a lot of them shed more steadily instead. That's why many Lakeland owners find the hair never really stops, and why a de-shed with every bath or groom makes a real difference for heavy shedders." },
      { type: "h2", text: "How a de-shed usually works" },
      { type: "list", items: [
        "The bath comes first. Washing and drying help loosen dead undercoat.",
        "The coat is dried and blown out, which lifts a lot of the loose hair away from the skin.",
        "Then the groomer works through the coat in sections with undercoat tools, down to the skin, until the brush comes out clean.",
      ] },
      { type: "h2", text: "Why shaving isn't the answer" },
      { type: "p", text: "In Lakeland heat it's tempting to shave a husky or a shepherd. For a double coat, it usually isn't a good idea. The coat helps protect the skin from sun, and a shaved double coat can grow back patchy or with a different texture. Shaving doesn't stop shedding either: the hair that grows back still sheds, just shorter. Getting the dead undercoat out is what actually helps a double-coated dog stay comfortable. The exception is a coat that's matted tight to the skin, where shaving under the mats is the kind option." },
      { type: "h2", text: "What it costs" },
      { type: "list", items: [
        "De-shedding brushout: $10–20 and up, by size and coat length. It's an add-on to a bath or groom.",
        "Short-haired shedders like labs usually pair it with a bath only: $55–60 for a large dog.",
        "Long-coated dogs like goldens and huskies often book face, feet and tail, from $110 for large dogs, or a full groom.",
      ] },
      { type: "p", text: "Prices are a guide. Breed, behavior and coat condition change the price, so we confirm it when we see your dog." },
      { type: "h2", text: "Between visits at home" },
      { type: "list", items: [
        "Brush two or three times a week with a slicker brush or undercoat rake, working down to the skin.",
        "Pay extra attention to the back of the thighs, the base of the tail and behind the ears, where undercoat packs in first.",
        "Brush before a bath, not after. Wet undercoat clumps and is harder to get out.",
        "After a swim or a rainy walk, dry your dog all the way to the skin. A damp, packed undercoat is where hot spots like to start.",
      ] },
      { type: "h2", text: "When shedding is a vet question" },
      { type: "p", text: "Normal shedding leaves the coat thinner but even. Bald patches, red or flaky skin, scabs, a strong smell, constant scratching or licking, or shedding far heavier than usual for your dog are worth a vet visit. Allergies, fleas and skin infections can all cause hair loss that a brushout won't fix." },
      { type: "callout", text: "Want less hair on the couch? Ask for a de-shedding brushout with your dog's next bath or groom. Call (863) 644-4223 or text (863) 393-6530. We're on South Florida Avenue in south Lakeland, open Tuesday to Saturday, 8am–5pm." },
    ],
  },
  {
    slug: "persian-cat-grooming",
    title: "Grooming a Persian Cat: Daily Combing, Baths and Haircuts",
    seoTitle: "Persian Cat Grooming in Lakeland, FL: A Care Guide",
    description:
      "Persians and other flat-faced long-haired cats can't keep up with their own coat. What to do daily at home, when to book a bath or haircut, and Lakeland prices.",
    publishedAt: "2026-12-25",
    photo: "white-persian-cat-groomed",
    question: "How should a Persian cat be groomed?",
    shortAnswer:
      "A Persian's long, dense coat needs combing at home every day or close to it, plus a gentle wipe around the eyes. Most also do best with a regular professional bath and brush-out, and many owners choose a shorter haircut to make the coat easier to live with. At Happy Paws Pet Spa in Lakeland, a cat bath is $60 for any breed and cat haircuts start at $110.",
    relatedServiceSlugs: ["cat-grooming"],
    blocks: [
      { type: "p", text: "Most cats keep themselves tidy without much help. Persians are the exception. Their coat is long, thick and soft, with a dense undercoat, and their short, flat faces make it hard for them to groom as thoroughly as other cats. Left alone, a Persian coat tangles, mats close to the skin and collects anything it touches. The same goes for Himalayans, Exotic Longhairs and many long-haired mixes with a similar coat." },
      { type: "h2", text: "Where Persian coats mat first" },
      { type: "list", items: [
        "Behind the ears and under the chin, where the ruff is thickest.",
        "In the armpits and on the belly.",
        "The back of the hind legs, often called the \"pants\".",
        "Around the tail and rear, where litter and mess get caught.",
      ] },
      { type: "h2", text: "What to do at home" },
      { type: "list", items: [
        "Comb every day if you can, even for five minutes. A wide-toothed metal comb that reaches the skin works better than a brush that only skims the top.",
        "Go a small section at a time and stop before your cat has had enough. A short, calm session every day beats a long battle once a week.",
        "Never cut a mat out with scissors. Cat skin is thin and stretches up into the mat, so it is very easy to cut by accident. Leave tight mats for the groomer.",
        "Wipe gently around the eyes each day with a soft, damp cloth. Persians often have runny eyes and tear staining because of the shape of their face.",
        "Check the rear and the fur around the tail, and keep it clean so it doesn't clump.",
      ] },
      { type: "h2", text: "Bath, brush-out or haircut?" },
      { type: "p", text: "Persians are one of the few breeds that really benefit from regular baths. A bath and a thorough dry lift out oil, dander and loose undercoat that combing alone can't clear. At our salon you can choose the visit that fits your cat's coat right now:" },
      { type: "list", items: [
        "Cat bath, $60 for any breed: for a coat that is in good shape but greasy, dull or shedding heavily.",
        "Brush, sanitary and nails with no bath, $40: for a cat who mainly needs the tangles brushed out, the rear tidied and the nails trimmed.",
        "Sanitary cut, $15: a trim around the rear so litter and mess don't get caught.",
        "Cat haircut, from $110: the full package of bath, brush, haircut and styling, ear cleaning, gland expression and nail trim. A lion cut or an all-over shorter cut is a common choice for Persians, especially for the long Florida summer.",
      ] },
      { type: "p", text: "Haircut prices take matting and temperament into account, and we confirm the price when we see your cat." },
      { type: "h2", text: "If the coat is already matted" },
      { type: "p", text: "Small mats are usually brushed out at no extra charge, and heavier mats are charged by the time they take. When a coat is matted tight to the skin, a short cut is the kind option, because pulling at mats hurts. A Persian coat grows back, and a fresh start is much easier to keep up with." },
      { type: "h2", text: "When to see the vet" },
      { type: "p", text: "A groomer isn't a vet. If your cat's eyes are red, swollen, cloudy or have a thick yellow or green discharge, or your cat keeps squinting or pawing at its face, see your vet. Flat-faced cats can also find stress and heat harder on their breathing, so if your Persian has any breathing, heart or other health problem, ask your vet before booking a bath. A cat that suddenly stops grooming, or has scabs, bald patches or a strong smell from the skin or ears, needs a vet check too." },
      { type: "callout", text: "Booking a Persian or another long-haired cat? Call (863) 644-4223 or text (863) 393-6530 and tell us about your cat's coat and temperament. We're on South Florida Avenue in south Lakeland, open Tuesday to Saturday, 8am–5pm." },
    ],
  },
  {
    slug: "yorkie-haircut-guide",
    title: "The Best Haircut for a Yorkie (and How Often to Book One)",
    seoTitle: "Yorkie Haircuts in Lakeland, FL: Best Cuts & How Often",
    description:
      "Which haircut suits a Yorkie in Florida heat, how often a Yorkie needs grooming, brushing a silky coat at home, and what a Yorkie groom costs in Lakeland.",
    publishedAt: "2026-12-29",
    photo: "yorkie-cut-pink-bow",
    question: "What is the best haircut for a Yorkie?",
    shortAnswer:
      "Most pet Yorkies do best in a puppy cut: an even, short-to-medium length all over with a tidy, rounded face. It keeps the silky coat cool in Florida heat and easy to brush, and most Yorkies need it redone every four to six weeks. At Happy Paws Pet Spa in Lakeland, a full groom for a small dog like a Yorkie starts at $80, or $75 and up for a bath with a face, feet and tail trim.",
    relatedServiceSlugs: ["dog-grooming"],
    blocks: [
      { type: "p", text: "\"Yorkie cut\" is one of the review topics Google shows on our listing, and it's easy to see why Yorkie owners care about it. A Yorkie's coat never stops growing, so the haircut you pick decides how your dog looks, how comfortable they are in Lakeland weather and how much brushing you'll do at home." },
      { type: "h2", text: "Why Yorkies need regular haircuts" },
      { type: "p", text: "A Yorkie has a single coat of fine, silky hair, closer to human hair than to the fur of a Lab. With no thick undercoat they shed very little, but the hair they do lose stays caught in the coat, and fine hair knots fast wherever it rubs: behind the ears, under the collar or harness, in the armpits and on the back legs. A regular cut keeps the coat at a length you can actually keep brushed." },
      { type: "h2", text: "Popular Yorkie cuts" },
      { type: "list", items: [
        "Puppy cut: one even length all over, usually short to medium, with a neat, rounded face. The most popular choice for pet Yorkies because it's comfortable and easy to care for.",
        "Teddy bear face: a puppy-cut body with the hair on the head and muzzle left fuller and rounder, for a softer look.",
        "Topknot: the hair on top of the head is left longer and tied up with a band or a bow, which keeps it out of the eyes.",
        "Long coat: the floor-length show look. It's beautiful, but it needs brushing every day and is hard to keep clean and cool in Florida.",
      ] },
      { type: "p", text: "Many Yorkies also have the top part of the ears trimmed short. It's a traditional part of the look and makes the ears lighter and neater. Tell us when you drop off what you like, or bring a photo." },
      { type: "h2", text: "Which cut works best in Lakeland" },
      { type: "p", text: "With heat and humidity for much of the year, afternoon storms and plenty of wet grass, most Lakeland Yorkie owners are happiest with a shorter puppy cut. A short coat dries faster after a bath or a rainy walk, holds less dirt and is far less likely to mat. If you love a fuller look, a teddy bear face on a short body gives you the soft face without the work of a long coat." },
      { type: "h2", text: "How often to book, and which visit" },
      { type: "list", items: [
        "Full grooming, every four to six weeks for most Yorkies: bath and brush-out, full-body haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim. From $80 for small dogs.",
        "Face, feet and tail, from $75 for small dogs: a bath and brush with a trim of the face, feet and tail. A good in-between visit that keeps the eyes clear and the feet neat while the body grows.",
        "Nail trims: walk-in nails only are $20 for small dogs, or $5 added to a bath or groom.",
        "Teeth brushing can be added to any visit for $5.",
      ] },
      { type: "p", text: "If the coat has started to tangle, small mats are usually brushed out at no extra charge, and heavier matting is charged by the extra time it takes. A Yorkie whose coat is matted tight to the skin is kinder to cut short and start fresh than to brush out." },
      { type: "h2", text: "Brushing a Yorkie at home" },
      { type: "list", items: [
        "Brush a few times a week for a short cut, and every day for a longer coat. Short, gentle sessions work best for a small dog.",
        "Use a pin brush or a soft slicker brush, then check with a fine metal comb. If the comb can't slide from the skin to the ends, keep working that spot.",
        "Mist the coat lightly with water or a dog-safe detangling spray first. Brushing a bone-dry silky coat breaks the hair.",
        "Brush out tangles before a bath, not after. Water tightens knots.",
        "Dry your Yorkie all the way after a bath or a wet walk, so damp hair doesn't sit against the skin.",
      ] },
      { type: "h2", text: "When to see the vet" },
      { type: "p", text: "A groomer isn't a vet. Yorkies are prone to tartar on their small, crowded teeth, so if you notice bad breath, red gums or loose teeth, have your vet check them. Red or smelly ears, a lot of head shaking, eye discharge, a new lump or sore, itchy skin, or a limp or skipping step on a back leg are all worth a vet visit too." },
      { type: "callout", text: "Ready for a Yorkie cut? Call (863) 644-4223 or text (863) 393-6530 and tell us the look you want. We're on South Florida Avenue in south Lakeland, open Tuesday to Saturday, 8am–5pm." },
    ],
  },
  {
    slug: "shih-tzu-haircut-guide",
    title: "Shih Tzu Haircuts: Puppy Cut, Teddy Bear Face and How Often to Groom",
    seoTitle: "Shih Tzu Haircuts in Lakeland, FL: Cuts & How Often",
    description:
      "The best haircut for a Shih Tzu in Florida heat, how often to book a groom, caring for the face and eyes at home, and what a Shih Tzu groom costs in Lakeland.",
    publishedAt: "2027-01-01",
    photo: "shih-tzu-teddy-bear-face",
    question: "What is the best haircut for a Shih Tzu?",
    shortAnswer:
      "For most pet Shih Tzus in Florida, a short puppy cut with a rounded teddy bear face is the easiest to live with: it stays cooler, mats less and keeps hair out of the eyes. Most Shih Tzus need a full groom every four to six weeks. At Happy Paws Pet Spa in Lakeland, a full groom for a small dog like a Shih Tzu starts at $80, or $75 and up for a bath with a face, feet and tail trim.",
    relatedServiceSlugs: ["dog-grooming", "puppy-grooming"],
    blocks: [
      { type: "p", text: "Shih Tzus head the small-dog row on our price list, right next to Yorkies and Maltese. That long, flowing coat never stops growing, and unlike a Yorkie's, it has a soft undercoat underneath. That makes a Shih Tzu coat thicker, warmer and quicker to mat, which is why the haircut you choose matters so much in Florida." },
      { type: "h2", text: "Why a Shih Tzu coat mats so fast" },
      { type: "p", text: "A Shih Tzu has a double coat: a long outer coat over a softer, woolly undercoat. Loose undercoat doesn't fall out the way it does on a Lab. It gets caught in the long hair and knots, especially where the coat rubs: behind the ears, under the collar or harness, in the armpits, on the belly and on the back of the legs. Add humidity, afternoon storms and wet grass, and a long coat can go from tangled to matted in a couple of weeks." },
      { type: "h2", text: "Popular Shih Tzu cuts" },
      { type: "list", items: [
        "Puppy cut: one even, short-to-medium length all over. The most popular choice for pets, because it's cool, easy to brush and quick to dry.",
        "Teddy bear face: a puppy-cut body with the hair on the head and muzzle left fuller and scissored round. It's a favorite for a reason: it keeps the face soft without hair hanging in the eyes.",
        "Topknot: the hair on top of the head is left longer and tied up with a band or a bow. It keeps the hair out of the eyes while leaving some length.",
        "Long coat: the floor-length show look. Beautiful, but it needs brushing every day and is hard to keep clean, dry and cool in Lakeland weather.",
      ] },
      { type: "p", text: "Not sure which to pick? Tell us how much brushing you do at home and we'll suggest a length that fits. Bringing a photo of a cut you like helps too." },
      { type: "h2", text: "How often to book, and which visit" },
      { type: "list", items: [
        "Full grooming, every four to six weeks for most Shih Tzus: bath and brush-out, full-body haircut and styling, ear cleaning, nail trim, gland expression and paw pad trim. From $80 for small dogs.",
        "Face, feet and tail, from $75 for small dogs: a bath and brush with the face, feet and tail trimmed. A good in-between visit when the face is growing into the eyes but the body is still in good shape.",
        "Nail trims: walk-in nails only are $20 for small dogs, or $5 added to a bath or groom.",
        "Teeth brushing can be added to any visit for $5.",
      ] },
      { type: "p", text: "Small mats are usually brushed out at no extra charge, and heavier matting is charged by the extra time it takes, from about $10. If the coat is matted tight to the skin, we'll tell you before we start: a short cut is kinder than hours of pulling, and the coat grows back clean." },
      { type: "h2", text: "Face and eye care at home" },
      { type: "list", items: [
        "Shih Tzus have big, prominent eyes and a short muzzle, so hair around the face pokes at the eyes easily. Keep it trimmed short or tied up in a topknot between grooms.",
        "Wipe around the eyes each day with a soft, damp cloth and dry the area. It cuts down on tear staining and crust.",
        "Wipe the beard after meals and drinks. Wet, food-covered hair around the mouth starts to smell and stains a light coat.",
        "Never trim near the eyes with pointed scissors at home. One sudden head turn is all it takes. Leave the face to the groomer.",
      ] },
      { type: "h2", text: "Brushing a Shih Tzu at home" },
      { type: "list", items: [
        "Brush a few times a week for a short puppy cut, and every day for a longer coat.",
        "Use a slicker brush, then check with a metal comb. If the comb won't slide from the skin to the ends, keep working that spot gently.",
        "Mist the coat lightly with water or a dog-safe detangling spray first, so the hair doesn't break.",
        "Brush out tangles before a bath, not after. Water tightens knots.",
        "Dry your Shih Tzu all the way after a bath or a rainy walk. Damp undercoat against the skin is where mats and hot spots start.",
      ] },
      { type: "h2", text: "When to see the vet" },
      { type: "p", text: "A groomer isn't a vet. With their flat faces, Shih Tzus can find heat and stress harder on their breathing, so if your dog has any breathing, heart or other health problem, tell us when you book and ask your vet about grooming. See your vet for red, cloudy or squinting eyes, thick eye discharge, red or smelly ears, bad breath or loose teeth, itchy or flaky skin, or a new lump you find while brushing." },
      { type: "callout", text: "Booking a Shih Tzu? Call (863) 644-4223 or text (863) 393-6530 and tell us the cut you want. We're on South Florida Avenue in south Lakeland, open Tuesday to Saturday, 8am–5pm." },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

export const postsForService = (serviceSlug: string) =>
  blogPosts.filter((p) => p.relatedServiceSlugs.includes(serviceSlug));
