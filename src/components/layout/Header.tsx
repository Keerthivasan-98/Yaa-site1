import { Button } from "@animate-ui/react/primitives/buttons/button";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { DesktopNav } from "./DesktopNav";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";

/**
 * Floating 3D clay navigation bar: logo, pill links, and primary tactile CTA.
 */
export function Header() {
  return (
    <HeaderShell>
      <a
        href="#main"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Container className="flex h-20 items-center">
        <div className="pointer-events-auto relative flex h-15 w-full items-center justify-between gap-4 rounded-full border-2 border-white/90 bg-white/80 pl-5 pr-2.5 shadow-[0_14px_34px_-16px_rgba(24,52,108,0.28),inset_0_2px_0_rgba(255,255,255,1),inset_0_-2px_0_rgba(37,71,234,0.06)] backdrop-blur-xl transition-all duration-300 group-data-[solid=true]/header:bg-white/95 group-data-[solid=true]/header:shadow-[0_18px_40px_-14px_rgba(24,52,108,0.34),inset_0_2px_0_rgba(255,255,255,1)]">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="shrink-0">
            <span className="relative block h-10 w-32">
              <Image
                src="/logo-transparent.png"
                alt={`${siteConfig.name}: We Make IT Happen`}
                width={128}
                height={40}
                priority
                className="h-10 w-auto object-contain"
              />
            </span>
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-1.5">
            <Button asChild>
              <Link
                href="/contact"
                className="clay-btn-primary hidden h-10.5 cursor-pointer items-center rounded-full px-5.5 text-sm font-bold sm:inline-flex"
              >
                Start a project
              </Link>
            </Button>
            <MobileMenu />
          </div>
        </div>
      </Container>
    </HeaderShell>
  );
}
