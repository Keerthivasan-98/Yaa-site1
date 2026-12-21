import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProseBlocks } from "@/components/content/Blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPost, posts } from "@/lib/content/posts";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleSchema, graph } from "@/lib/seo/schema";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

// Prerender every post at build time (required to be non-empty with cacheComponents).
// The whole page depends on the slug (title, content, metadata), so there is no shared shell to prefetch:
// let navigations wait for the prerendered page. See node_modules/next/dist/docs/messages/instant-shell-url-data.md
export const instant = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image.src,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.author.name],
  });
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

/** Blog post: exact text from the old WordPress post. */
export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <JsonLd data={graph(articleSchema(post))} />

      <PageHeader
        title={post.title}
       
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      >
        {/* Visible author and date: E-E-A-T and freshness signals. */}
        <p className="text-sm font-medium text-ink/70">
          By{" "}
          <Link href={post.author.url} rel="author" className="underline">
            {post.author.name}
          </Link>{" "}
          · Published: <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
      </PageHeader>
      <Container className="py-12">

      <Image
        src={post.image.src}
        alt={post.title}
        width={post.image.width}
        height={post.image.height}
        priority
        sizes="(min-width: 768px) 768px, 100vw"
        className="mb-10 w-full max-w-3xl rounded-3xl shadow-xl shadow-brand-900/10"
      />

      <ProseBlocks blocks={post.blocks} />

      {related.length > 0 && (
        <aside className="mt-12 max-w-3xl border-t border-ink/10 pt-6">
          <h2 className="mb-3 text-lg font-semibold">More from the blog</h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}`} className="hover:underline">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      </Container>
    </article>
  );
}
