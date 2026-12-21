import { ProseBlocks } from "@/components/content/Blocks";
import { firstParagraph, legacyLegal, toDescription } from "@/lib/content/legacy";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

const page = legacyLegal.terms;

export const metadata = buildMetadata({
  title: page.title,
  description: toDescription(firstParagraph(page)),
  path: "/terms-and-conditions",
});

/** Exact text from yaacreations.com/terms-and-conditions/. */
export default function TermsPage() {
  return (
    <>
      <PageHeader title={page.title} crumbs={[{ name: page.title, path: "/terms-and-conditions" }]} />
      <Container className="py-12">
        <ProseBlocks blocks={page.blocks} />
      </Container>
    </>
  );
}
