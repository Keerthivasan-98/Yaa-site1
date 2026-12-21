import { JsonLd } from "@/components/seo/JsonLd";
import type { Faq } from "@/lib/content/faqs";
import { faqSchema, graph } from "@/lib/seo/schema";

export function FaqList({ faqs, heading = "Frequently asked questions" }: { faqs: Faq[]; heading?: string }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-heading" className="mt-12">
      <h2 id="faq-heading" className="mb-4 text-2xl font-extrabold text-ink">
        {heading}
      </h2>
      <div className="clay-card divide-y divide-ink/10 rounded-3xl">
        {faqs.map((f) => (
          <details key={f.question} className="group p-5" open>
            <summary className="cursor-pointer list-none font-bold text-ink">
              <h3 className="inline">{f.question}</h3>
            </summary>
            <p className="mt-2 leading-relaxed text-ink/75">{f.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={graph(faqSchema(faqs))} />
    </section>
  );
}
