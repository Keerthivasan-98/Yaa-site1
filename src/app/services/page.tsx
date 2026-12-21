import { ArrowRight, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getMedia, type MediaSlot } from "@/lib/content/media";
import { services } from "@/lib/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, serviceSchema, webPageSchema } from "@/lib/seo/schema";

const title = "Software Development Services in India";
const description =
  "Software development services from Yaa Creations: custom software, mobile apps, web applications, UI/UX design, AI/ML, maintenance and staff augmentation.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/services",
  keywords: [
    "software development services",
    "software development services in India",
    "custom software development company",
    "mobile app development company",
    "web application development company",
    "AI ML development services",
    "IT staff augmentation services",
  ],
});

const tintBgs = [
  "bg-[#dce8ff]",
  "bg-[#e2f7f0]",
  "bg-[#e3f3ff]",
  "bg-[#fff0ed]",
  "bg-[#fff6dc]",
  "bg-[#f0ecff]",
  "bg-[#e0f2fe]",
];

/** Unique alternating left/right editorial showcase rows with oversized index numbers. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/services", name: title, description, type: "CollectionPage" }),
          ...services.map(serviceSchema),
        )}
      />
      <PageHeader title="Software Development Services" crumbs={[{ name: "Services", path: "/services" }]}>
        <p>
          Yaa Creations offers seven software development services, from custom software, web and mobile apps and UI/UX
          design to AI/ML development, maintenance and staff augmentation — delivered by our 26-person team across 7 countries.
        </p>
      </PageHeader>

      <Container className="space-y-8 pb-16">
        {services.map((s, i) => {
          const media = getMedia(s.slug as MediaSlot);
          const flipped = i % 2 === 1;
          const tint = tintBgs[i % tintBgs.length];
          return (
            <article
              key={s.slug}
              data-reveal
              className="clay-card grid items-center gap-6 overflow-hidden rounded-[2.5rem] p-3 sm:p-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10"
            >
              {/* Alternating 3D Visual Side */}
              <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] ${tint} ${flipped ? "lg:order-last" : ""}`}>
                {media ? (
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="grid size-24 place-items-center rounded-3xl bg-linear-to-br from-brand-500 to-accent-400 text-white shadow-xl">
                      <Globe className="size-12" />
                    </div>
                  </div>
                )}
                <span className="clay-pill absolute left-4 top-4 rounded-full px-3.5 py-1 font-display text-xs font-extrabold text-brand-700">
                  {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                </span>
              </div>

              {/* Editorial Copy Side */}
              <div className="relative px-4 pb-5 lg:py-6">
                <span
                  aria-hidden
                  className="pointer-events-none select-none font-display text-6xl font-extrabold leading-none text-brand-600/12 sm:text-7xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="-mt-4 text-2xl font-extrabold leading-tight text-ink sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/75">{s.description}</p>
                <div className="mt-6">
                  <Link
                    href={`/services/${s.slug}`}
                    className="clay-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
                  >
                    Explore {s.title}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </Container>
    </>
  );
}
