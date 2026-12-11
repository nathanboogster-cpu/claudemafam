import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, blogPostingSchema } from "@/lib/schema";
import { blogPosts, getPost } from "@/lib/blog-data";
import { photo } from "@/lib/photos";
import { PATHS, blogPostPath, business, getService, servicePath } from "@/lib/site-data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingBand } from "@/components/ClosingBand";
import { CtaPair } from "@/components/Cta";
import { ArrowIcon, PawIcon } from "@/components/icons";
import { Pic } from "@/components/Pic";
import { PostCard, formatDate } from "@/components/RelatedArticles";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.description,
    path: blogPostPath(post.slug),
    image: photo(post.photo).src,
    imageAlt: photo(post.photo).alt,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = blogPostPath(post.slug);
  const related = post.relatedServiceSlugs.map((s) => getService(s)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={blogPostingSchema({
          path,
          headline: post.title,
          description: post.description,
          image: photo(post.photo),
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          about: related[0]?.name,
        })}
      />
      <article>
        <header className="bg-gradient-to-b from-sky to-cream">
          <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
            <Breadcrumbs
              items={[
                { name: "Blog", path: PATHS.blog },
                { name: post.title, path },
              ]}
            />
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] text-ink sm:text-5xl">{post.title}</h1>
            <div className="bone-rule mt-5" aria-hidden />
            <p className="mt-5 text-ink-soft">
              By {business.name}, Lakeland, FL · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              {post.updatedAt && post.updatedAt !== post.publishedAt && (
                <>
                  {" "}
                  · Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </>
              )}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
          <Pic slug={post.photo} aspect="wide" eager sizes="(max-width: 768px) 100vw, 768px" className="shadow-lg shadow-navy/10" />

          <aside aria-label="Short answer" className="relative mt-10 overflow-hidden rounded-3xl border-2 border-denim/15 bg-paper p-6 sm:p-8">
            <PawIcon className="absolute -right-5 -top-5 h-28 w-28 rotate-12 text-sky" />
            <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-denim">Short answer</p>
            <h2 className="relative mt-2 text-2xl font-semibold text-ink">{post.question}</h2>
            <p className="relative mt-3 text-lg text-ink-soft">{post.shortAnswer}</p>
          </aside>

          <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-soft">
            {post.blocks.map((block, i) => {
              if (block.type === "h2")
                return (
                  <h2 key={i} className="pt-6 text-3xl font-semibold leading-tight text-ink">
                    {block.text}
                  </h2>
                );
              if (block.type === "list")
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6 marker:text-amber-deep">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              if (block.type === "callout")
                return (
                  <p key={i} className="rounded-2xl border-l-4 border-amber bg-sky p-5 font-semibold text-ink">
                    {block.text}
                  </p>
                );
              return <p key={i}>{block.text}</p>;
            })}
          </div>

          {related.length > 0 && (
            <div className="mt-12 rounded-3xl bg-denim p-6 text-white sm:p-8">
              <h2 className="text-2xl font-semibold">Book it at Happy Paws Pet Spa</h2>
              <ul className="mt-4 space-y-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={servicePath(s.slug)} className="inline-flex items-center gap-2 font-bold text-white underline decoration-amber decoration-2 underline-offset-4">
                      {s.h1} <ArrowIcon />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={PATHS.pricing} className="inline-flex items-center gap-2 font-bold text-white underline decoration-amber decoration-2 underline-offset-4">
                    Grooming prices <ArrowIcon />
                  </Link>
                </li>
              </ul>
              <CtaPair location={`blog_${post.slug.replace(/-/g, "_")}`} onDark className="mt-6" />
            </div>
          )}

          <p className="mt-8 text-ink-soft">
            <Link href={PATHS.blog} className={link}>All grooming guides</Link>
          </p>
        </div>
      </article>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-semibold text-ink">More grooming guides</h2>
          <div className="bone-rule mt-4" aria-hidden />
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand title="Ready to book?" location={`blog_${post.slug.replace(/-/g, "_")}_closing`} />
    </>
  );
}
