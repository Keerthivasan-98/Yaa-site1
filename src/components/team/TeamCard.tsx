import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { formatJoined, initials, type TeamMember } from "@/lib/content/team";

export function TeamCard({ member }: { member: TeamMember }) {
  const facts: [string, React.ReactNode][] = [
    ["Employee ID", member.employeeId],
    ["Experience", member.experience],
    ["Department", member.department],
    ["Joined", <time key="j" dateTime={member.joined}>{formatJoined(member.joined)}</time>],
  ];
  return (
    <article
      aria-labelledby={`${member.slug}-name`}
      className="clay-card glow-border group relative grid h-full overflow-hidden rounded-[2rem] p-2.5 sm:grid-cols-[minmax(11rem,2fr)_3fr]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#e6f0fc] sm:aspect-auto sm:min-h-[23rem]">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div aria-hidden className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#2547ea_0%,#0ea5e9_55%,#10b981_100%)]">
            <span className="font-display text-6xl font-extrabold text-white">{initials(member.name)}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col p-5 sm:p-6">
        <h3 id={`${member.slug}-name`} className="text-2xl font-extrabold text-ink">
          {member.name}
        </h3>
        <p className="mt-1 font-bold text-brand-600">{member.role}</p>

        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-ink/10 py-4 text-sm">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink/50">{k}</dt>
              <dd className="mt-0.5 font-bold text-ink">{v}</dd>
            </div>
          ))}
        </dl>

        {member.bio && <p className="mt-4 text-sm leading-relaxed text-ink/75">{member.bio}</p>}

        {member.skills && member.skills.length > 0 && (
          <ul aria-label="Skills" className="mt-auto flex flex-wrap gap-2 pt-5">
            {member.skills.map((s) => (
              <li key={s} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                {s}
              </li>
            ))}
          </ul>
        )}

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-brand-600 underline-offset-4 hover:underline"
          >
            LinkedIn profile
            <ExternalLink aria-hidden className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
