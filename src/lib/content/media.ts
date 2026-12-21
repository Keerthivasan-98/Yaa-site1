import fs from "node:fs";
import path from "node:path";

/**
 * Media slots — wired to our cohesive Pixar/Blender 3D realistic cartoon renders in /public/media/cartoon/.
 * Replace any file to customize it; getMedia() checks existence on disk at build time.
 */
export const mediaSlots = {
  heroVideo: { src: "/media/hero.mp4", alt: "" },
  heroPoster: { src: "/media/cartoon/hero-diorama.jpg", alt: "" },
  storyVideo: { src: "/media/story.mp4", alt: "" },
  storyPoster: { src: "/media/cartoon/hero-diorama.jpg", alt: "" },
  ctaVideo: { src: "/media/cta.mp4", alt: "" },
  villageOffice: { src: "/media/cartoon/village-studio.jpg", alt: "3D cartoon cutaway of the Yaa Creations studio among paddy fields and coconut palms in Rasipuram" },
  villagePeople: { src: "/media/cartoon/why-us-team.jpg", alt: "3D cartoon team of engineers collaborating around a floating studio board" },
  villageTraining: { src: "/media/cartoon/global-bridge.jpg", alt: "3D cartoon globe bridging Tamil Nadu to global cities" },
  ai: { src: "/media/cartoon/ai-engineering.jpg", alt: "Friendly 3D AI robot collaborating with engineers on glowing workflow blocks" },
  why: { src: "/media/cartoon/why-us-team.jpg", alt: "3D cartoon studio island with team collaborating beside a rocket and security shield" },
  hrms: { src: "/media/cartoon/product-hrms.jpg", alt: "3D isometric AI-powered HRMS dashboard illustration" },
  clinical: { src: "/media/cartoon/product-clinical.jpg", alt: "3D isometric clinical and healthcare management tablet illustration" },
  "custom-software-development": { src: "/media/cartoon/service-custom-software.jpg", alt: "3D cartoon laptop with interlocking puzzle blocks and gears" },
  "mobile-app-development": { src: "/media/cartoon/service-mobile.jpg", alt: "3D cartoon floating smartphone with colorful pop-out app cards" },
  "web-application-development": { src: "/media/cartoon/service-web.jpg", alt: "3D cartoon browser window with layered interface cards" },
  "ui-ux-design": { src: "/media/cartoon/service-uiux.jpg", alt: "3D cartoon floating UI/UX stylus, frames, and color swatch spheres" },
  "maintenance-and-support": { src: "/media/cartoon/service-support.jpg", alt: "3D cartoon cloud server stack with security shield and wrench" },
  "staff-augmentation": { src: "/media/cartoon/service-staff.jpg", alt: "3D cartoon developer figurines connecting puzzle pieces together" },
  "ai-ml-development": { src: "/media/cartoon/ai-engineering.jpg", alt: "3D cartoon AI robot assisting developers with neural blocks" },
} as const;

export type MediaSlot = keyof typeof mediaSlots;

const exists = (src: string) => fs.existsSync(path.join(process.cwd(), "public", src));

/** The slot's file if it has been added to /public, otherwise undefined. */
export function getMedia(slot: MediaSlot): { src: string; alt: string } | undefined {
  const m = mediaSlots[slot];
  return exists(m.src) ? m : undefined;
}
