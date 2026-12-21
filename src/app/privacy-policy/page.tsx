import { ProseBlocks } from "@/components/content/Blocks";
import { firstParagraph, legacyLegal, toDescription } from "@/lib/content/legacy";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";

const page = legacyLegal.privacy;

export const metadata = buildMetadata({
  title: page.title,
  description: toDescription(firstParagraph(page)),
  path: "/privacy-policy",
});

/** Exact text from yaacreations.com/privacy-policy-2/. */
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title={page.title} crumbs={[{ name: page.title, path: "/privacy-policy" }]} />
      <Container className="py-12">
        <ProseBlocks blocks={page.blocks} />
      </Container>
    </>
  );
}
