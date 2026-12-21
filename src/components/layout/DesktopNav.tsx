"use client";

import { Bot, ChevronDown, Code2, Globe, LifeBuoy, type LucideIcon, Palette, Smartphone, Users } from "lucide-react";
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

const icons: Record<string, LucideIcon> = {
  "/services/custom-software-development": Code2,
  "/services/mobile-app-development": Smartphone,
  "/services/web-application-development": Globe,
  "/services/ui-ux-design": Palette,
  "/services/maintenance-and-support": LifeBuoy,
  "/services/staff-augmentation": Users,
  "/services/ai-ml-development": Bot,
};

const iconColors: Record<string, string> = {
  "/services/custom-software-development": "bg-blue-100 text-blue-700",
  "/services/mobile-app-development": "bg-emerald-100 text-emerald-700",
  "/services/web-application-development": "bg-sky-100 text-sky-700",
  "/services/ui-ux-design": "bg-rose-100 text-rose-700",
  "/services/maintenance-and-support": "bg-amber-100 text-amber-700",
  "/services/staff-augmentation": "bg-violet-100 text-violet-700",
  "/services/ai-ml-development": "bg-indigo-100 text-indigo-700",
};

/** Desktop links inside the floating clay bar. */
export function DesktopNav() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const pillCls = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-full px-3.5 py-2 transition duration-200 ${
      active
        ? "bg-brand-600 text-white shadow-[0_8px_18px_-8px_rgba(37,71,234,0.65)]"
        : "text-ink/85 hover:text-brand-700"
    }`;

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <Highlight
        hover
        controlledItems
        mode="children"
        className="inset-0 rounded-full bg-brand-100/80"
      >
        <ul className="flex items-center gap-0.5 text-[0.93rem] font-semibold">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            if ("children" in item && item.children) {
              return (
                <HighlightItem as="li" key={item.href} value={item.href} className="group">
                  <div>
                    <Link href={item.href} aria-haspopup="true" aria-current={active ? "page" : undefined} className={pillCls(active)}>
                      {item.label}
                      <ChevronDown aria-hidden className="size-4 transition group-hover:rotate-180 group-focus-within:rotate-180" />
                    </Link>
                    <div className="invisible absolute left-1/2 top-full z-50 w-[39rem] -translate-x-1/2 pt-4 opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="clay-card grid grid-cols-2 gap-1.5 rounded-[1.75rem] p-3 text-ink">
                        {item.children.map((child) => {
                          const Icon = icons[child.href] ?? Code2;
                          const color = iconColors[child.href] ?? "bg-brand-100 text-brand-700";
                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                aria-current={pathname === child.href ? "page" : undefined}
                                className="group/item flex items-center gap-3 rounded-2xl p-3 transition hover:bg-brand-50 focus-visible:bg-brand-50 aria-[current=page]:bg-brand-50"
                              >
                                <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition group-hover/item:scale-105 ${color}`}>
                                  <Icon aria-hidden className="size-5" />
                                </span>
                                <span className="font-bold text-ink">{child.label}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </HighlightItem>
              );
            }
            return (
              <HighlightItem as="li" key={item.href} value={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={pillCls(active)}>
                  {item.label}
                </Link>
              </HighlightItem>
            );
          })}
        </ul>
      </Highlight>
    </nav>
  );
}
