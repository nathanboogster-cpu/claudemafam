// Blog: one guide per service (lib/site-data.ts services) and one post per
// service area (serviceAreas). Service guides explain what the service is and
// who needs it; area posts pair something true about the town (public
// geography only) with well-established, general pet-care advice. Both close
// on the verified business facts: the van comes to you, the service list,
// Book Online and the phone number. Never invent anything about Sky Pet Grooming itself: no
// prices, hours, staff, years, results or testimonials. Posts are content
// blocks so app/(site)/blog/[slug]/page.tsx renders them all the same way
// (the Bow Wags pattern).

import { business, formatPrice, type ServiceKey } from "./site-data";

export type BlogBlock = { type: "p"; text: string } | { type: "h2"; text: string } | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  // Exactly one of these: the service area (areaByKey) or the service the
  // post is written for.
  area?: string;
  service?: ServiceKey;
  // Optional, area posts only: the one service the post is about. The post
  // links to that service page and the service page lists the post.
  relatedService?: ServiceKey;
  title: string;
  // Optional <title> tag when it should differ from the on-page H1 (title).
  seoTitle?: string;
  metaDescription: string;
  excerpt: string;
  eyebrow: string;
  publishedAt: string; // ISO date
  photo: string; // lib/photos.ts slug
  body: BlogBlock[];
};

const PHONE = business.phone.display;

function close(city: string): BlogBlock[] {
  return [
    { type: "h2", text: `Mobile Grooming in ${city}` },
    {
      type: "p",
      text: `Sky Pet Grooming's van comes to homes in ${city}, with a full bathtub, a grooming table and professional dryers on board, so your pet is groomed right outside your door. We offer full dog grooming, cat grooming, de-shedding, detangling, nail trimming and anal gland expression. Book online any time, or call ${PHONE}.`,
    },
  ];
}

// Close for service guides, which are not about one town.
function closeService(what: string): BlogBlock[] {
  return [
    { type: "h2", text: "Book It at Your Door" },
    {
      type: "p",
      text: `Sky Pet Grooming's van comes to your home in San Bruno, South San Francisco, Millbrae, Burlingame, San Mateo and across the northern Peninsula, plus southern and western San Francisco. Add ${what} when you book online, or call ${PHONE} with any questions.`,
    },
  ];
}

