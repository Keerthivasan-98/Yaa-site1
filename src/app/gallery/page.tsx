import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { absoluteUrl } from "@/config/site";
import { galleryCategories, photos } from "@/lib/content/gallery";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageSchema } from "@/lib/seo/schema";

const title = "Team & Office Photo Gallery";
const description =
  "Life at Yaa Creations: New Year and Pongal celebrations, team outings, birthday celebrations, project updates and the YaaConnect launch.";

export const metadata = buildMetadata({ title, description, path: "/gallery", image: photos[20]?.src });

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={graph({
          ...webPageSchema({ path: "/gallery", name: title, description, type: "CollectionPage" }),
          mainEntity: {
            "@type": "ImageGallery",
            image: photos.map((p) => ({
              "@type": "ImageObject",
              contentUrl: absoluteUrl(p.src),
              ...(p.caption && { caption: p.caption }),
            })),
          },
        })}
      />
      <PageHeader title="Life at Yaa Creations" crumbs={[{ name: "Gallery", path: "/gallery" }]}>
        <p>Moments, launches, celebrations, and milestones with our 26-member team in Rasipuram.</p>
      </PageHeader>
      <Container className="pb-16">
        <div className="clay-card rounded-[2.5rem] p-5 sm:p-8">
          <GalleryGrid photos={photos} categories={galleryCategories} />
        </div>
      </Container>
    </>
  );
}
