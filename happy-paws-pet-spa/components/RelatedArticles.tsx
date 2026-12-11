import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog-data";
import { photo as getPhoto } from "@/lib/photos";
import { blogPostPath } from "@/lib/site-data";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function PostCard({ post }: { post: BlogPost }) {
  const ph = getPhoto(post.photo);
  return (
    <Link href={blogPostPath(post.slug)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-sky">
        <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-ink-soft">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
        <h3 className="mt-1 text-xl font-semibold leading-snug text-ink group-hover:text-denim">{post.title}</h3>
        <p className="mt-2 flex-1 text-ink-soft">{post.description}</p>
      </div>
    </Link>
  );
}

// Posts that support a service page, listed on that page, so every post has
// a link from the page it helps and no post is an orphan.
export function RelatedArticles({ posts, title = "From our blog" }: { posts: BlogPost[]; title?: string }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="related-articles" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h2 id="related-articles" className="text-3xl font-semibold text-ink">{title}</h2>
      <div className="bone-rule mt-4" aria-hidden />
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((p) => (
          <li key={p.slug}>
            <PostCard post={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export { formatDate };
