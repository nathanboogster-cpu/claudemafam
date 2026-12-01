import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, resourcePath } from "@/lib/site-data";
import { resources } from "@/lib/resources-data";
import { blogPosts } from "@/lib/blog-posts";
import { BlogCard } from "@/components/BlogCard";
import { SecondaryCTA } from "@/components/CTAButton";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section, SectionHeading } from "@/components/Section";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRightIcon } from "@/components/icons";

// SEARCH INTENT
//   Primary:          navigational / hub. Not built to rank on its own.
//   Business purpose: route readers from the guides up to the commercial
//                     pages, and make the library's small size a deliberate,
//                     stated position rather than something to apologise for.
export const metadata: Metadata = pageMetadata({
  title: "Dog Grooming Marketing Resources",
  description:
    "Guides and articles for dog grooming businesses: how to rank on Google, what our grooming websites are made of, and how to get more appointments.",
  path: PATHS.resources,
});

const breadcrumbs = [
  { name: "Home", href: PATHS.home },
  { name: "Resources", href: PATHS.resources },
];

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs.map((b) => ({ name: b.name, url: b.href })))} />

      <Breadcrumbs items={breadcrumbs.map((b) => ({ name: b.name, href: b.href }))} />

      <PageHero
        eyebrow="Resources"
        title="Three guides,"
        accent="and the questions groomers ask."
        intro={
          <>
            Two long guides you can work through yourself, and a blog of short answers to the questions
            grooming business owners ask us. Everything here comes from work we have done.
          </>
        }
        location="resources_hero"
        secondary={{ href: PATHS.blog, label: "Read the blog" }}
      />

      <Section width="narrow" className="py-12" labelledBy="library">
        <SectionHeading eyebrow="The library" id="library" title="What's here" />
        <ul className="mt-8 space-y-5">
          {resources.map((r) => (
            <li key={r.slug}>
              <Link
                href={resourcePath(r.slug)}
                className="group block rounded-2xl border border-tf-border bg-tf-card p-6 transition-colors hover:border-tf-brown focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tf-brown-dark sm:p-7"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-tf-ink-soft">
                  <span className="rounded-full bg-tf-brown-wash px-2.5 py-1 font-semibold text-tf-brown-darker">
                    {r.kind}
                  </span>
                  <span>{r.readingTime}</span>
                </div>
                <h3 className="mt-3 font-tf-display text-xl font-bold text-tf-ink sm:text-2xl">{r.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-tf-ink-soft">{r.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tf-brown-dark">
                  Read it
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section width="narrow" className="pb-4" labelledBy="done-for-you">
        <SectionHeading
          eyebrow="Or have it done"
          id="done-for-you"
          title="Rather not do it yourself?"
          intro="Each guide has a page for the same work done for you, as part of one monthly service."
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            { href: PATHS.marketing, label: "Dog grooming marketing", note: "The whole picture, and what to fix first." },
            { href: PATHS.seo, label: "SEO for dog groomers", note: "The map, the search results, and the monthly work." },
            { href: PATHS.websiteDesign, label: "Websites for dog groomers", note: "A page per service and per town." },
            { href: PATHS.gbp, label: "Google Business Profile for dog groomers", note: "Categories, services, areas, photos." },
            { href: PATHS.reviews, label: "More Google reviews for a grooming business", note: "How we ask, and what we never do." },
            { href: PATHS.leadGeneration, label: "Dog grooming lead generation", note: "From a search to a booked appointment." },
          ].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="tf-glow tf-lift block h-full rounded-xl border border-tf-border bg-tf-card p-5 hover:border-tf-brown"
              >
                <span className="font-semibold text-tf-ink underline decoration-tf-border underline-offset-4">{l.label}</span>
                <span className="mt-1 block text-sm text-tf-ink-soft">{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-12" labelledBy="from-the-blog">
        <SectionHeading eyebrow="From the blog" id="from-the-blog" title="Short answers," accent="one question each." />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <SecondaryCTA href={PATHS.blog} label={`All ${blogPosts.length} articles`} location="resources_blog" variant="quiet" />
        </div>
      </Section>

      <Section className="py-12">
        <CtaBand location="resources_footer" />
      </Section>
    </>
  );
}
