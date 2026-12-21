/**
 * Gallery photos migrated from yaacreations.com/gallery (files in /public/gallery).
 * Categories and captions are exactly as on the old site; empty alt texts were left empty there.
 */
export const galleryCategories = [
  "New Year Celebrations",
  "Pongal Celebrations",
  "Team Out",
  "Birthday Celebrations",
  "Status Update",
  "Yaa Creations",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type Photo = { src: string; width: number; height: number; category?: GalleryCategory; caption: string };

const p = (n: string, width: number, height: number, category: GalleryCategory | undefined, caption = ""): Photo => ({
  src: `/gallery/photo-${n}.jpg`,
  width,
  height,
  category,
  caption,
});

export const photos: Photo[] = [
  p("01", 1024, 768, "New Year Celebrations"),
  p("02", 1024, 768, "New Year Celebrations"),
  p("03", 960, 960, "New Year Celebrations", "Men's Day Celebration"),
  p("04", 1024, 768, "Pongal Celebrations", "Pongal Celebration 2026"),
  p("05", 1024, 768, "Pongal Celebrations", "Pongal Celebration 2026"),
  p("06", 1024, 768, "Pongal Celebrations"),
  p("07", 1024, 768, "Pongal Celebrations"),
  p("08", 1024, 768, "Team Out", "Yaa Creations Team lunch"),
  p("09", 1024, 768, "Team Out"),
  p("10", 1024, 576, "Team Out"),
  p("11", 1024, 768, "Team Out"),
  p("12", 1200, 1600, "Birthday Celebrations"),
  p("13", 1200, 1600, "Birthday Celebrations"),
  p("14", 885, 1167, "Birthday Celebrations"),
  p("15", 1200, 1600, "Birthday Celebrations"),
  p("16", 1200, 1600, "Birthday Celebrations"),
  p("17", 1024, 768, "Status Update"),
  p("18", 1024, 768, "Status Update"),
  p("19", 1024, 768, "Status Update"),
  p("20", 960, 960, "Status Update", "Group Discussion Regarding The Project"),
  p("21", 1024, 768, "Yaa Creations", "Yaa Creations Anniversary Celebration"),
  p("22", 1024, 768, "Yaa Creations", "Yaa Creations Team"),
  p("23", 1024, 768, "Yaa Creations"),
  p("24", 1024, 768, "Yaa Creations"),
  p("25", 1024, 1024, undefined, "YaaConnect launch by Mr. Sivasankaran, Aircel founder."),
  p("27", 1024, 768, undefined, "Yaa Creations Team Lunch"),
  p("28", 1024, 490, undefined, "New Year Celebration 2026"),
];
