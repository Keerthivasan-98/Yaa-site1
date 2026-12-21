import Link from "next/link";
import { mapLegacyHref, type Block } from "@/lib/content/legacy";

type Body = Exclude<Block, { t: "h2" } | { t: "h3" }>;
type Item = { title: string; body: Body[] };
type Section = { title?: string; intro: Body[]; items: Item[] };

function toSections(blocks: Block[]): Section[] {
  const sections: Section[] = [];
  let section: Section = { intro: [], items: [] };
  for (const b of blocks) {
    if (b.t === "h2") {
      if (section.title || section.intro.length || section.items.length) sections.push(section);
      section = { title: b.text, intro: [], items: [] };
    } else if (b.t === "h3") {
      section.items.push({ title: b.text, body: [] });
    } else if (section.items.length) {
      section.items[section.items.length - 1].body.push(b);
    } else {
      section.intro.push(b);
    }
  }
  sections.push(section);
  return foldHeadingRuns(sections);
}

const isEmpty = (s: Section) => s.intro.length === 0 && s.items.length === 0;
const isShort = (s: Section) =>
  s.items.length === 0 && s.intro.length <= 1 && s.intro.every((b) => b.t === "p" && b.text.length <= 140);

function foldHeadingRuns(sections: Section[]): Section[] {
  const out: Section[] = [];
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    if (s.title && isEmpty(s)) {
      let j = i + 1;
      while (j < sections.length && sections[j].title && isShort(sections[j])) {
        s.items.push({ title: sections[j].title!, body: sections[j].intro });
        j++;
      }
      if (s.items.length > 0) i = j - 1;
    }
    out.push(s);
  }
  return out;
}

function BodyBlock({ block }: { block: Body }) {
  if (block.t === "p") return <p className="leading-relaxed text-ink/75">{block.text}</p>;
  if (block.t === "ul")
    return (
      <ul className="list-disc space-y-1 pl-5 text-ink/75">
        {block.items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  const href = mapLegacyHref(block.href);
  return (
    <Link href={href} className="clay-btn-primary inline-flex w-fit rounded-full px-6 py-2.5 text-sm font-bold">
      {block.text}
    </Link>
  );
}

export function SectionBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-14">
      {toSections(blocks).map((s, i) => {
        const chipsOnly = s.items.length > 0 && s.items.every((it) => it.body.length === 0);
        return (
          <section key={`${s.title}-${i}`}>
            {s.title && <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{s.title}</h2>}
            {s.intro.length > 0 && (
              <div className="mt-3 max-w-3xl space-y-3">
                {s.intro.map((b, j) => (
                  <BodyBlock key={j} block={b} />
                ))}
              </div>
            )}
            {chipsOnly ? (
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {s.items.map((it, j) => (
                  <li key={j}>
                    <h3 className="clay-pill rounded-full px-4 py-2 text-sm font-bold text-brand-700">
                      {it.title}
                    </h3>
                  </li>
                ))}
              </ul>
            ) : (
              s.items.length > 0 && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {s.items.map((it, j) => (
                    <div key={j} data-reveal className="panel rounded-3xl p-6">
                      <h3 className="flex items-start gap-2.5 font-extrabold text-ink">
                        <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full bg-linear-to-br from-brand-600 to-mango-400" />
                        {it.title}
                      </h3>
                      {it.body.length > 0 && (
                        <div className="mt-2 space-y-2 text-sm">
                          {it.body.map((b, k) => (
                            <BodyBlock key={k} block={b} />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )
            )}
          </section>
        );
      })}
    </div>
  );
}

export function ProseBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="max-w-3xl space-y-4">
      {blocks.map((b, i) => {
        if (b.t === "h2") return <h2 key={i} className="pt-4 text-2xl font-extrabold text-ink">{b.text}</h2>;
        if (b.t === "h3") return <h3 key={i} className="pt-2 text-lg font-extrabold text-ink">{b.text}</h3>;
        return <BodyBlock key={i} block={b} />;
      })}
    </div>
  );
}
