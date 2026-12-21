import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionBlocks } from "@/components/content/Blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnswerBox } from "@/components/ui/AnswerBox";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { getMedia, type MediaSlot } from "@/lib/content/media";
import { absoluteUrl } from "@/config/site";
import { getService, services } from "@/lib/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, serviceSchema, webPageSchema } from "@/lib/seo/schema";

export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    path: `/services/${slug}`,
  });
}

/** Split sticky sidebar layout for individual service pages. */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const media = getMedia(slug as MediaSlot);

  return (
    <>
      <JsonLd
        data={graph(
          {
            ...webPageSchema({ path: `/services/${slug}`, name: service.seo.title, description: service.seo.description }),
            mainEntity: { "@id": `${absoluteUrl(`/services/${slug}`)}#service` },
            // Marks the H1 and the quick answer as the passage voice assistants should read out.
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".answer-box"] },
          },
          serviceSchema(service),
        )}
      />
      <PageHeader
        title={service.seo.h1}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.page.title, path: `/services/${service.slug}` },
        ]}
      />
      <Container className="grid gap-10 pb-16 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        {/* Sticky Left Navigation & 3D Preview Card */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          {media && (
            <div className="clay-card overflow-hidden rounded-[2rem] p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e6f0fc]">
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="clay-card rounded-[2rem] p-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-brand-700">All Services</h2>
            <ul className="mt-3 space-y-1.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className={`block rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                      s.slug === slug
                        ? "bg-brand-600 text-white shadow-sm"
                        : "text-ink/75 hover:bg-brand-50 hover:text-brand-700"
                    }`}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="clay-btn-warm mt-5 flex h-11 items-center justify-center rounded-full text-sm font-extrabold">
              Request a Quote
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="min-w-0">
          {/* AEO: a direct 40 to 60 word answer first, then the detail. */}
          <div className="[&_.answer-box]:mt-0 [&_.answer-box]:mb-12">
            <AnswerBox label={`${service.seo.h1} at a glance`}>{service.seo.answer}</AnswerBox>
          </div>
          <SectionBlocks blocks={service.page.blocks} />
          <FaqList faqs={service.seo.faqs} heading={`${service.seo.h1}: frequently asked questions`} />
        </div>
      </Container>
    </>
  );
}
