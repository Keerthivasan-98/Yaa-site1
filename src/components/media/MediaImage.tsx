import Image from "next/image";
import { Parallax } from "@/components/motion/ScrollFx";
import { getMedia, type MediaSlot } from "@/lib/content/media";

/**
 * Image for a generated-media slot. Fills its (positioned) parent.
 * Until the file is added to /public/media, shows a designed placeholder with the brand gradient.
 */
export function MediaImage({
  slot,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  parallax,
  priority = false,
}: {
  slot: MediaSlot;
  sizes?: string;
  className?: string;
  /** Parallax strength in % (see ScrollFx). The image is oversized so edges never show. */
  parallax?: number;
  priority?: boolean;
}) {
  const media = getMedia(slot);
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <Layer parallax={parallax}>
        {media ? (
          <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div
            aria-hidden
            className="bg-grid-dark absolute inset-0 bg-ink"
            style={{
              backgroundImage:
                "radial-gradient(60% 60% at 20% 20%, rgb(37 71 234 / 0.75), transparent 70%), radial-gradient(50% 50% at 85% 80%, rgb(139 92 246 / 0.55), transparent 70%), linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
              backgroundSize: "auto, auto, 48px 48px, 48px 48px",
            }}
          />
        )}
      </Layer>
    </div>
  );
}

/** Image layer: oversized and moved by <Parallax> when a strength is given. */
function Layer({ parallax, children }: { parallax?: number; children: React.ReactNode }) {
  if (!parallax) return <div className="absolute inset-0">{children}</div>;
  return (
    <Parallax strength={parallax} className="absolute inset-x-0 -inset-y-[8%]">
      {children}
    </Parallax>
  );
}