const servicePosts: BlogPost[] = [
  {
    slug: "what-happens-during-a-mobile-dog-groom",
    service: "full-dog-grooming",
    title: "What Happens During a Mobile Dog Groom",
    metaDescription:
      "How does mobile dog grooming work? How the van visit works, what a full groom usually involves step by step, and how to get your dog ready.",
    excerpt: "From the brush-out to the final trim: what a full groom usually involves, and why doing it at your door is different.",
    eyebrow: "Full Dog Grooming",
    publishedAt: "2026-11-02",
    photo: "golden-retriever-on-grooming-table",
    body: [
      {
        type: "p",
        text: "If your dog has only ever been groomed at a salon, mobile grooming can feel unfamiliar. The groom itself covers the same ground. What changes is everything around it: no drive, no drop-off and no waiting room, because the salon parks outside your home.",
      },
      { type: "h2", text: "How Does Mobile Dog Grooming Work?" },
      {
        type: "list",
        items: [
          "You book online or by phone and choose the groom and any add-ons.",
          "On the day, the grooming van parks at your home and stays there for the whole appointment.",
          "Your dog is groomed inside the van, which has a full bathtub with running water, a grooming table and professional dryers on board.",
          "When the groom is done, your dog comes straight back inside with you. There is no drop-off and no pick-up.",
        ],
      },
      { type: "h2", text: "What a Full Groom Usually Covers" },
      {
        type: "list",
        items: [
          "A brush-out to loosen dead hair and find any tangles before the bath.",
          "A bath in a proper tub, with a thorough rinse.",
          "Drying with professional dryers, brushing as the coat dries so it lies smooth.",
          "A haircut or trim to suit the breed and your preferences, including face, feet and a sanitary trim.",
          "Nail trimming, and a look at the ears.",
        ],
      },
      {
        type: "p",
        text: "Every dog is different, so tell us what you would like when you book: a short, easy-care cut, a breed-style trim, or just a tidy-up. You can see the options on our booking page.",
      },
      { type: "h2", text: "How to Get Your Dog Ready" },
      {
        type: "list",
        items: [
          "Take your dog out for a walk and a bathroom break beforehand.",
          "Let us know about any sensitive spots, health issues or behavior worries.",
          "If the coat is badly matted, say so when you book, so the groom can be planned for it.",
          "Keep your hello and goodbye calm and short.",
        ],
      },
      { type: "h2", text: "Why Mobile Is Different" },
      {
        type: "p",
        text: "Your dog skips the car ride and the barking of a busy salon, and is back inside with you as soon as the groom is done. For nervous, older or very large dogs, that alone can make grooming day far easier.",
      },
      ...closeService("a full groom"),
    ],
  },
  {
    slug: "mobile-cat-grooming-what-it-involves",
    service: "cat-grooming",
    title: "Mobile Cat Grooming: What It Is and When Your Cat Needs It",
    metaDescription:
      "Does your cat need professional grooming? Signs to watch for, what cat grooming usually includes, and why a groomer at your door is easier on cats.",
    excerpt: "Most cats groom themselves, but not all can keep up. The signs your cat needs help, and what a cat groom usually involves.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-11-02",
    photo: "gray-long-haired-cat",
    body: [
      {
        type: "p",
        text: "Cats spend a big part of their day grooming, so it is easy to assume they never need help. Many do, though, especially long-haired cats, older cats and cats who cannot comfortably reach every part of their body.",
      },
      { type: "h2", text: "Signs Your Cat Needs a Groom" },
      {
        type: "list",
        items: [
          "Clumps or mats on the belly, the armpits, behind the ears or around the back legs.",
          "A greasy, spiky or unkempt coat along the back.",
          "More hairballs than usual, or a lot of hair around the house.",
          "Debris or mess caught in the fur around the tail.",
          "Nails that catch on carpet and furniture or curl toward the pads.",
        ],
      },
      { type: "h2", text: "What Cat Grooming Usually Includes" },
      {
        type: "p",
        text: "Depending on the cat and the coat, a cat groom can include a thorough comb-out, clipping out mats safely, a sanitary trim, a nail trim, and for heavily matted long-haired cats, a shorter all-over clip. Some cats are bathed, others only need the brush-out and a tidy-up.",
      },
      { type: "h2", text: "Why Cats Do Better at Home" },
      {
        type: "p",
        text: "For most cats, the stressful part of grooming is getting there: the carrier, the car ride and a salon full of unfamiliar smells and barking dogs. With mobile grooming, the van parks at your door and your cat is back home as soon as the groom is done.",
      },
      { type: "h2", text: "Between Grooms" },
      {
        type: "p",
        text: "Short, gentle brushing sessions a few times a week keep mats from forming. Use a wide-toothed comb and stop before your cat has had enough. Never try to cut a mat out with scissors: a cat's skin is thin and easy to cut by accident.",
      },
      ...closeService("cat grooming"),
    ],
  },
  {
    slug: "what-is-a-de-shedding-treatment",
    service: "de-shedding",
    title: "What Is a De-Shedding Treatment, and Does Your Dog Need One?",
    metaDescription:
      "De-shedding removes loose undercoat so there is less hair on your floors. Which dogs benefit, how the treatment works, and how often to book it.",
    excerpt: "Hair on the couch, tumbleweeds on the floor? A de-shedding treatment clears the loose undercoat at the source.",
    eyebrow: "De-Shedding",
    publishedAt: "2026-11-02",
    photo: "white-fluffy-dog-in-van",
    body: [
      {
        type: "p",
        text: "If you are vacuuming dog hair every day, a de-shedding treatment may be what your dog needs. It targets the loose, dead undercoat that ends up on your floors and clothes, and removes it in one go instead of a little at a time all over the house.",
      },
      { type: "h2", text: "Which Dogs Benefit Most" },
      {
        type: "p",
        text: "De-shedding is for dogs with a double coat: a dense, soft undercoat under a longer top coat. Think Golden Retrievers, Labradors, German Shepherds, Huskies, Samoyeds, Corgis and Pomeranians. These dogs shed all year and drop a lot of undercoat, often called blowing their coat, as the seasons change.",
      },
      { type: "h2", text: "How It Works" },
      {
        type: "list",
        items: [
          "A bath to clean the coat and help loosen the dead undercoat.",
          "Drying with a high-powered dryer, which blows out a large amount of loose hair.",
          "Thorough brushing with undercoat tools to remove what is left, right down to the skin.",
        ],
      },
      { type: "h2", text: "What It Is Not" },
      {
        type: "p",
        text: "De-shedding is not shaving. A double coat helps protect a dog from sun and heat, and shaving it can leave the coat growing back patchy. De-shedding keeps the coat intact and simply clears out the hair that is already on its way out.",
      },
      { type: "h2", text: "How Often to Book" },
      {
        type: "p",
        text: "Many double-coated dogs do well with a de-shedding treatment every six to eight weeks, with an extra one when they are blowing their coat. Brushing a few times a week at home in between keeps the results going longer.",
      },
      ...closeService("de-shedding"),
    ],
  },
  {
    slug: "detangling-vs-shave-down-matted-dog",
    service: "detangling",
    title: "Detangling or Shave-Down? What to Do When Your Dog Has Mats",
    metaDescription:
      "How to get mats out of dog hair, how to tell when a mat is too tight to brush out, when a shorter clip is kinder, and how to stop mats coming back.",
    excerpt: "Small tangles can be worked out. Tight, close-to-the-skin mats often cannot. How groomers decide, and how to prevent them.",
    eyebrow: "Detangling",
    publishedAt: "2026-11-02",
    photo: "black-and-white-dog-halloween",
    body: [
      {
        type: "p",
        text: "Mats are clumps of tangled hair that tighten over time. They are more than a cosmetic problem: tight mats pull on the skin every time a dog moves, trap moisture and dirt, and can hide sores or irritation underneath.",
      },
      { type: "h2", text: "When Detangling Works" },
      {
        type: "p",
        text: "Loose tangles and small mats near the tips of the hair can usually be worked out. A groomer uses detangling products, slicker brushes and combs to loosen the hair a little at a time, so the coat can be saved at its current length.",
      },
      { type: "h2", text: "When a Shorter Clip Is Kinder" },
      {
        type: "p",
        text: "When mats are tight against the skin, or the coat has matted into one solid layer, brushing them out would take a long time and hurt. In that case, clipping the coat short underneath the mats is the more humane choice. The good news is that hair grows back, and a fresh start makes the new coat much easier to keep tangle-free.",
      },
      { type: "h2", text: "How to Tell If a Mat Is Too Tight to Brush Out" },
      {
        type: "list",
        items: [
          "Try to slide a metal comb between the mat and the skin. If the comb will not pass underneath, the mat is tight.",
          "Feel the coat with your fingers. A mat that feels like one solid pad, or a coat that has matted into a single layer, is past brushing.",
          "Watch your dog. If brushing makes them pull away, cry or snap, stop: the mat is pulling on the skin.",
          "Look for redness, odor or damp skin under the mat. Those spots need a groomer, and sometimes a vet.",
        ],
      },
      { type: "h2", text: "Getting Small Tangles Out of Dog Hair at Home" },
      {
        type: "p",
        text: "Small, loose tangles near the tips of the hair can often be worked out at home. Hold the hair at the base, close to the skin, so you are not pulling on it. Use a detangling spray and your fingers to loosen the knot, then work through it with a slicker brush and finish with a comb, a little at a time from the ends toward the skin. Never cut a mat out with scissors: skin gets pulled up into the mat and is very easy to cut.",
      },
      { type: "h2", text: "How to Stop Mats Coming Back" },
      {
        type: "list",
        items: [
          "Brush all the way down to the skin, then check with a metal comb.",
          "Focus on friction spots: behind the ears, the collar and harness line, the armpits and the back legs.",
          "Dry your dog fully after baths, rain, fog or swimming. Damp coats mat fastest.",
          "Keep a curly or long coat on a regular grooming schedule, usually every four to six weeks.",
          "Ask for a shorter trim if daily brushing is not realistic.",
        ],
      },
      ...closeService("detangling"),
    ],
  },
  {
    slug: "why-regular-nail-trims-matter",
    service: "nail-trimming",
    title: "Why Regular Nail Trims Matter for Dogs and Cats",
    metaDescription:
      "Long nails change how a dog stands and walks. Why regular trims matter, how often dogs and cats need them, and what the quick is.",
    excerpt: "Overgrown nails are more than noisy on the floor. Why they matter, how often to trim, and how to make trims easier.",
    eyebrow: "Nail Trimming",
    publishedAt: "2026-11-02",
    photo: "smiling-pomeranian",
    body: [
      {
        type: "p",
        text: "Nail trims are one of the quickest parts of grooming, and one of the most important. Nails that grow too long do not just click on the floor. They change the way a dog stands and walks.",
      },
      { type: "h2", text: "Why Long Nails Are a Problem" },
      {
        type: "list",
        items: [
          "When nails hit the ground, they push the toes up and shift weight onto the back of the foot.",
          "Over time that strains the feet, legs and joints, which is especially hard on older dogs.",
          "Long nails catch on carpet and can tear or split.",
          "Dewclaws never touch the ground, so they can curl around and grow into the pad.",
          "A cat's nails can curl into the pads too, especially in older or less active cats.",
        ],
      },
      { type: "h2", text: "What Is the Quick?" },
      {
        type: "p",
        text: "Inside each nail is the quick, which carries a blood supply and nerves. Cutting into it hurts and bleeds. When nails are left long, the quick grows longer too, which makes it harder to get the nails short. Regular trims encourage the quick to recede, so the nails can be kept at a healthy length.",
      },
      { type: "h2", text: "How Often to Trim" },
      {
        type: "p",
        text: "Most dogs need a trim every three to four weeks, and cats every few weeks as well. A simple test for dogs: if you can hear the nails on a hard floor, they are due.",
      },
      { type: "h2", text: "Making Trims Less Stressful" },
      {
        type: "p",
        text: "Practice handling your pet's paws for a few seconds at a time, with treats, between appointments. Skipping the car ride helps too: with mobile grooming, the trim happens right outside your home.",
      },
      ...closeService("nail trimming"),
    ],
  },
  {
    slug: "dog-anal-glands-when-they-need-help",
    service: "anal-gland-expression",
    title: "Anal Glands: What They Are and When Your Dog Needs Help",
    metaDescription:
      "Scooting, licking or a fishy smell can mean full anal glands. What anal glands do, the signs to watch for, and when to see your vet instead.",
    excerpt: "Scooting across the carpet? It might be the anal glands. What they are, the signs, and when expression helps.",
    eyebrow: "Anal Gland Expression",
    publishedAt: "2026-11-02",
    photo: "cream-doodle-smiling",
    body: [
      {
        type: "p",
        text: "It is not the most glamorous part of grooming, but it is a common question. Dogs have two small glands just inside the rear. They normally empty a little scent-marking fluid when a dog goes to the bathroom. Sometimes they do not empty properly, and that is when dogs start showing signs.",
      },
      { type: "h2", text: "Signs the Glands May Be Full" },
      {
        type: "list",
        items: [
          "Scooting the rear along the floor or grass.",
          "Licking or chewing at the tail area.",
          "A strong, fishy smell.",
          "Discomfort when sitting down.",
        ],
      },
      { type: "h2", text: "What Expression Is" },
      {
        type: "p",
        text: "Expression means gently emptying the glands by hand. Groomers do this externally, as part of a groom, for dogs that need it. It is quick, and many owners notice the scooting stops.",
      },
      { type: "h2", text: "Not Every Dog Needs It" },
      {
        type: "p",
        text: "Plenty of dogs never have a problem and empty their glands naturally. If your dog shows no signs, there is no need to add it to every groom. Diet, weight and stool consistency all play a part, so your vet is the right person to ask if it keeps happening.",
      },
      { type: "h2", text: "When to See Your Vet" },
      {
        type: "p",
        text: "Swelling or a lump near the rear, bleeding, pus, obvious pain, or scooting that continues after expression all need a vet, not a groomer. These can be signs of an impaction, infection or abscess that needs treatment.",
      },
      ...closeService("anal gland expression"),
    ],
  },
  {
    slug: "dog-sprayed-by-a-skunk-what-to-do",
    service: "skunk-off",
    title: "Dog Sprayed by a Skunk? What to Do in the First Hour",
    metaDescription:
      "Your dog just got skunked. What to do first, why tomato juice does not work, when to call the vet, and how a Skunk-Off bath at your door helps.",
    excerpt: "Skunked at 10 p.m.? Keep the dog outside, check the eyes, skip the tomato juice. Here is what actually helps.",
    eyebrow: "Skunk-Off Treatment",
    publishedAt: "2026-12-12",
    photo: "two-doodles-in-van-bathtub",
    body: [
      {
        type: "p",
        text: "Skunks are out at dusk and after dark, which is exactly when most dogs get their last trip to the yard. One curious sniff under a hedge and the whole house knows about it. Here is what to do, in order, while the smell is still fresh.",
      },
      { type: "h2", text: "1. Keep Your Dog Outside" },
      {
        type: "p",
        text: "Skunk spray is an oily liquid, and it transfers to anything your dog rubs against: carpet, couch cushions, your bed. Keep your dog in the yard, the garage or on a hard floor you can wash, and put on old clothes before you handle them.",
      },
      { type: "h2", text: "2. Check the Eyes, Nose and Mouth" },
      {
        type: "p",
        text: "Most dogs get sprayed in the face. The spray stings, so expect squinting, drooling, sneezing or pawing at the face. Gently flush the eyes with plenty of clean, cool water. If the eyes stay red, swollen or half closed after rinsing, call your vet.",
      },
      { type: "h2", text: "3. Look for Bites or Scratches" },
      {
        type: "p",
        text: "If your dog got close enough to tangle with the skunk, check for bites or scratches, especially around the face and front legs. Skunks can carry rabies, so any wound means a call to your vet, even if your dog's rabies vaccine is up to date.",
      },
      { type: "h2", text: "4. Skip the Tomato Juice" },
      {
        type: "p",
        text: "Tomato juice is the classic home fix, and it does not really work. It can mask the smell for a while, which is why people swear by it, but the oily compounds that cause the odor are still in the coat. Plain water and regular shampoo do not do much either, because the oil sticks to the hair.",
      },
      { type: "h2", text: "5. Get the Oil Out of the Coat" },
      {
        type: "list",
        items: [
          "The sooner the coat is treated, the better. The oil gets harder to lift once it has soaked in.",
          "Work from the face back, keeping product away from the eyes.",
          "Long, thick or double coats hold more oil and take more work than short coats.",
          "Expect a faint smell to come back when the coat gets wet for the next few weeks. That is normal and fades with time.",
        ],
      },
      { type: "h2", text: "When It Is More Than a Smell" },
      {
        type: "p",
        text: "In rare cases, skunk spray can make a dog unwell. If your dog seems weak or lethargic, vomits, or has pale gums in the hours or days after being sprayed, call your vet right away. The same goes for cats: if your cat was sprayed and seems off, check with your vet before anything else.",
      },
      { type: "h2", text: "Book It at Your Door" },
      {
        type: "p",
        text: `Skunk-Off is one of Sky Pet Grooming's main services: a bath-only treatment for dogs of every size and for cats. The van parks at your home in San Bruno, South San Francisco, Millbrae, Burlingame, San Mateo and across the northern Peninsula, plus southern and western San Francisco, so a skunked dog never has to ride in your car. Book a Skunk-Off treatment online, or call ${PHONE}.`,
      },
    ],
  },
  {
    slug: "dog-bath-or-full-groom-which-to-book",
    service: "dog-bath",
    title: "Bath Only or Full Groom? How to Choose the Right Appointment",
    metaDescription:
      "Not every visit needs a haircut. When a bath-only appointment is enough for your dog, when a full groom makes more sense, and how to mix the two.",
    excerpt: "Short coat, or just a few weeks since the last haircut? A bath-only visit may be all your dog needs. Here is how to tell.",
    eyebrow: "Dog Bath",
    publishedAt: "2026-12-15",
    photo: "smiling-pit-bull-mix",
    body: [
      {
        type: "p",
        text: "When you book, the first choice is usually the simplest one to get wrong: does your dog need a full groom, or just a bath? The answer depends mostly on the coat, and partly on how long it has been since the last haircut.",
      },
      { type: "h2", text: "What Each Appointment Covers" },
      {
        type: "p",
        text: "At Sky Pet Grooming, a full dog groom includes a bath, a haircut, ear cleaning and a nail trim. A dog bath is a bath-only appointment for dogs who need a wash, not a haircut. Both come in sizes from small to extra-extra-large, so the booking page matches the visit to your dog.",
      },
      { type: "h2", text: "When a Bath Is Enough" },
      {
        type: "list",
        items: [
          "Short, smooth coats like Labs, pit bulls, Beagles, Boxers and French Bulldogs, which never need a haircut.",
          "Dogs who just smell like a dog: after a muddy hike, a roll in something on the beach, or a few weeks of normal life.",
          "Long or curly coats that are only a few weeks past their last full groom, where the shape is still holding but the coat needs a wash.",
          "Dogs who find a long appointment tiring, like some seniors, and do better with a shorter visit.",
        ],
      },
      { type: "h2", text: "When to Book the Full Groom" },
      {
        type: "list",
        items: [
          "Coats that keep growing, like Poodles, doodles, Shih Tzus, Yorkies and Maltese. These need a haircut every so often or they grow into the eyes and tangle.",
          "Hair growing over the eyes, a shaggy outline, or fur long enough to collect burrs and debris.",
          "Ears that look waxy or nails you can hear clicking on the floor, since a full groom covers both.",
        ],
      },
      { type: "h2", text: "A Middle Option: Bath Plus a Face Trim" },
      {
        type: "p",
        text: `Many curly and silky coats grow fastest around the eyes and muzzle. A face trim is a ${formatPrice(20)} add-on with a bath that tidies up around the eyes, muzzle and ears, so your dog can see clearly and look neat between full grooms. With a bath or groom you can also add de-shedding, detangling, teeth brushing or anal gland expression.`,
      },
      { type: "h2", text: "Mixing the Two" },
      {
        type: "p",
        text: "For a lot of dogs with long or curly coats, a simple rhythm works well: a full groom, then a bath (with or without a face trim) halfway to the next one. The coat stays clean and easier to brush, and the haircut lasts longer because the hair is not getting dirty and tangled in between.",
      },
      { type: "h2", text: "Check the Skin While You're At It" },
      {
        type: "p",
        text: "Bath time is a good chance to notice changes. If you see red or flaky patches, a strong odor that comes back right after a wash, hair loss, or constant scratching, check with your vet. Those can be signs of allergies or a skin problem that needs more than shampoo.",
      },
      { type: "h2", text: "Book It at Your Door" },
      {
        type: "p",
        text: `Sky Pet Grooming's van comes to your home in San Bruno, South San Francisco, Millbrae, Burlingame, San Mateo and across the northern Peninsula, plus southern and western San Francisco, with a full bathtub and professional dryers on board. Choose a dog bath or a full grooming package when you book online, or call ${PHONE} if you're not sure which one fits.`,
      },
    ],
  },
  {
    slug: "brushing-your-dogs-teeth-at-home",
    service: "teeth-brushing",
    title: "Brushing Your Dog's Teeth: A Simple Routine That Actually Sticks",
    metaDescription:
      "How to brush a dog's or cat's teeth at home, which toothpaste to use, how often to brush, and the warning signs that mean a trip to the vet.",
    excerpt: "Bad breath isn't just a dog thing you have to live with. Here's an easy way to start brushing, and what grooming-day brushing adds.",
    eyebrow: "Teeth Brushing",
    publishedAt: "2026-12-17",
    photo: "four-small-dogs-after-grooming",
    body: [
      {
        type: "p",
        text: "Most dog owners know they should be brushing their dog's teeth. Far fewer actually do it, usually because the first attempt turned into a wrestling match. The good news is that it doesn't have to be a big production. A short, regular routine does far more than an occasional heroic effort.",
      },
      { type: "h2", text: "Why Brushing Matters" },
      {
        type: "p",
        text: "Plaque forms on teeth every day. Left alone, it hardens into tartar along the gumline, and that's where bad breath and sore gums usually start. Small breeds, like Chihuahuas, Yorkies, Pomeranians and Shih Tzus, tend to have crowded teeth and are especially prone to buildup. Regular brushing is the simplest way to keep it under control.",
      },
      { type: "h2", text: "What You Need" },
      {
        type: "list",
        items: [
          "A pet toothpaste. Never use human toothpaste: many contain xylitol or other ingredients that aren't safe for dogs and cats.",
          "A soft pet toothbrush or a finger brush. A finger brush is often easier for small dogs and cats.",
          "A few minutes, two or three times a week at minimum. Daily is even better.",
        ],
      },
      { type: "h2", text: "Starting Slowly" },
      {
        type: "list",
        items: [
          "Day one: let your pet lick a little toothpaste off your finger. Most pet toothpastes are flavored, so this part is easy.",
          "Next few days: gently lift the lip and rub your finger along the outside of the teeth and gums.",
          "Then add the brush, a few teeth at a time, focusing on the outer surfaces of the back teeth and canines, where tartar builds up first.",
          "Keep it short and end with praise or a treat. Stop before your pet gets fed up.",
        ],
      },
      {
        type: "p",
        text: "Cats can learn this too, though it usually takes more patience. Go slower, use a finger brush, and don't worry about reaching every tooth at first.",
      },
      { type: "h2", text: "What Grooming-Day Brushing Adds" },
      {
        type: "p",
        text: `At Sky Pet Grooming, teeth brushing is a ${formatPrice(10)} add-on you can choose with a bath or a grooming package. It's an easy way to make sure brushing happens at least once every grooming visit, and it pairs well with your routine at home. It cleans the surface of the teeth; it doesn't remove hardened tartar, which takes a dental cleaning from your vet.`,
      },
      { type: "h2", text: "When to See the Vet" },
      {
        type: "p",
        text: "Brushing helps prevent problems, but it can't fix ones that are already there. Check with your vet if you notice very bad breath that doesn't improve, red, swollen or bleeding gums, heavy brown tartar, loose or broken teeth, drooling, or your pet chewing on one side or dropping food. A yearly dental check at the vet is a good habit too.",
      },
      ...closeService("teeth brushing to your pet's bath or groom"),
    ],
  },
  {
    slug: "dog-face-trim-between-grooms-winter",
    service: "face-trim",
    title: "Face Trims Between Grooms: Clear Eyes and a Clean Beard This Winter",
    metaDescription:
      "Hair in the eyes and a soggy beard between grooms? What a face trim covers, the signs it's due, holiday timing, and safe face care at home.",
    excerpt: "The face is often ready weeks before the rest of the coat. When to book a bath with a face trim, and how to keep the eyes clear in between.",
    eyebrow: "Face Trim",
    publishedAt: "2026-12-18",
    photo: "shih-tzu-with-shears",
    body: [
      {
        type: "p",
        text: "Around this time of year, a lot of long-faced dogs are peering out from under a fringe. December is busy, grooming appointments get pushed back, and the hair around the eyes and muzzle keeps growing whether the rest of the coat is due or not. For many dogs, the face needs attention weeks before the body does.",
      },
      { type: "h2", text: "What a Face Trim Is" },
      {
        type: "p",
        text: `At Sky Pet Grooming, a face trim is a ${formatPrice(20)} add-on to a dog bath: a neat trim around the eyes, muzzle and ears. It isn't a full haircut. It's for dogs whose face is ready before the rest of the coat is, so the face gets tidied while the full groom stays on its usual schedule. It matters most for dogs with long or curly hair on the face, like Shih Tzus, Maltese, Yorkies, Poodles, doodles and Bichons.`,
      },
      { type: "h2", text: "Signs the Face Is Due" },
      {
        type: "list",
        items: [
          "Hair resting on the eyes or poking into them, or your dog tilting the head to see past a fringe.",
          "Reddish-brown tear staining under the inner corners of the eyes that keeps getting darker.",
          "A beard that stays wet long after drinking, or starts to smell sour.",
          "Bits of food caught in the muzzle hair after meals.",
          "Shaggy hair around the base of the ears that tangles where the ears meet the head.",
        ],
      },
      { type: "h2", text: "Why Winter Makes Faces Messier" },
      {
        type: "p",
        text: "Winter walks mean wet grass, puddles and damp air, and the beard and ear feathering soak up most of it. A beard that never quite dries can start to smell and irritate the skin around the lips. Long hair around the eyes also holds on to tears and moisture, which is one reason tear stains tend to look worse on an overgrown face. A shorter, tidier face is much quicker to towel dry after a rainy walk.",
      },
      { type: "h2", text: "Timing It Around the Holidays" },
      {
        type: "p",
        text: "If your dog's last full groom was in November and the next one isn't until January, the holidays are usually when the face gets out of hand. A bath with a face trim a week or so before guests arrive, or before the family photo, is a lighter appointment than a full groom, and it keeps your dog looking neat until the next haircut. December fills up fast for most households, so it helps to book before the holiday week.",
      },
      { type: "h2", text: "Between Trims at Home" },
      {
        type: "list",
        items: [
          "Wipe under the eyes once a day with a soft cloth dampened with warm water, working from the inner corner outward.",
          "Wipe the beard after meals and dry it with a towel, so it isn't damp for hours.",
          "Comb the face gently with a fine metal comb, especially between the eyes and through the mustache, where tangles start.",
          "On Shih Tzus, Maltese and Yorkies with longer head hair, a small topknot keeps the hair off the eyes until the next trim. Use a soft band and take it out every day so it doesn't pull.",
        ],
      },
      { type: "h2", text: "Leave the Scissors in the Drawer" },
      {
        type: "p",
        text: "It's tempting to snip the fringe yourself, but the eyes are right there and dogs move without warning. An at-home trim can go wrong in a split second if your dog turns toward the blades. If the hair is bothering the eyes and the next appointment is a while away, a topknot or a gentle comb-back is the safer fix.",
      },
      { type: "h2", text: "When It's an Eye Problem, Not a Hair Problem" },
      {
        type: "p",
        text: "A face trim takes hair away from the eyes; it doesn't treat them. See your vet if you notice yellow or green discharge, red or swollen eyes, cloudiness, a lot of squinting or pawing at the face, or tear staining that appears suddenly. Short-nosed breeds like Shih Tzus have prominent eyes that are easy to irritate, so changes are worth having checked early.",
      },
      ...closeService("a face trim to your dog's bath"),
    ],
  },
  {
    slug: "does-your-cat-need-a-bath",
    service: "cat-grooming",
    title: "Does Your Cat Actually Need a Bath? When a Cat Bath Helps",
    metaDescription:
      "Most cats rarely need a bath, but some do. The signs a cat bath will help, why bathing a cat at home is hard, and how a bath at your door works.",
    excerpt: "Cats keep themselves clean most of the time. Here's when a bath really helps, and why it's easier when the groomer comes to you.",
    eyebrow: "Cat Grooming",
    publishedAt: "2026-12-22",
    photo: "gray-long-haired-cat",
    body: [
      {
        type: "p",
        text: "Ask most cat owners whether their cat needs a bath and they'll laugh. A healthy cat spends hours a day grooming, and plenty of cats go their whole lives without one. But some cats can't keep up on their own, and for them a bath is the difference between a coat that feels clean and one that is greasy, clumped or smelly.",
      },
      { type: "h2", text: "Cats Who Usually Don't Need One" },
      {
        type: "p",
        text: "A young or middle-aged short-haired cat with a smooth, clean coat, who reaches every part of their body and isn't getting into anything messy, usually does fine with brushing alone. If that's your cat, there's no reason to add baths to the routine.",
      },
      { type: "h2", text: "Signs a Bath Will Help" },
      {
        type: "list",
        items: [
          "A greasy or spiky coat along the back and the base of the tail, often seen in older or overweight cats who can't reach those spots.",
          "Litter, urine or stool caught in the fur on the back legs and around the tail, which is common in long-haired cats.",
          "A coat that has gotten into something: cooking oil, something sticky from the garage, or a run-in with a skunk.",
          "Lots of dandruff or loose hair that brushing alone isn't clearing.",
          "A long coat that is starting to clump, where a bath and a thorough dry make the comb-out easier.",
        ],
      },
      { type: "h2", text: "Why Bathing a Cat at Home Is So Hard" },
      {
        type: "p",
        text: "Most cats dislike being held in water, and a frightened cat can scratch and twist out of your hands in a second. The bath isn't even the hardest part. A long or thick coat needs to be dried all the way to the skin, and a cat who runs off damp to hide under the bed can end up chilled, with a coat that clumps as it dries. The fog that rolls over much of the Peninsula and western San Francisco doesn't help a wet coat dry, either.",
      },
      { type: "h2", text: "How a Cat Bath at Your Door Works" },
      {
        type: "p",
        text: "Sky Pet Grooming offers cat grooming and bath-only cat baths. The van has a full bathtub, a grooming table and professional dryers on board, and it parks at your home, so your cat skips the carrier ride and the salon full of barking dogs. When the bath is done, your cat is back inside with you right away. If the coat is tangled, detangling is an add-on you can book with the bath, and a cat with more than tangles, like a matted long-haired coat, may need a full cat groom instead.",
      },
      { type: "h2", text: "Between Baths" },
      {
        type: "list",
        items: [
          "Brush a few minutes at a time, a few times a week, focusing on the belly, armpits and back legs.",
          "For a quick spot clean, a damp cloth on a small mess is often enough, followed by a dry towel.",
          "Keep the fur around the tail tidy on long-haired cats, so less litter gets caught in it.",
          "Never use dog shampoo or anything with essential oils on a cat. Some products that are fine for dogs aren't safe for cats.",
        ],
      },
      { type: "h2", text: "When to Check With Your Vet" },
      {
        type: "p",
        text: "A cat who suddenly stops grooming is telling you something. Arthritis, dental pain, weight gain and illness can all make grooming hard or uncomfortable. If your cat's coat changes quickly, or you notice scabs, bald patches, constant scratching or a strong smell from the skin or ears, see your vet before booking a bath.",
      },
      ...closeService("a cat bath"),
    ],
  },
  {
    slug: "grooming-two-pets-in-one-visit",
    service: "full-dog-grooming",
    title: "Two Pets, One Visit: Grooming a Multi-Pet Household at Home",
    metaDescription:
      "Have two dogs, or a dog and a cat? How to book both pets in one mobile grooming visit, who should go first, and how to keep the waiting pet calm.",
    excerpt: "More than one pet at home? Here's how a shared grooming visit works, who should go first, and how to make the day easy on everyone.",
    eyebrow: "Full Dog Grooming",
    publishedAt: "2026-12-25",
    photo: "groomer-with-three-small-dogs",
    body: [
      {
        type: "p",
        text: "In a lot of homes, grooming day isn't about one pet. It's two dogs who both need a bath, or a dog and a long-haired cat who are both overdue, and taking them to a salon means two carriers or two leashes, a full car and a long wait. When the groomer comes to you, the whole household can be handled in one visit.",
      },
      { type: "h2", text: "Booking Both Pets Together" },
      {
        type: "p",
        text: `With Sky Pet Grooming you can book more than one pet in the same appointment. Each pet gets their own service, so one dog can have a full groom while the other has a bath, or your cat can have a cat bath while your dog gets a nail trim. Nail trims cost less for a second pet, too: a nail trim is ${formatPrice(50)} for the first pet and ${formatPrice(25)} for a second pet on the same visit. When you book online, add each pet with their breed, size, coat and any notes, so the groomer can plan the time.`,
      },
      { type: "h2", text: "Who Should Go First?" },
      {
        type: "list",
        items: [
          "The more anxious pet often does better going first, before they've spent a long time watching the door and wondering what's happening.",
          "If one pet is a quick appointment, like a nail trim or a bath, getting it done first means one happy, finished pet back in the house early.",
          "Dogs who are bonded and tend to fret when apart are often calmer when the second dog is groomed right after the first, without a long gap in between.",
          "With a dog and a cat, many owners like to start with the cat, while the house is still quiet, and save the dog for second.",
        ],
      },
      { type: "h2", text: "Keeping the Waiting Pet Calm" },
      {
        type: "p",
        text: "While one pet is in the van, the other is at home with you. A few small things help:",
      },
      {
        type: "list",
        items: [
          "Give the waiting dog a chew or a stuffed food toy in a room away from the front window, so they aren't barking at the van the whole time.",
          "Keep cats in a closed room with their litter box and a hiding spot. A cat who has watched the dog go out may hide when it's their turn, and it's much easier to find them in one room than under every bed in the house.",
          "Don't make a fuss when the first pet comes back. Calm, ordinary greetings keep the energy down for the one who is still waiting.",
          "Freshly groomed pets smell different. Most housemates sniff each other and move on, but if two of your pets have ever squabbled after a vet visit, give them a little space for the first hour.",
        ],
      },
      { type: "h2", text: "Getting Both Pets Ready" },
      {
        type: "list",
        items: [
          "Take dogs out for a potty break before the van arrives.",
          "Skip a big meal right before grooming. A small snack is fine.",
          "Mention any tangles or matting for each pet when you book. Detangling is an add-on with a bath or groom, and matted coats carry an extra charge, so it's better to know up front.",
          "Have both pets' collars or harnesses where you can grab them, so handing each one over is quick.",
        ],
      },
      { type: "h2", text: "When to Check With Your Vet" },
      {
        type: "p",
        text: "If either pet has a health condition, is recovering from surgery, or has skin that's red, scabby or very itchy, ask your vet before booking a bath or groom. With more than one pet in the home, it's also worth a vet visit if two of them start scratching at the same time, since fleas and some skin problems spread easily between housemates.",
      },
      ...closeService("a second pet"),
    ],
  },
  {
    slug: "puppys-first-groom-at-home",
    service: "full-dog-grooming",
    title: "Your Puppy's First Groom: Why Starting at Your Door Makes It Easier",
    metaDescription:
      "When to book a puppy's first groom, what to practice at home first, which appointment to choose, and why a mobile groom at your door is a gentle start.",
    excerpt: "A puppy's first few grooms shape how they feel about grooming for life. Here's when to start, what to practice, and what to book.",
    eyebrow: "Full Dog Grooming",
    publishedAt: "2026-12-29",
    photo: "golden-retriever-puppy-doorstep",
    body: [
      {
        type: "p",
        text: "Plenty of Peninsula families bring a new puppy home around the holidays, and before long the question comes up: when does this puppy see a groomer? Earlier than most people expect. Not because a young puppy's coat needs much work, but because the first few grooms teach a puppy that the tub, the dryer and a stranger touching their paws are nothing to worry about. A puppy who learns that early grows into a dog who is easy to groom for life.",
      },
      { type: "h2", text: "When to Book the First Visit" },
      {
        type: "p",
        text: "Ask your vet first. They know where your puppy is in their vaccine series and can tell you when a grooming visit makes sense. After that, don't wait for the coat to get long. A puppy whose first groom is a long session working out tangles starts off with a bad memory. A short, easy visit while there's not much coat to deal with is a much better start.",
      },
      { type: "h2", text: "Practice at Home First" },
      {
        type: "p",
        text: "A few minutes a day, with treats and a calm voice, does more than anything a groomer can do on the day:",
      },
      {
        type: "list",
        items: [
          "Hold each paw, touch between the toes and press gently on each nail. Feet are where most adult dogs fight grooming, and it's easiest to fix in a puppy.",
          "Touch the ears, lift the lips and gently handle the face, so having their head held isn't a surprise.",
          "Brush a little every day, even if the coat is short. The routine matters more than the fur.",
          "Run the hair dryer or the vacuum in the next room, then a little closer each day, so household noise stops being a big deal.",
          "Stand your puppy on a non-slip mat on a sturdy table for a minute while you hold them. Never leave a puppy alone up there.",
        ],
      },
      { type: "h2", text: "Which Appointment to Book" },
      {
        type: "list",
        items: [
          "A dog bath is a good first visit for many puppies: a bath and a full dry, with no haircut to sit through.",
          `If your puppy is a fluffy breed and the hair is starting to reach the eyes, add a face trim to the bath (${formatPrice(20)}) to keep the eyes clear.`,
          `Nail trimming can be booked on its own (${formatPrice(50)} for the first pet), which makes a short, easy visit for a puppy who just needs the nails done.`,
          "When the coat is long enough to need shaping, book a full dog groom. Tell us it's your puppy's first, and anything that already worries them.",
        ],
      },
      { type: "h2", text: "Why a Groom at Your Door Suits Puppies" },
      {
        type: "p",
        text: "For a lot of puppies, the hardest part of grooming day isn't the groom. It's the car ride, which can upset a young stomach, and a busy salon full of barking dogs and strange smells. With mobile grooming, the van parks at your home, with a full bathtub, a grooming table and professional dryers on board. Your puppy skips the drive and the waiting room, and is back inside with you as soon as the groom is done.",
      },
      { type: "h2", text: "On the Day" },
      {
        type: "list",
        items: [
          "Take your puppy out for a potty break and a short play session before the van arrives.",
          "Skip a big meal right before the appointment. A small snack is fine.",
          "Keep the handover short and cheerful. Puppies pick up on your mood.",
          "Expect a sleepy puppy afterward. New sounds and new people are tiring.",
        ],
      },
      { type: "h2", text: "The Coat Will Change" },
      {
        type: "p",
        text: "Doodles, poodles, Shih Tzus and other breeds with coats that keep growing usually go through a coat change in their first year, as the adult coat comes in. During that stretch the coat can tangle much faster than before, so regular grooms every few weeks, plus brushing at home, keep it from getting ahead of you. Short-coated puppies won't need haircuts, but a bath and a nail trim every so often keep the habit going.",
      },
      { type: "h2", text: "When to Check With Your Vet" },
      {
        type: "p",
        text: "Grooming is a good chance to notice changes, but it isn't veterinary care. If your puppy has itchy or flaky skin, red or smelly ears, discharge from the eyes, or keeps scratching the same spot, have your vet take a look. And check with your vet about vaccine timing before your puppy's first grooming visit.",
      },
      ...closeService("your puppy"),
    ],
  },
  {
    slug: "pomeranian-grooming-guide",
    service: "full-dog-grooming",
    title: "Pomeranian Grooming: Keeping a Big Coat Mat-Free (and Why Not to Shave It)",
    metaDescription:
      "How to groom a Pomeranian: where the double coat mats, how to brush it at home, which trims work, why a close shave is risky, and what to book.",
    excerpt: "A Pomeranian is a small dog wearing a very big coat. Here's how to keep it fluffy and mat-free, which trims work, and why a shave-down is a last resort.",
    eyebrow: "Full Dog Grooming",
    publishedAt: "2027-01-01",
    photo: "fluffy-pomeranian",
    body: [
      {
        type: "p",
        text: "Pomeranians are one of the most recognizable small dogs on the Peninsula, and most of that is coat. Under all that fluff is a dog that often weighs well under ten pounds. The coat is what makes a Pom look like a Pom, and it's also what gets them into trouble: it's thick, it sheds, and the places it mats are easy to miss until a brush won't go through.",
      },
      { type: "h2", text: "How the Pomeranian Coat Works" },
      {
        type: "p",
        text: "A Pomeranian has a double coat. Underneath is a dense, soft, cottony undercoat, and on top is a longer, straighter outer coat that stands out from the body. The undercoat is what gives a Pom that puffed-up look, and it's also what sheds. Loose undercoat doesn't always fall out on its own. It gets caught in the outer coat, packs down, and turns into mats close to the skin.",
      },
      { type: "h2", text: "Where Poms Mat First" },
      {
        type: "list",
        items: [
          "Behind the ears, where the hair is fine and soft.",
          "The mane around the neck and chest, especially under a collar or harness.",
          "The armpits, where the front legs rub against the coat with every step.",
          "The \"pants\" on the back of the hind legs, and around the rear.",
          "The tail, which is carried over the back and collects tangles from the coat it rests on.",
          "Between the toes, where fur balls up and picks up dirt.",
        ],
      },
      { type: "h2", text: "Why a Close Shave Is a Last Resort" },
      {
        type: "p",
        text: "It's tempting to shave a Pom short to cut down on shedding or brushing. It rarely works out the way owners hope. The outer coat protects the skin from sun and weather, and a double coat clipped down to the skin can grow back slowly, unevenly, or with more fluffy undercoat than outer coat. Some Pomeranians are known for hair that takes a very long time to come back after a close shave. Shaving also doesn't stop shedding. It just makes the hairs shorter.",
      },
      {
        type: "p",
        text: "The exception is a coat that is already matted tight to the skin. Brushing out heavy, packed mats is painful for a small dog, and a short clip lets the coat start fresh. If your Pom is getting there, tell us when you book so we can plan for it.",
      },
      { type: "h2", text: "Trims That Work for Pomeranians" },
      {
        type: "list",
        items: [
          "A natural tidy: the coat keeps its full length, with the feet, the rear, and the edges of the ears neatened and the outline rounded off. This is the look closest to the breed's natural shape.",
          "A teddy bear trim: the coat is shortened and shaped evenly with scissors, with a round face and round feet. It's easier to brush than a full coat but still leaves the outer coat in place.",
          "A sanitary trim around the rear and tidy feet between full grooms, to keep a long coat clean.",
        ],
      },
      {
        type: "p",
        text: "When you book, tell us the look you like and how much brushing happens at home. A photo helps too.",
      },
      { type: "h2", text: "Brushing a Pom at Home" },
      {
        type: "list",
        items: [
          "Brush two or three times a week, and more when your Pom is dropping coat.",
          "Use a slicker brush, then check with a metal comb. If the comb can't reach the skin, there's a tangle starting.",
          "Try line brushing: part the coat with one hand, brush a small section from the skin outward, then move the part over. Brushing only the top layer leaves the undercoat packed underneath.",
          "Mist the coat lightly with water or a dog-safe detangling spray first. Dry brushing breaks the outer coat and builds static.",
          "Go gently. Small dogs have thin skin, and a slicker brush dragged too hard can scrape it.",
          "Dry the coat all the way after a wet walk. On foggy Peninsula mornings, damp undercoat packs down and mats quickly.",
        ],
      },
      { type: "h2", text: "What to Book for a Pomeranian" },
      {
        type: "list",
        items: [
          "A full dog groom covers the bath, haircut, ear cleaning and a nail trim, in packages sized from Small to XXLarge.",
          "Add de-shedding when your Pom is shedding heavily. It brushes out the loose, fuzzy undercoat so less of it ends up on your floors and in new mats.",
          `Add detangling (${formatPrice(30)}) if the coat has knots. Matted coats carry an extra ${formatPrice(30)} charge, so you'll know the price up front.`,
          `Add teeth brushing (${formatPrice(10)}). Small breeds have small mouths with crowded teeth, and many owners find tartar builds up quickly.`,
          `Between grooms, a nail trim can be booked on its own (${formatPrice(50)} for the first pet). Pomeranians are light enough that their nails rarely wear down by themselves.`,
        ],
      },
      { type: "h2", text: "When to Check With Your Vet" },
      {
        type: "p",
        text: "Grooming is a good chance to notice changes, but it isn't veterinary care. If your Pom has patches where the coat is thinning or not growing back, itchy, red or darkened skin, bad breath or red gums, red or smelly ears, or a cough or honking sound that keeps coming back, have your vet take a look.",
      },
      ...closeService("your Pomeranian"),
    ],
  },
];

