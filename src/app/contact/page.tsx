import { Globe2, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { countriesServed } from "@/lib/content/company";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageSchema } from "@/lib/seo/schema";

const title = "Contact Us: Offices in Chennai & Rasipuram";
const description =
  "Contact Yaa Creations for a software project quote. Call +91 90801 85828 or email info@yaacreations.com. Offices in Chennai and Rasipuram, Namakkal.";

export const metadata = buildMetadata({
  title,
  description,
  path: "/contact",
  keywords: [
    "contact Yaa Creations",
    "software company in Rasipuram contact",
    "software development company in Chennai",
    "software project quote",
  ],
});

const offices = [
  { name: "Registered Office - India", lines: ["No.108 Marutham Paradise Apartment, Urapakkam, Chennai – 603210."], color: "#2547ea" },
  {
    name: "Development Center - India",
    lines: ["3rd Floor, Kendy Plaza, TVS Street, V.Nagar, Rasipuram, Namakkal – 637 408", "Mobile : +91 – 9080185828"],
    tel: "+919080185828",
    color: "#10b981",
  },
  { name: "Sales - Canada", lines: ["Phone : +1 (819) 678-3604", "sales@yaacreations.com"], tel: "+18196783604", color: "#f43f5e" },
  { name: "Sales - Singapore", lines: ["Phone : +65 9380 1745", "sales@yaacreations.com"], tel: "+6593801745", color: "#f59e0b" },
];

function Line({ text, tel }: { text: string; tel?: string }) {
  if (text.includes("@")) return <a href={`mailto:${text}`} className="font-bold text-brand-600 hover:underline">{text}</a>;
  if (tel && /^(Mobile|Phone)/.test(text)) return <a href={`tel:${tel}`} className="font-semibold hover:underline">{text}</a>;
  return <>{text}</>;
}

/** Unique split studio hub layout: left global action card + right numbered office timeline. */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: "/contact", name: title, description, type: "ContactPage" }))} />
      <PageHeader title="Let’s Build Together" crumbs={[{ name: "Contact Us", path: "/contact" }]}>
        <p>Engineered in Rasipuram, Namakkal. Serving clients across 7 countries with custom software, AI/ML, and 7 digital products.</p>
      </PageHeader>

      <Container className="grid gap-8 pb-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        {/* LEFT: Bold Global Action Hub Card */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[linear-gradient(155deg,#132240_0%,#2547ea_60%,#0ea5e9_100%)] p-7 text-white shadow-[0_32px_70px_-24px_rgba(37,71,234,0.48)] sm:p-9">
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-amber-300/25 blur-3xl" />

          <div className="relative flex items-center gap-4">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-3xl border-2 border-white/50 bg-[#e5f1fc] shadow-lg">
              <Image
                src="/media/cartoon/global-bridge.jpg"
                alt="3D miniature globe connecting Tamil Nadu to 7 countries"
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">Direct Contact</p>
              <h2 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">Start your next big project</h2>
            </div>
          </div>

          <div className="relative mt-7 grid gap-3">
            <a
              href="tel:+919080185828"
              className="flex items-center gap-3.5 rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md transition hover:bg-white/20"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-amber-400 text-ink shadow-md">
                <Phone className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-100">Call India HQ</p>
                <p className="text-base font-extrabold">+91 90801 85828</p>
              </div>
            </a>

            <a
              href="mailto:info@yaacreations.com"
              className="flex items-center gap-3.5 rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md transition hover:bg-white/20"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-emerald-400 text-ink shadow-md">
                <Mail className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-100">General Inquiries</p>
                <p className="truncate text-base font-extrabold">info@yaacreations.com</p>
              </div>
            </a>
          </div>

          <div className="relative mt-7 border-t border-white/15 pt-5">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-200">
              <Globe2 className="size-4" />
              Serving 7 Countries
            </p>
            <ul className="flex flex-wrap gap-2">
              {countriesServed.map((c) => (
                <li key={c.name} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold">
                  {c.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT: Numbered Office Timeline */}
        <ol className="relative space-y-5 pl-12">
          <div aria-hidden className="absolute bottom-6 left-4 top-6 w-0.5 bg-brand-200" />
          {offices.map((o, i) => (
            <li key={o.name} data-reveal className="relative">
              <span
                className="absolute -left-12 top-5 grid size-9 place-items-center rounded-xl border-2 border-white text-white shadow-md"
                style={{ backgroundColor: o.color }}
              >
                <MapPin className="size-4.5" />
              </span>
              <div className="clay-card rounded-[2rem] p-6">
                <span className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: o.color }}>
                  Location 0{i + 1}
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-ink">{o.name}</h2>
                <address className="mt-2 space-y-1 text-sm text-ink/75 not-italic sm:text-base">
                  {o.lines.map((l) => (
                    <p key={l}>
                      <Line text={l} tel={o.tel} />
                    </p>
                  ))}
                </address>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
