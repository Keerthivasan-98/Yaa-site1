import * as THREE from "three";

/**
 * Shared chapter definitions for the 6-scene cinematic brand film.
 * Used by both the 3D scene camera rig and the HTML narrative HUD.
 */
export interface StoryChapter {
  id: string;
  num: string;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: string;
  /** Scroll range [start, end] inside the pinned story timeline (0..1). */
  range: [number, number];
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "village",
    num: "01",
    label: "Village Life",
    eyebrow: "Scene 01 · A Quiet Town in Tamil Nadu",
    title: "Big dreams begin under golden skies",
    subtitle:
      "A talented college graduate finishes his degree surrounded by coconut palms and paddy fields, imagining a career in software engineering.",
    accent: "#f59e0b",
    range: [0, 0.16],
  },
  {
    id: "search",
    num: "02",
    label: "Searching",
    eyebrow: "Scene 02 · Looking Beyond the Horizon",
    title: "Searching for a path into technology",
    subtitle:
      "He opens his laptop and searches for IT companies and developer roles — convinced he must leave home for a crowded metro city.",
    accent: "#38bdf8",
    range: [0.16, 0.33],
  },
  {
    id: "discover",
    num: "03",
    label: "Rasipuram",
    eyebrow: "Scene 03 · Discovering Rasipuram",
    title: "A Technology Opportunity in Your Hometown",
    subtitle:
      "Right on the map of Tamil Nadu, a signal lights up in Rasipuram, Namakkal. He discovers Yaa Creations — building global software from his own town.",
    accent: "#22d3ee",
    range: [0.33, 0.52],
  },
  {
    id: "building",
    num: "04",
    label: "The Office",
    eyebrow: "Scene 04 · Yaa Creations Development Center",
    title: "Global engineering in the heart of Rasipuram",
    subtitle:
      "Sunlit glass, solar rooftops, and modern architecture rising beside green fields — a real technology studio rooted in community.",
    accent: "#608bfa",
    range: [0.52, 0.69],
  },
  {
    id: "entry",
    num: "05",
    label: "The Journey",
    eyebrow: "Scene 05 · Stepping Into His Future",
    title: "No need to leave home to build the future",
    subtitle:
      "With renewed excitement, he closes his laptop, packs his bag, and walks through the glass doors of Yaa Creations with confidence.",
    accent: "#a78bfa",
    range: [0.69, 0.85],
  },
  {
    id: "tech",
    num: "06",
    label: "Global Tech",
    eyebrow: "Scene 06 · Technology Transformation",
    title: "Big Dreams. Local Opportunities. Global Technology.",
    subtitle:
      "Inside, developers collaborate across React, Java, Python, AI, and Cloud — shipping custom software to India, Singapore, and Canada.",
    accent: "#22d3ee",
    range: [0.85, 1.0],
  },
];

/**
 * Simplified, geographically recognizable extruded outline of Tamil Nadu (x: lon-scaled, y: lat-scaled).
 * Coordinates centered around central TN so Rasipuram/Namakkal sits near the heart of the map.
 */
export function createTamilNaduGeometry(): THREE.ExtrudeGeometry {
  // Approximate clockwise polygon of Tamil Nadu (lon - 78.2, lat - 10.9) scaled by 2.4
  const pts: [number, number][] = [
    [0.2, 5.9], // Pulicat / north coast (near Chennai)
    [0.45, 5.4], // Chennai
    [0.18, 4.7], // Chengalpattu / Mahabalipuram
    [-0.1, 3.8], // Puducherry / Cuddalore
    [-0.08, 2.8], // Nagapattinam / Karaikal
    [0.08, 1.9], // Point Calimere
    [-0.9, 1.4], // Palk Bay curve
    [-1.4, 0.3], // Ramanathapuram
    [-0.8, -0.3], // Rameswaram tip
    [-1.7, -1.2], // Gulf of Mannar
    [-2.4, -2.5], // Thoothukudi
    [-2.8, -3.5], // Tiruchendur
    [-3.7, -4.4], // Kanyakumari (southern tip)
    [-4.3, -3.8], // Western coast edge
    [-4.5, -2.4], // Western Ghats south
    [-4.2, -1.0], // Tenkasi / Theni border
    [-4.6, 0.4], // Anamalai hills
    [-5.1, 1.7], // Pollachi / Coimbatore west
    [-4.8, 2.9], // Nilgiris / Ooty
    [-3.6, 3.8], // Erode / Sathyamangalam border
    [-2.5, 4.6], // Dharmapuri / Krishnagiri
    [-1.9, 5.2], // Hosur / Vellore west
    [-1.0, 5.7], // Vellore / Ranipet
    [-0.3, 6.0], // Tiruvallur north
  ];

  const shape = new THREE.Shape();
  const s = 1.65;
  pts.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x * s, y * s);
    else shape.lineTo(x * s, y * s);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.48,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.14,
    bevelThickness: 0.12,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/** Key city positions in the same local space as createTamilNaduGeometry(). */
export const TN_CITIES = [
  { name: "Rasipuram", sub: "Yaa Creations Dev Center", pos: [-1.85, 0.65, -2.55] as [number, number, number], primary: true },
  { name: "Chennai", sub: "Registered Office", pos: [0.35, 0.65, -8.5] as [number, number, number], primary: false },
  { name: "Coimbatore", sub: "Tech Hub", pos: [-6.6, 0.65, -1.85] as [number, number, number], primary: false },
  { name: "Madurai", sub: "South TN", pos: [-3.1, 0.65, 2.4] as [number, number, number], primary: false },
  { name: "Trichy", sub: "Central TN", pos: [-1.05, 0.65, -0.45] as [number, number, number], primary: false },
] as const;

/** Key technologies floating in Scene 6 – Technology Transformation. */
export const STORY_TECH_NODES = [
  { name: "React", color: "#22d3ee", pos: [-4.2, 2.4, -1.2] as [number, number, number] },
  { name: "Java", color: "#f97316", pos: [4.1, 2.8, -1.8] as [number, number, number] },
  { name: "Python", color: "#60a5fa", pos: [-2.8, -1.4, 2.1] as [number, number, number] },
  { name: "AI & ML", color: "#a78bfa", pos: [2.9, -1.1, 2.5] as [number, number, number] },
  { name: "Cloud", color: "#34d399", pos: [0.4, 3.8, -2.6] as [number, number, number] },
  { name: "Web Dev", color: "#38bdf8", pos: [-0.4, -2.2, -1.4] as [number, number, number] },
] as const;

/** Smoothstep helper used across camera choreography. */
export function smooth(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

/** Mix two Vector3 targets into `out` without allocating. */
export function lerpVec3(out: THREE.Vector3, a: [number, number, number], b: [number, number, number], t: number): THREE.Vector3 {
  out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
  return out;
}