const areaPosts: BlogPost[] = [
  {
    slug: "how-often-to-groom-your-dog-san-bruno",
    area: "san-bruno",
    title: "How Often Should You Groom Your Dog? A San Bruno Guide",
    metaDescription:
      "How often your dog needs grooming depends on the coat. A simple schedule for short, double, curly and silky coats, from a San Bruno mobile groomer.",
    excerpt: "Short coat, double coat, curls or silky hair: here is how often each one really needs a groom, and what to do in between.",
    eyebrow: "San Bruno",
    publishedAt: "2026-11-02",
    photo: "white-curly-dog-teddy-face",
    body: [
      {
        type: "p",
        text: "Whether you live up near Skyline Boulevard or down by Tanforan, the question we hear most from San Bruno dog owners is the simplest one: how often should my dog be groomed? The honest answer is that it depends on the coat. A Labrador and a doodle can live on the same street and need completely different schedules.",
      },
      { type: "h2", text: "A Rule-of-Thumb Schedule by Coat Type" },
      {
        type: "list",
        items: [
          "Short, smooth coats (Labradors, Boxers, French Bulldogs): a bath, nail trim and ear check every two to three months, with a quick brush once a week.",
          "Double coats (Golden Retrievers, Huskies, Pomeranians, Samoyeds): a groom with de-shedding every six to eight weeks, and brushing a few times a week, more when they blow their coat.",
          "Curly and wool coats (Poodles, doodles, Bichons): a full groom every four to six weeks. These coats keep growing and mat quickly if they are left too long.",
          "Long, silky coats (Shih Tzus, Maltese, Yorkies): every four to six weeks, plus daily or every-other-day brushing at home.",
          "Nails, for every dog: roughly every three to four weeks. If you can hear them clicking on the floor, they are due.",
        ],
      },
      { type: "h2", text: "Signs Your Dog Is Overdue" },
      {
        type: "p",
        text: "Calendars are a guide, not a rule. Book sooner if you notice tangles behind the ears or under the legs, a smell that comes back soon after a bath, hair growing over the eyes, scooting, or nails that touch the ground when your dog stands still.",
      },
      { type: "h2", text: "What to Do Between Grooms" },
      {
        type: "p",
        text: "A few minutes of brushing a week does more than any single groom. Brush all the way down to the skin, not just over the top layer, and pay extra attention to friction spots: behind the ears, the collar line, the armpits and the back of the legs. Wipe paws after muddy walks and keep an eye on the ears, especially in floppy-eared breeds.",
      },
      ...close("San Bruno"),
    ],
  },
  {
    slug: "foxtail-season-dog-safety-south-san-francisco",
    area: "south-san-francisco",
    title: "Foxtail Safety for Dogs in South San Francisco",
    metaDescription:
      "Foxtails from dry grass can work into a dog's paws, ears and nose. How to check your dog after hikes in South San Francisco, and how grooming helps.",
    excerpt: "Dry summer grass means foxtails. Where they hide on your dog, the warning signs, and how a tidy trim makes them easier to spot.",
    eyebrow: "South San Francisco",
    publishedAt: "2026-11-02",
    photo: "golden-retriever-puppy-doorstep",
    body: [
      {
        type: "p",
        text: "The trails on Sign Hill are a favorite walk in South San Francisco, but once the hillside grass dries out in late spring and summer, it comes with a hidden hazard for dogs: foxtails. These barbed grass seeds are built to work their way in one direction only, which is why they are worth taking seriously.",
      },
      { type: "h2", text: "Where Foxtails Hide" },
      {
        type: "list",
        items: [
          "Between the toes and pads, the most common spot of all.",
          "Inside the ears, especially on dogs with long, floppy ears.",
          "In the nose, after a good sniff through tall grass.",
          "In the armpits, groin and under the tail, wherever fur is long and dense.",
          "Around the eyes.",
        ],
      },
      { type: "h2", text: "A Quick Check After Every Walk" },
      {
        type: "p",
        text: "Run your hands slowly over your dog from nose to tail, spreading the toes and lifting the ears to look inside. Brush out the feathering on the legs and belly. It takes a couple of minutes, and it is far easier on a dog whose coat is kept neat.",
      },
      { type: "h2", text: "Signs to Call Your Vet" },
      {
        type: "p",
        text: "Sudden head shaking or pawing at an ear, repeated sneezing, licking or limping on one foot, or a swollen bump between the toes can all mean a foxtail has got in. Do not try to dig one out yourself: a vet can remove it safely before it travels further.",
      },
      { type: "h2", text: "How Grooming Helps" },
      {
        type: "p",
        text: "A tidy paw trim, a sanitary trim and keeping long feathering under control give foxtails fewer places to hide and make your after-walk check much quicker. During the dry months, ask for the fur between the pads to be trimmed short when you book.",
      },
      ...close("South San Francisco"),
    ],
  },
  {
    slug: "helping-a-nervous-dog-enjoy-grooming-millbrae",
    area: "millbrae",
    title: "Helping a Nervous Dog Enjoy Grooming Day in Millbrae",
    metaDescription:
      "Is your dog anxious about grooming? Simple steps to build confidence at home, and why grooming at your door can be calmer. From a Millbrae mobile groomer.",
    excerpt: "Some dogs dread the groomer. Practice at home, short sessions and skipping the car ride can make grooming day far easier.",
    eyebrow: "Millbrae",
    publishedAt: "2026-11-02",
    photo: "white-dog-rounded-trim",
    body: [
      {
        type: "p",
        text: "Plenty of Millbrae dogs are perfectly happy until the clippers come out. Shaking, hiding, or refusing to have their paws touched are all common. The good news is that most nervous dogs can become much more relaxed about grooming with a bit of practice and the right setting.",
      },
      { type: "h2", text: "Practice the Handling at Home" },
      {
        type: "list",
        items: [
          "Touch your dog's paws, ears and tail for a few seconds at a time, then reward with a treat.",
          "Hold each paw gently and press lightly on the pads, the same way a groomer does before trimming nails.",
          "Let your dog sniff a brush or comb before you use it, and keep early brushing sessions very short.",
          "Run an electric toothbrush or phone vibration near your dog so the buzz of clippers is less of a surprise.",
          "Stop while your dog is still calm, so every session ends on a good note.",
        ],
      },
      { type: "h2", text: "Why the Setting Matters" },
      {
        type: "p",
        text: "For many anxious dogs, the hardest part of grooming happens before it starts: the car ride, a noisy waiting room, other dogs barking and being left somewhere unfamiliar. A mobile groom takes most of that away. The van parks outside your home, there is no waiting room, and your dog is back inside with you as soon as the groom is done.",
      },
      { type: "h2", text: "On the Day" },
      {
        type: "p",
        text: "A walk beforehand helps burn off nervous energy. Tell us about anything your dog is sensitive to when you book, such as feet, ears or loud dryers, so the groom can be planned around it. Keep your goodbye low-key: a big emotional send-off can make a nervous dog more anxious.",
      },
      ...close("Millbrae"),
    ],
  },
  {
    slug: "ticks-burrs-and-muddy-paws-brisbane",
    area: "brisbane",
    title: "Ticks, Burrs and Muddy Paws: Grooming Tips for Brisbane Dogs",
    metaDescription:
      "Hillside walks near Brisbane can mean burrs, ticks and muddy paws. How to check your dog's coat after a hike, and when to book a groom.",
    excerpt: "Living next to San Bruno Mountain means brushy walks. Here is how to check for ticks and burrs and keep paws clean.",
    eyebrow: "Brisbane",
    publishedAt: "2026-11-02",
    photo: "gray-and-white-shaggy-dog",
    body: [
      {
        type: "p",
        text: "Brisbane sits right against San Bruno Mountain, and plenty of local walks pass through grass and brush. That is great exercise for your dog, but it also means burrs in the coat, mud on the paws and, in the Bay Area's grassy areas, the occasional tick.",
      },
      { type: "h2", text: "Checking for Ticks" },
      {
        type: "p",
        text: "Ticks like warm, sheltered spots. After a walk through grass or brush, run your fingers slowly over your dog and look closely at the ears, around the eyes, the collar line, the armpits, between the toes and under the tail. If you find one attached, remove it with fine-tipped tweezers or a tick tool, gripping close to the skin and pulling straight out. Ask your vet which tick prevention suits your dog.",
      },
      { type: "h2", text: "Getting Burrs Out" },
      {
        type: "list",
        items: [
          "Work burrs out with your fingers first, teasing the hair away a few strands at a time.",
          "A little cornstarch or a dog-safe detangling spray helps the hair slide free.",
          "Use a metal comb, starting from the tips of the hair and working toward the skin.",
          "Avoid cutting burrs out with scissors, since it is very easy to nick the skin underneath.",
        ],
      },
      { type: "h2", text: "Mud and Paws" },
      {
        type: "p",
        text: "Rinse or wipe muddy paws after a walk and dry well between the toes, where trapped moisture can irritate the skin. Keeping the fur on the feet trimmed short means less mud comes home with your dog, and burrs have less to cling to.",
      },
      ...close("Brisbane"),
    ],
  },
  {
    slug: "doodle-coat-care-burlingame",
    area: "burlingame",
    title: "Doodle Coat Care: Keeping a Burlingame Doodle Mat-Free",
    metaDescription:
      "Doodle coats mat fast. How to brush a doodle properly, where mats start, and how often to book a groom, from a mobile groomer serving Burlingame.",
    excerpt: "Doodles are everywhere on Burlingame Avenue, and so are their mats. Here is how to brush a doodle so it actually works.",
    eyebrow: "Burlingame",
    publishedAt: "2026-11-02",
    photo: "apricot-doodle-bandana",
    body: [
      {
        type: "p",
        text: "Take a stroll down Burlingame Avenue or Broadway and you will meet plenty of doodles. They are friendly, popular dogs, but their coats are one of the most demanding to look after. A doodle coat can look fluffy on top while it is quietly matting right next to the skin.",
      },
      { type: "h2", text: "Why Doodle Coats Mat" },
      {
        type: "p",
        text: "Most doodles have a curly or wavy coat that keeps growing and does not shed much. The loose hair stays caught in the coat instead of falling out, and it twists into mats wherever there is friction or moisture.",
      },
      { type: "h2", text: "Where Mats Start" },
      {
        type: "list",
        items: [
          "Behind the ears",
          "Under the collar or harness",
          "In the armpits and the groin",
          "On the back of the legs and around the tail",
          "Between the toes",
        ],
      },
      { type: "h2", text: "How to Brush a Doodle Properly" },
      {
        type: "p",
        text: "Use a slicker brush, then follow with a metal comb. Work in small sections and lift the hair so you brush from the skin outward, not just over the top. If the comb glides from skin to tip, that section is done; if it snags, keep working gently. Aim for a thorough brush-out several times a week.",
      },
      { type: "h2", text: "How Often to Book" },
      {
        type: "p",
        text: "Most doodles do best with a full groom every four to six weeks. A shorter trim is easier to keep up with between appointments. If your doodle is already heavily matted, a shorter clip and a fresh start is kinder than a long, painful de-matting session.",
      },
      ...close("Burlingame"),
    ],
  },
  {
    slug: "grooming-senior-dogs-at-home-colma",
    area: "colma",
    title: "Grooming Senior Dogs: Gentle Care at Home in Colma",
    metaDescription:
      "Older dogs need gentler grooming: shorter sessions, careful nail trims and no stressful car rides. Senior dog grooming tips for Colma owners.",
    excerpt: "As dogs age, grooming matters more and gets harder. How to keep a senior dog comfortable, clean and moving well.",
    eyebrow: "Colma",
    publishedAt: "2026-11-02",
    photo: "black-and-white-shih-tzu",
    body: [
      {
        type: "p",
        text: "Colma is a small, quiet town, and plenty of the dogs in it are quiet, older companions. Senior dogs still need regular grooming, often more than ever, but stiff joints, thinner skin and less patience mean they need it done gently.",
      },
      { type: "h2", text: "Why Grooming Matters More with Age" },
      {
        type: "list",
        items: [
          "Long nails change how a dog stands and walks, which is hard on arthritic joints.",
          "Fur between the pads makes it easier to slip on smooth floors.",
          "Older dogs groom themselves less, so the coat mats and smells more easily.",
          "Regular handling is a chance to notice new lumps, sore spots or changes in the skin. Mention anything new to your vet.",
        ],
      },
      { type: "h2", text: "Making Grooming Comfortable" },
      {
        type: "p",
        text: "Keep sessions short and let your dog rest. Support them rather than asking them to stand for long. Use lukewarm water and dry thoroughly, since older dogs feel the cold more. A shorter, easy-care trim often suits a senior dog better than a style that needs a lot of brushing.",
      },
      { type: "h2", text: "Skipping the Car Ride" },
      {
        type: "p",
        text: "Getting in and out of a car, waiting in a busy salon and a long day away from home can wear out an older dog. With mobile grooming, your dog only has to walk out to the van at your door, and is back home on their own bed right after.",
      },
      ...close("Colma"),
    ],
  },
  {
    slug: "grooming-large-double-coated-dogs-hillsborough",
    area: "hillsborough",
    title: "Big Dogs, Big Coats: Grooming Large Breeds in Hillsborough",
    metaDescription:
      "Golden Retrievers, Samoyeds and other big double-coated dogs need de-shedding, not shaving. Large-breed grooming tips for Hillsborough owners.",
    excerpt: "Big double-coated dogs shed a lot and are hard to drive anywhere. How to keep the undercoat under control at home.",
    eyebrow: "Hillsborough",
    publishedAt: "2026-11-02",
    photo: "golden-retriever-standing-in-van",
    body: [
      {
        type: "p",
        text: "Hillsborough's big lots and leafy streets suit big dogs: Golden Retrievers, Samoyeds, Bernese Mountain Dogs and other large, double-coated breeds. These dogs are wonderful companions, but their coats need real work, and lifting a large dog in and out of a car for every groom is no fun for anyone.",
      },
      { type: "h2", text: "Understanding the Double Coat" },
      {
        type: "p",
        text: "A double coat has two layers: longer guard hairs on top and a soft, dense undercoat beneath. The undercoat sheds heavily, especially when the seasons change. If it is not brushed out, it packs down, holds moisture and dirt, and can mat close to the skin.",
      },
      { type: "h2", text: "At-Home Brushing for Big Dogs" },
      {
        type: "list",
        items: [
          "Use an undercoat rake to pull out loose undercoat, followed by a slicker brush for the top coat.",
          "Brush a few times a week, and every day during heavy shedding.",
          "Do not forget the trousers, the tail and behind the ears, where big coats tangle most.",
          "Brush in sections, working from the skin outward.",
        ],
      },
      { type: "h2", text: "Why Not Just Shave Them?" },
      {
        type: "p",
        text: "Shaving a double-coated dog is usually a mistake. The coat helps protect against heat and sun, and it can grow back patchy or uneven. A proper de-shedding treatment removes the dead undercoat while leaving the coat to do its job.",
      },
      { type: "h2", text: "Why Mobile Suits Large Dogs" },
      {
        type: "p",
        text: "With a mobile groom, there is no need to load a large dog into the car. Our van parks in your driveway or on your street, and your dog is groomed right there.",
      },
      ...close("Hillsborough"),
    ],
  },
  {
    slug: "beach-dog-grooming-salt-sand-pacifica",
    area: "pacifica",
    title: "After the Beach: Rinsing Salt and Sand from Pacifica Dogs",
    metaDescription:
      "Beach days leave salt, sand and damp fur in your dog's coat. How to rinse, dry and care for a beach dog's coat, paws and ears in Pacifica.",
    excerpt: "Salt water and sand are hard on skin and coat. A simple after-beach routine for Pacifica dogs, plus ears and paws.",
    eyebrow: "Pacifica",
    publishedAt: "2026-11-02",
    photo: "two-doodles-in-van-bathtub",
    body: [
      {
        type: "p",
        text: "From Rockaway Beach to Linda Mar, a walk by the ocean is one of the joys of living in Pacifica. Dogs love it too. But salt water, sand and the coast's damp, foggy air can leave a dog's coat itchy, tangled and slow to dry.",
      },
      { type: "h2", text: "Rinse After Every Beach Trip" },
      {
        type: "p",
        text: "Salt dries out skin and leaves the coat feeling coarse. A quick rinse with fresh water after the beach washes it out, along with most of the sand. You do not need a full shampoo every time: plain water and a towel go a long way.",
      },
      { type: "h2", text: "Dry Thoroughly" },
      {
        type: "list",
        items: [
          "Towel off well, then let your dog finish drying somewhere warm.",
          "Pay attention to the ears: moisture trapped in floppy ears can lead to irritation.",
          "Dry between the toes and pads, where sand and damp skin rub together.",
          "On curly or long coats, brush once dry, since damp coats tangle and mat more easily.",
        ],
      },
      { type: "h2", text: "Watch the Paws" },
      {
        type: "p",
        text: "Sand can work between the pads and cause sore spots. Check the feet after a long beach walk, and keep the fur on the paws trimmed so less sand and salt get trapped.",
      },
      { type: "h2", text: "Why a Regular Groom Helps Beach Dogs" },
      {
        type: "p",
        text: "A proper bath and blow-dry clears out salt and sand that a quick rinse misses, and a neat trim helps the coat dry faster between beach days. In the van, your dog gets a full bath in a real tub, without you having to bathe a sandy dog in your own shower.",
      },
      ...close("Pacifica"),
    ],
  },
  {
    slug: "fog-damp-coats-matting-daly-city",
    area: "daly-city",
    title: "Fog, Damp Coats and Matting: Tips for Daly City Dogs",
    metaDescription:
      "Daly City's foggy air keeps coats damp, and damp coats mat. How to dry, brush and protect your dog's coat in a foggy neighborhood.",
    excerpt: "Daly City is famous for its fog, and fog is hard on curly and long coats. How to stop damp fur turning into mats.",
    eyebrow: "Daly City",
    publishedAt: "2026-11-02",
    photo: "apricot-poodle-curly-trim",
    body: [
      {
        type: "p",
        text: "Daly City is well known for its fog. It rolls in off the ocean and settles over Westlake and Serramonte for days at a time. For dogs with curly or long coats, that constant damp air can quietly cause one of the most common grooming problems: matting.",
      },
      { type: "h2", text: "Why Damp Coats Mat" },
      {
        type: "p",
        text: "Moisture makes hair swell and cling together. Add friction from a collar, a harness or lying down, and loose hair twists into knots that tighten as they dry. In a foggy neighborhood, a coat can stay slightly damp much of the day without looking wet.",
      },
      { type: "h2", text: "Simple Habits That Help" },
      {
        type: "list",
        items: [
          "Towel your dog after foggy walks, not just rainy ones.",
          "Brush once the coat is fully dry, working from the skin out.",
          "Check friction spots often: behind the ears, under the collar or harness, and the armpits.",
          "Take the harness off at home so the coat underneath can breathe.",
          "Keep the coat a little shorter through the foggiest months, so it dries faster.",
        ],
      },
      { type: "h2", text: "Watch for Damp Skin" },
      {
        type: "p",
        text: "Skin that stays damp under a thick coat can become irritated or develop hot spots. If you notice a red, moist or smelly patch, or your dog keeps licking one spot, check with your vet.",
      },
      { type: "h2", text: "Regular Grooms Keep Mats Away" },
      {
        type: "p",
        text: "For curly breeds and doodles, a full groom every four to six weeks keeps the coat at a length you can manage, and a thorough blow-dry in the van means your dog goes back inside completely dry.",
      },
      ...close("Daly City"),
    ],
  },
  {
    slug: "should-you-shave-your-dog-for-summer-san-mateo",
    area: "san-mateo",
    title: "Should You Shave Your Dog for Summer? Advice for San Mateo",
    metaDescription:
      "Shaving a double-coated dog for summer usually backfires. Which coats can be trimmed short, which should be de-shedded instead, and heat tips.",
    excerpt: "Warm days tempt owners to shave their dogs. For many breeds that is the wrong move. Here is what to do instead.",
    eyebrow: "San Mateo",
    publishedAt: "2026-11-02",
    photo: "white-fluffy-dog-sitting",
    body: [
      {
        type: "p",
        text: "On the Bay side of the hills, San Mateo often gets warmer, sunnier days than the foggy coast. When the heat arrives, many owners ask us to shave their dog down to keep them cool. For some dogs a short trim is great. For others, shaving can do more harm than good.",
      },
      { type: "h2", text: "Double-Coated Dogs: De-Shed, Do Not Shave" },
      {
        type: "p",
        text: "Huskies, Samoyeds, Golden Retrievers, Pomeranians and other double-coated breeds have a dense undercoat beneath their outer coat. Together, the layers help shield the skin from sun and heat. Shaving removes that protection, can leave the skin exposed to sunburn, and the coat may grow back patchy. Removing the loose undercoat with a de-shedding treatment lets air reach the skin while keeping the coat intact.",
      },
      { type: "h2", text: "Single Coats: A Shorter Trim Is Fine" },
      {
        type: "p",
        text: "Poodles, doodles, Bichons, Shih Tzus and other dogs with continuously growing hair can happily wear a shorter summer cut. It keeps them cooler, dries faster after a swim and is easier to keep tangle-free.",
      },
      { type: "h2", text: "Keeping Any Dog Cool" },
      {
        type: "list",
        items: [
          "Walk early or late in the day, when it is cooler.",
          "Test pavement with the back of your hand: if it is too hot to hold there, it is too hot for paws.",
          "Always have water and shade available.",
          "Never leave a dog in a parked car, even for a few minutes.",
          "Watch for heavy panting, drooling or weakness, and call your vet if you are worried.",
        ],
      },
      ...close("San Mateo"),
    ],
  },
  {
    slug: "paw-and-nail-care-foster-city",
    area: "foster-city",
    title: "Paw and Nail Care for Foster City's Walking Dogs",
    metaDescription:
      "Daily walks on paved paths wear paws and nails differently. How to check paws, when to trim nails and why paw fur matters, for Foster City dogs.",
    excerpt: "Lagoon loops and Bay Trail walks are great for dogs. Here is how to keep the paws doing all that walking healthy.",
    eyebrow: "Foster City",
    publishedAt: "2026-11-02",
    photo: "pomeranian-with-grooming-shears",
    body: [
      {
        type: "p",
        text: "Foster City is made for walking dogs, with paths that loop around the lagoons and run along the Bay shoreline. All those miles are great exercise, but they put a lot of wear on the part of your dog that does the work: the paws.",
      },
      { type: "h2", text: "Nails: Shorter Is Better" },
      {
        type: "p",
        text: "Many owners assume walking on pavement keeps nails short, but most dogs still need regular trims, and the dewclaws never touch the ground at all. Long nails push the toes up and change how a dog stands. If you can hear clicking on a hard floor, the nails are too long. Most dogs need a trim every three to four weeks.",
      },
      { type: "h2", text: "Check the Pads" },
      {
        type: "list",
        items: [
          "Look for cracks, cuts or dry, rough patches on the pads.",
          "Check between the toes for redness, grass seeds or debris.",
          "Notice any limping or licking at one foot, and see your vet if it continues.",
          "On hot days, test the pavement with your hand before a long walk.",
        ],
      },
      { type: "h2", text: "Trim the Paw Fur" },
      {
        type: "p",
        text: "Fur growing between and over the pads reduces grip on smooth floors, traps moisture and gives grass seeds somewhere to hide. Keeping it trimmed level with the pads is a small job that makes a big difference, especially for long-haired and curly breeds.",
      },
      { type: "h2", text: "Making Nail Trims Easier" },
      {
        type: "p",
        text: "If your dog dislikes having their feet handled, practice touching and holding the paws for a few seconds at a time, with treats, between appointments. Nail trimming is one of the services you can choose when you book.",
      },
      ...close("Foster City"),
    ],
  },
  {
    slug: "cat-grooming-at-home-san-francisco",
    area: "san-francisco",
    relatedService: "cat-grooming",
    title: "Cat Grooming at Home: A Guide for San Francisco Cat Owners",
    seoTitle: "Cat Grooming at Home in San Francisco | Sky Pet Grooming",
    metaDescription:
      "Mobile cat grooming at home in San Francisco's Sunset, Parkside, West Portal and Excelsior: cat grooms and baths at your door, plus brushing and mat tips.",
    excerpt: "Cats groom themselves, but many still need help. Brushing, mats, nails, and why skipping the carrier makes it easier.",
    eyebrow: "San Francisco",
    publishedAt: "2026-11-02",
    photo: "two-fluffy-cats-after-grooming",
    body: [
      {
        type: "p",
        text: "In the Sunset, Parkside, West Portal and across the southern and western neighborhoods, plenty of San Francisco homes have a cat in charge. Cats are famously good at grooming themselves, but long-haired and older cats often need help, and very few cats enjoy a trip across the city in a carrier.",
      },
      { type: "h2", text: "Which Cats Need Grooming Help" },
      {
        type: "list",
        items: [
          "Long-haired breeds such as Persians, Maine Coons, Ragdolls and Siberians, whose coats tangle easily.",
          "Older cats, who often groom themselves less thoroughly.",
          "Overweight cats, who struggle to reach their back and hindquarters.",
          "Cats who shed heavily, to cut down on hairballs.",
        ],
      },
      { type: "h2", text: "Brushing a Cat" },
      {
        type: "p",
        text: "Keep sessions short and stop before your cat gets annoyed. Use a wide-toothed comb or a soft slicker brush, and focus on the belly, armpits, behind the ears and the back of the legs, where mats form first. A few minutes a few times a week is better than one long session.",
      },
      { type: "h2", text: "Do Not Cut Mats with Scissors" },
      {
        type: "p",
        text: "Cat skin is thin and stretches into the mat, so it is very easy to cut the skin by accident. Small tangles can be teased out with a comb. Larger or tight mats are best clipped out by a groomer.",
      },
      { type: "h2", text: "Why Mobile Grooming Suits Cats" },
      {
        type: "p",
        text: "For most cats, the car ride and a noisy salon full of barking dogs are the most stressful part of grooming. With mobile grooming, there is no long drive across the city: the van parks at your door and your cat is home again right after.",
      },
      { type: "h2", text: "Booking a Cat Groomer in San Francisco" },
      {
        type: "p",
        text: "Sky Pet Grooming grooms cats at home in San Francisco's southern and western neighborhoods: the Sunset, Parkside, Lakeshore, West Portal, St. Francis Wood, Ingleside, Glen Park and the Excelsior. The van comes up I-280 or Skyline Boulevard from our San Bruno base and parks at your door. For a cat, you can book:",
      },
      {
        type: "list",
        items: [
          "Cat grooming, or a bath-only cat bath.",
          "Detangling as an add-on, to work knots and tangles out of the coat.",
          "A nail trim on its own, with no bath or groom needed.",
        ],
      },
      {
        type: "p",
        text: `If you live elsewhere in the city, call ${PHONE} and we'll tell you whether we can reach you.`,
      },
      ...close("San Francisco"),
    ],
  },
];

// Service guides first, then one post per area.
export const blogPosts: BlogPost[] = [...servicePosts, ...areaPosts];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function postForArea(areaKey: string): BlogPost | undefined {
  return blogPosts.find((p) => p.area === areaKey);
}

export function postForService(key: ServiceKey): BlogPost | undefined {
  return blogPosts.find((p) => p.service === key);
}

// Area posts written about one service (relatedService), shown on that
// service page under its guide.
export function areaPostsForService(key: ServiceKey): BlogPost[] {
  return blogPosts.filter((p) => p.relatedService === key);
}

export function formatBlogDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
