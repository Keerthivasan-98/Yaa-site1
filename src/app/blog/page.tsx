import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { absoluteUrl } from "@/config/site";
import { posts } from "@/lib/content/posts";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageSchema } from "@/lib/seo/schema";

const title = "Software Development Blog & Insights";
const description =
  "Software development blog from Yaa Creations: healthcare software, UX/UI design ROI, mobile-first banking, retail omnichannel and staff augmentation.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/blog",
  keywords: ["software development blog", "healthcare software development", "UX/UI design ROI", "mobile banking app trends", "staff augmentation guide"],
});

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

/** Unique magazine layout: full-width featured story + staggered horizontal/vertical article grid. */
export default function BlogIndexPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <JsonLd
        data={graph({
          ...webPageSchema({ path: "/blog", name: title, description, type: "CollectionPage" }),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/blog/${p.slug}`),
              name: p.title,
            })),
          },
        })}
      />
      <PageHeader title="Insights & Stories" crumbs={[{ name: "Blog", path: "/blog" }]}>
        <p>Engineering guides, healthcare tech trends, UI/UX lessons, and updates from our Rasipuram team.</p>
      </PageHeader>

      <Container className="space-y-8 pb-16">
        {/* Featured Full-Width Story Card */}
        {featured && (
          <article className="clay-card group grid items-center gap-6 overflow-hidden rounded-[2.5rem] p-3 sm:p-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
              <Image
                src={featured.image.src}
                alt=""
                width={featured.image.width}
                height={featured.image.height}
                priority
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="clay-pill absolute left-4 top-4 rounded-full px-3.5 py-1 text-xs font-extrabold text-brand-700">
                Featured Article
              </span>
            </div>
            <div className="px-4 pb-5 lg:py-4">
              <p className="text-xs font-bold uppercase tracking-wider text-mango-500">
                {featured.author.name} · <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
              </p>
              <h2 className="mt-2.5 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                <Link href={`/blog/${featured.slug}`} className="hover:text-brand-600">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink/70">{featured.description}</p>
              <Link
                href={`/blog/${featured.slug}`}
                className="clay-btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
              >
                Read Article
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>
        )}

        {/* Remaining Posts Editorial Grid */}
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug} data-reveal>
              <article className="clay-card group flex h-full flex-col overflow-hidden rounded-[2rem] p-2.5 transition duration-300 hover:-translate-y-1">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={p.image.src}
                    alt=""
                    width={p.image.width}
                    height={p.image.height}
                    sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                    className="aspect-3/2 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink/50">
                    <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
                  </p>
                  <h2 className="mt-2 text-lg font-extrabold leading-snug text-ink">
                    <Link href={`/blog/${p.slug}`} className="hover:text-brand-600">
                      {p.title}
                    </Link>
                  </h2>
                  <Link href={`/blog/${p.slug}`} className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:underline">
                    Read More →<span className="sr-only">: {p.title}</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
