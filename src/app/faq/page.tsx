import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqs } from "@/lib/content/faqs";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageSchema } from "@/lib/seo/schema";

const title = "FAQ: Custom Software Development Questions";
const description =
  "Answers about Yaa Creations: custom software development services, AI/ML, technologies, products, founder, offices in Chennai and Rasipuram, and how to start.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/faq",
  keywords: ["Yaa Creations FAQ", "custom software development questions", "software company in Namakkal", "who founded Yaa Creations"],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: "/faq", name: title, description }))} />
      <PageHeader title="Frequently Asked Questions" crumbs={[{ name: "FAQ", path: "/faq" }]}>
        <p>{description}</p>
      </PageHeader>

      <Container className="grid gap-10 pb-16 lg:grid-cols-[0.38fr_0.62fr] lg:items-start">
        <aside className="clay-card rounded-[2.25rem] p-5 lg:sticky lg:top-24">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem] bg-[#dcebfb]">
            <Image
              src="/media/cartoon/ai-engineering.jpg"
              alt="Friendly 3D AI robot assistant helping with questions"
              fill
              sizes="(min-width: 1024px) 28vw, 100vw"
              className="object-cover"
            />
          </div>
          <h2 className="mt-5 text-xl font-extrabold text-ink">Still have questions?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Our Rasipuram engineering team replies quickly to project briefs, product demos, and partnership inquiries.
          </p>
          <Link href="/contact" className="clay-btn-primary mt-5 flex h-11 items-center justify-center rounded-full text-sm font-bold">
            Talk to Our Team →
          </Link>
        </aside>

        <div className="[&_section]:mt-0">
          <FaqList faqs={faqs} heading="All questions" />
        </div>
      </Container>
    </>
  );
}
