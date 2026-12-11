// Every photo on the site is a real pet groomed at Happy Paws Pet Spa, sent
// by Laura with her onboarding form (2026-12-07). Files are 1280px WebP with
// camera and location data stripped. Alt text says what is in the photo;
// breeds are named only where the photo makes them plain.
export type Photo = { slug: string; src: string; alt: string; w: number; h: number; tags: ("dog" | "cat" | "doodle" | "small" | "team" | "puppy")[] };

const p = (slug: string, w: number, h: number, alt: string, tags: Photo["tags"]): Photo => ({
  slug,
  src: `/photos/${slug}.webp`,
  alt,
  w,
  h,
  tags,
});

export const photoList: Photo[] = [
  p("yorkie-cut-pink-bow", 960, 1280, "Yorkie with a fresh cut and a pink bow on the grooming table at Happy Paws Pet Spa in Lakeland", ["dog", "small"]),
  p("white-doodle-teddy-bear-cut", 960, 1280, "White doodle with a round teddy bear face and an orange bandana after a groom at Happy Paws Pet Spa", ["dog", "doodle"]),
  p("white-persian-cat-groomed", 1280, 960, "White Persian cat with a brushed-out coat on the grooming table at Happy Paws Pet Spa in Lakeland", ["cat"]),
  p("shih-tzu-daisy-bandana", 1280, 960, "Shih Tzu with a rounded face trim and a daisy bandana after grooming at Happy Paws Pet Spa", ["dog", "small"]),
  p("groomer-golden-retriever", 960, 1280, "A Happy Paws Pet Spa groomer trimming the ear of a golden retriever on the grooming table", ["dog", "team"]),
  p("tuxedo-cat-dragon-cut", 1280, 960, "Black and white cat with a short body cut and a spiked dragon ridge along the back", ["cat"]),
  p("westie-smiling-bandana", 960, 1280, "Smiling West Highland terrier in a purple gingham bandana on the grooming table at Happy Paws Pet Spa", ["dog", "small"]),
  p("poodle-topknot-long-ears", 960, 1280, "Cream poodle with a rounded topknot and long brushed ears after a scissored groom", ["dog", "doodle"]),
  p("pomeranian-teddy-bear-trim", 960, 1280, "Orange Pomeranian with a rounded teddy bear trim and a plaid bandana", ["dog", "small"]),
  p("long-haired-cat-after-groom", 1280, 960, "Long-haired cream and grey cat relaxing on the grooming table after a bath and brush-out", ["cat"]),
  p("groomer-scissoring-poodle-mix", 960, 1280, "A Happy Paws Pet Spa groomer scissoring the coat of an apricot poodle mix", ["dog", "doodle", "team"]),
  p("shih-tzu-puppy-topknot-bow", 960, 1280, "Small Shih Tzu with a topknot and a red bow standing on the counter at Happy Paws Pet Spa", ["dog", "small", "puppy"]),
  p("apricot-doodle-round-face", 960, 1280, "Apricot doodle with a round scissored face smiling on the grooming table", ["dog", "doodle"]),
  p("tricolor-doodle-puppy-groom", 960, 1280, "Black, white and tan doodle puppy sitting on the grooming table after a groom at Happy Paws Pet Spa", ["dog", "doodle", "puppy"]),
  p("parti-yorkie-bow-tie", 960, 1280, "Small black and white terrier with a trimmed face and a colorful bow tie after grooming", ["dog", "small"]),
  p("shih-tzu-teddy-bear-face", 960, 1280, "Cream Shih Tzu with a round teddy bear face trim sitting on the grooming table", ["dog", "small", "puppy"]),
  p("apricot-poodle-mix-bow-tie", 1280, 960, "Apricot poodle mix with fluffy ears and a green bow tie after a groom", ["dog", "doodle", "small"]),
  p("pomeranian-mix-flag-bandana", 960, 1280, "Tan Pomeranian mix with a short body trim wearing a stars and stripes bandana", ["dog", "small"]),
  p("white-long-coat-dog-rainbow-bows", 960, 1280, "White long-coated dog with a brushed-out beard and rainbow bows after a groom at Happy Paws Pet Spa", ["dog", "small"]),
  p("groomer-finishing-small-white-dog", 1280, 960, "A Happy Paws Pet Spa groomer finishing a small white dog with a topknot on the grooming table", ["dog", "small", "team"]),
];

const bySlug = new Map(photoList.map((ph) => [ph.slug, ph]));

export function photo(slug: string): Photo {
  const found = bySlug.get(slug);
  if (!found) throw new Error(`Unknown photo: ${slug}`);
  return found;
}
