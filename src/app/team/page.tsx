import { JsonLd } from "@/components/seo/JsonLd";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { TeamCard } from "@/components/team/TeamCard";
import { Container } from "@/components/ui/Container";
import { Aurora } from "@/components/ui/Aurora";
import { PageHeader } from "@/components/ui/PageHeader";
import { absoluteUrl, siteConfig } from "@/config/site";
import { about } from "@/lib/content/company";
import { departments, team, teamHasPlaceholders } from "@/lib/content/team";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageSchema } from "@/lib/seo/schema";

const title = "Our Team";
const description = `Meet the ${siteConfig.name} team: software engineers, UX/UI designers, QA specialists and project managers.`;

// Kept out of search results until real employee details replace the placeholders.
export const metadata = buildMetadata({ title, description, path: "/team", noIndex: teamHasPlaceholders });

const delay = (i: number) => ({ "--reveal-delay": `${(i % 2) * 120}ms` }) as React.CSSProperties;

export default function TeamPage() {
  const real = team.filter((m) => !m.placeholder);
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/team", name: title, description, type: "AboutPage" }),
          ...(real.length
            ? [
                {
                  "@type": "ItemList",
                  name: title,
                  itemListElement: real.map((m, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: {
                      "@type": "Person",
                      "@id": `${absoluteUrl("/team")}#${m.slug}`,
                      name: m.name,
                      jobTitle: m.role,
                      ...(m.photo && { image: absoluteUrl(m.photo) }),
                      ...(m.linkedin && { sameAs: [m.linkedin] }),
                      worksFor: { "@id": `${siteConfig.url}/#organization` },
                    },
                  })),
                },
              ]
            : []),
        )}
      />
      <PageHeader title={title} crumbs={[{ name: title, path: "/team" }]}>
        <p>{about.team.intro}</p>
      </PageHeader>

      {/* Team directory: dark stage with moving light behind the profile cards. */}
      <section aria-label="Team members" className="relative isolate overflow-hidden pb-24 text-ink">
        <Aurora className="-z-10 opacity-45" />
        <div aria-hidden className="bg-dots-soft absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        <Container>
          {departments.map((dept) => {
            const members = team.filter((m) => m.department === dept);
            if (!members.length) return null;
            const id = `dept-${dept.toLowerCase().replace(/W+/g, "-")}`;
            return (
              <section key={dept} aria-labelledby={id} className="pt-16">
                <h2 id={id} className="flex items-baseline gap-4 text-3xl font-extrabold">
                  {dept}
                  <span className="text-base font-semibold text-brand-600">
                    {members.length} {members.length === 1 ? "person" : "people"}
                  </span>
                </h2>
                <ul className="mt-8 grid gap-6 lg:grid-cols-2">
                  {members.map((m, i) => (
                    <li key={m.slug} data-reveal data-reveal-from={i % 2 ? "right" : "left"} style={delay(i)}>
                      {/* Card tilts toward the pointer (Animate UI Tilt; off for touch and reduced motion). */}
                      <Tilt maxTilt={5} className="h-full">
                        <TiltContent className="h-full rounded-[1.75rem]">
                          <TeamCard member={m} />
                        </TiltContent>
                      </Tilt>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </Container>
      </section>
    </>
  );
}
