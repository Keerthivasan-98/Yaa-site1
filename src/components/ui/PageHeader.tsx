import type { ReactNode } from "react";
import { Aurora } from "@/components/ui/Aurora";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import type { Crumb } from "@/lib/seo/schema";

/** Interior page banner matching the bright sunlit 3D clay studio aesthetic. */
export function PageHeader({ title, crumbs, children }: { title: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="relative isolate -mt-20 overflow-hidden pb-16 pt-36 text-ink sm:pb-20 sm:pt-44">
      <Aurora className="-z-10 opacity-70" />
      <div aria-hidden className="bg-dots-soft absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <Container>
        <div className="[&_[aria-current]]:font-bold [&_[aria-current]]:text-brand-700 [&_a:hover]:text-brand-700 [&_nav]:text-ink/70">
          <Breadcrumbs items={crumbs} />
        </div>
        <h1 className="line-mask mt-6 max-w-5xl text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
          <span>{title}</span>
        </h1>
        {children && (
          <div className="intro-fade mt-5 max-w-2xl text-lg leading-relaxed text-ink/75" style={{ "--d": "350ms" } as React.CSSProperties}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
