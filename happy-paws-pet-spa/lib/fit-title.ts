// Keeps a page <title> within about 60 characters, the length Google shows
// before it cuts a title off. It never rewrites the page's own words. It
// tries the title with the full brand, then with the short brand, then on
// its own. A title that is still too long is cut at a natural break (a
// bracket, a colon or a dash) if it has one, and otherwise left whole.
export function fitTitle(title: string, brands: string[], max = 60): string {
  const withBrand = (t: string) => brands.map((b) => `${t} | ${b}`).find((c) => c.length <= max);
  const branded = withBrand(title);
  if (branded) return branded;
  if (title.length <= max) return title;
  for (const sep of [" (", ": ", " — ", " – "]) {
    const i = title.indexOf(sep);
    if (i > 15) {
      const short = title.slice(0, i).trim();
      if (short.length <= max) return withBrand(short) ?? short;
    }
  }
  return title;
}
