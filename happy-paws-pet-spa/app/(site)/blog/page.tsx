import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/lib/schema";
import { blogPosts } from "@/lib/blog-data";
import { PATHS, blogPostPath, business, canonicalUrl } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { PageHero } from "@/components/PageHero";
import { PostCard } from "@/components/RelatedArticles";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Tips for Lakeland Owners",
  description:
    "Plain answers from a Lakeland, FL grooming salon: what grooming costs, how often to groom a doodle, cat lion cuts, puppy first grooms and matted coats.",
  path: PATHS.blog,
});

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${business.name} grooming guides`,
          url: canonicalUrl(PATHS.blog),
          publisher: { "@id": `${canonicalUrl("/")}#business` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: canonicalUrl(blogPostPath(p.slug)), datePublished: p.publishedAt })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Blog", path: PATHS.blog }]}
        eyebrow="Grooming guides"
        title="Dog & Cat Grooming Tips for Lakeland Owners"
        sub="Short, plain answers to the questions we hear at the front desk."
        location="blog"
        cta={false}
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="sr-only">All guides</h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug} className="reveal">
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>
      <ClosingBand title="Have a question we haven't covered?" text={`Call ${business.phoneDisplay} or text ${business.textDisplay} and ask. If it comes up a lot, we'll write it up here.`} location="blog_closing" />
    </>
  );
}
