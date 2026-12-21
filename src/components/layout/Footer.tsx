import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { footer } from "@/lib/content/company";

const socialName = (href: string) =>
  new URL(href).hostname.replace(/^www\./, "").split(".")[0].replace(/^./, (c) => c.toUpperCase());

/** Warm royal-blue rounded studio footer grounding the bright 3D cartoon world. */
export function Footer() {
  const [mobile, ...emails] = footer.connect;
  return (
    <footer className="relative mt-6 overflow-hidden rounded-t-[2.75rem] bg-[#132240] text-slate-200 shadow-[0_-24px_60px_-24px_rgba(19,34,64,0.35)]">
      <div aria-hidden className="pointer-events-none absolute -top-36 left-1/4 h-72 w-[36rem] rounded-full bg-brand-500/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 size-80 rounded-full bg-mango-400/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute left-10 bottom-10 size-56 rounded-full bg-paddy-400/18 blur-3xl" />
      <Container className="relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo-white.png" alt="" width={160} height={50} />
          <p className="mt-5 text-sm leading-relaxed text-slate-300">{footer.tagline}</p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm">
            {siteConfig.socials.links.map((href) => (
              <li key={href}>
                <a
                  href={href}
                  rel="me noopener"
                  target="_blank"
                  className="inline-block rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 font-medium transition hover:border-mango-400 hover:bg-mango-400 hover:text-ink"
                >
                  {socialName(href)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className="text-lg font-bold text-white">
            Links
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footer.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-slate-300 transition hover:text-mango-400">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/team" className="text-slate-300 transition hover:text-mango-400">
                Our Team
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-lg font-bold text-white">Connect</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${siteConfig.organization.telephone}`} className="inline-flex items-center gap-2.5 text-slate-200 transition hover:text-mango-400">
                <span className="grid size-8 place-items-center rounded-xl bg-white/10 text-mango-400">
                  <Phone aria-hidden className="size-4" />
                </span>
                {mobile}
              </a>
            </li>
            {emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="inline-flex items-center gap-2.5 break-all text-slate-200 transition hover:text-mango-400">
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/10 text-accent-300">
                    <Mail aria-hidden className="size-4" />
                  </span>
                  {e}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-white">
            <Link href="/gallery" className="transition hover:text-mango-400">
              Gallery
            </Link>
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {footer.gallery.map((g) => (
              <li key={g.src}>
                <Link href="/gallery" className="block overflow-hidden rounded-2xl border-2 border-white/15 shadow-lg">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={150}
                    height={112}
                    className="aspect-4/3 object-cover transition duration-300 hover:scale-105"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <p className="relative border-t border-white/12 px-4 py-5 text-center text-xs text-slate-300">{footer.copyright}</p>
    </footer>
  );
}
