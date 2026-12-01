import Link from "next/link";
import { getPost, blogPath } from "@/lib/blog-posts";
import { Section } from "./Section";
import { ArrowRightIcon } from "./icons";

// The link back. Every blog post links up to the service page that owns its
// subject; this is that service page linking down to the posts, with the
// post's own title as the anchor text. `slugs` are posts in lib/blog/posts.
export function FromTheBlog({ slugs, id }: { slugs: string[]; id: string }) {
  const posts = slugs.map((s) => getPost(s)).filter((p) => p !== undefined);
  if (!posts.length) return null;
  return (
    <Section width="narrow" className="py-12" labelledBy={id}>
      <h2 id={id} className="font-tf-display text-xl font-bold text-tf-ink">
        Do-it-yourself guides on this
      </h2>
      <ul className="mt-5 divide-y divide-tf-border rounded-2xl border border-tf-border bg-tf-card">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={blogPath(p.slug)} className="group flex items-start justify-between gap-4 px-5 py-4 hover:bg-tf-brown-wash">
              <span>
                <span className="font-semibold text-tf-ink underline decoration-tf-border underline-offset-4">{p.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-tf-ink-soft">{p.excerpt}</span>
              </span>
              <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-tf-brown-dark transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
