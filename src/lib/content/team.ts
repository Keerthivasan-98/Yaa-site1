/**
 * Team / employee directory shown on /team.
 *
 * HOW TO UPDATE
 * - Replace each PLACEHOLDER entry with a real employee (and set placeholder: false or remove it).
 * - Put photos in public/team/ (portrait 4:5, at least 800×1000, JPG/WebP), e.g. public/team/priya.jpg → photo: "/team/priya.jpg".
 *   With no photo, the card shows the person's initials.
 * - joined: "YYYY-MM" or "YYYY-MM-DD" (shown as "Month YYYY").
 * - employeeId: your internal ID, e.g. "YC-014". experience: e.g. "8+ years". skills: a few key skills.
 * - Get each employee's consent before publishing their name and photo.
 *
 * While any entry is still a placeholder, /team is marked noindex and left out of the sitemap,
 * and no Person structured data is emitted.
 */
export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  employeeId: string;
  /** e.g. "8+ years" */
  experience: string;
  skills?: string[];
  department: Department;
  /** ISO date, "YYYY-MM" or "YYYY-MM-DD". */
  joined: string;
  /** Path under /public, e.g. "/team/jane.jpg". */
  photo?: string;
  bio?: string;
  linkedin?: string;
  placeholder?: boolean;
};

export const departments = ["Leadership", "Engineering", "Design", "Quality Assurance", "Project Management"] as const;
export type Department = (typeof departments)[number];

export const team: TeamMember[] = [
  {
    slug: "member-1",
    name: "Employee Name",
    employeeId: "YC-001",
    experience: "15+ years",
    skills: ["Strategy","Healthcare IT","Fintech"],
    role: "Founder & CEO",
    department: "Leadership",
    joined: "2019-01",
    bio: "Short bio: experience, focus areas and what they lead at Yaa Creations.",
    placeholder: true,
  },
  {
    slug: "member-2",
    name: "Employee Name",
    employeeId: "YC-002",
    experience: "10+ years",
    skills: ["Architecture",".NET","AWS"],
    role: "Technical Lead",
    department: "Engineering",
    joined: "2019-06",
    bio: "Short bio: technologies, projects and responsibilities.",
    placeholder: true,
  },
  {
    slug: "member-3",
    name: "Employee Name",
    employeeId: "YC-003",
    experience: "7+ years",
    skills: ["React","Node.js","PostgreSQL"],
    role: "Senior Software Engineer",
    department: "Engineering",
    joined: "2020-03",
    bio: "Short bio: technologies, projects and responsibilities.",
    placeholder: true,
  },
  {
    slug: "member-4",
    name: "Employee Name",
    employeeId: "YC-004",
    experience: "4+ years",
    skills: ["Python","LLMs","TensorFlow"],
    role: "AI / ML Engineer",
    department: "Engineering",
    joined: "2022-08",
    bio: "Short bio: technologies, projects and responsibilities.",
    placeholder: true,
  },
  {
    slug: "member-5",
    name: "Employee Name",
    employeeId: "YC-005",
    experience: "5+ years",
    skills: ["Flutter","React Native","Firebase"],
    role: "Mobile App Developer",
    department: "Engineering",
    joined: "2021-11",
    bio: "Short bio: technologies, projects and responsibilities.",
    placeholder: true,
  },
  {
    slug: "member-6",
    name: "Employee Name",
    employeeId: "YC-006",
    experience: "6+ years",
    skills: ["Figma","Design systems","User research"],
    role: "UI/UX Designer",
    department: "Design",
    joined: "2021-02",
    bio: "Short bio: design tools, products designed and approach.",
    placeholder: true,
  },
  {
    slug: "member-7",
    name: "Employee Name",
    employeeId: "YC-007",
    experience: "4+ years",
    skills: ["Test automation","Selenium","API testing"],
    role: "QA Engineer",
    department: "Quality Assurance",
    joined: "2022-01",
    bio: "Short bio: testing practice, automation tools and projects.",
    placeholder: true,
  },
  {
    slug: "member-8",
    name: "Employee Name",
    employeeId: "YC-008",
    experience: "9+ years",
    skills: ["Agile","Scrum","Client delivery"],
    role: "Project Manager",
    department: "Project Management",
    joined: "2020-09",
    bio: "Short bio: delivery experience, methodologies and clients.",
    placeholder: true,
  },
];

export const teamHasPlaceholders = team.some((m) => m.placeholder);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2021-02" → "February 2021". Pure string formatting: no timezone or current-date dependence. */
export function formatJoined(iso: string): string {
  const [y, m] = iso.split("-");
  const month = MONTHS[Number(m) - 1];
  return month ? `${month} ${y}` : y;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
