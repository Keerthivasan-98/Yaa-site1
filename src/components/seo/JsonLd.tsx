/**
 * Renders schema.org JSON-LD. `<` is escaped to prevent </script> injection (per Next.js docs).
 * Server Component: output is in the initial HTML, so crawlers that skip JS still see it.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
