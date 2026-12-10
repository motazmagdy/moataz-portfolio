// Single source of truth for all portfolio content.
// Every entry comes from Moataz's CV. Do not add invented metrics, testimonials or demos.

export type Link = { label: string; href: string };

export type Profile = {
  name: string;
  shortName: string;
  title: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  links: { github: string; linkedin: string };
};

export type ImpactStat = { value: string; label: string };

export type Recognition = { title: string; issuer: string; year: string };

export type Experience = {
  company: string;
  role: string;
  start: string; // MM/YYYY
  end: string | "Present";
  type?: "Part-time";
  highlights: string[];
  stack: string[];
};

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: Link[];
};

export type SkillGroup = { group: string; items: string[] };

export type Credential = {
  title: string;
  issuer: string;
  period: string;
  kind: "Education" | "Certification" | "Teaching";
};

export const profile: Profile = {
  name: "Moataz Magdy Korani Abbas",
  shortName: "Moataz Magdy",
  title: "Frontend Engineer",
  tagline: "Angular & React · TypeScript · growing toward full-stack",
  summary:
    "Frontend Engineer with 3+ years building Angular (RxJS, Signals) and React (Hooks) applications in TypeScript, from a high-traffic SSR e-commerce platform to enterprise dashboards and multi-application queuing systems. Experienced in component-driven UI, shared component libraries, localization, light/dark theming, and AI-assisted development workflows.",
  location: "Egypt",
  email: "eng.motaz.magdy@gmail.com",
  links: {
    github: "https://github.com/motazmagdy",
    linkedin: "https://linkedin.com/in/motaz-magdy",
  },
};

export const impact: ImpactStat[] = [
  { value: "24 → 82", label: "Lighthouse score on a production e-commerce app" },
  { value: "74KB → 24KB", label: "CSS bundle size, using PurgeCSS" },
  { value: "3+ years", label: "Professional frontend experience" },
];

export const recognitions: Recognition[] = [
  { title: "Excellence Award of the Year", issuer: "Mobile Commons", year: "2025" },
];

export const experience: Experience[] = [
  {
    company: "GET Group Holdings",
    role: "Mid-Level Frontend Developer",
    start: "06/2026",
    end: "Present",
    highlights: [
      "Building Queue Management System features across back-office, clerk, and dispenser interfaces.",
      "Arabic/English localization and light/dark themes.",
      "Backend integration and API error handling.",
    ],
    stack: ["Angular 19", "RxJS", "Signals", "PrimeNG", "Tailwind"],
  },
  {
    company: "Mobile Commons",
    role: "Frontend Engineer",
    start: "01/2025",
    end: "05/2026",
    highlights: [
      "Frontend work on the MCommons SMS/MMS/RCS messaging platform.",
      "Helped initialize the MCx frontend and its UI library.",
      "Received the Excellence Award of the Year 2025.",
    ],
    stack: ["Ruby on Rails ERB", "JavaScript", "jQuery", "React", "TypeScript", "Tailwind", "Storybook"],
  },
  {
    company: "Zone 99 Ltd.",
    role: "Frontend Developer",
    start: "10/2023",
    end: "12/2024",
    highlights: [
      "Improved the iMakeup e-commerce Lighthouse score from 24 to 82.",
      "Reduced the CSS bundle from 74KB to 24KB using PurgeCSS.",
      "Built enterprise applications, dashboards, filtering, pagination, localization, and logistics tools.",
    ],
    // TODO(Moataz): confirm the framework used at Zone 99 before listing it.
    stack: ["PurgeCSS"],
  },
  {
    company: "Skillza Co.",
    role: "Frontend Developer",
    start: "06/2023",
    end: "09/2023",
    highlights: ["Worked on a React-based e-learning platform: dashboards and reusable UI features."],
    stack: ["React"],
  },
];

export const projects: Project[] = [
  {
    name: "Gym Management System",
    summary: "Gym management app with a React frontend and a Node/Express/MongoDB backend secured with JWT authentication.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    links: [{ label: "GitHub", href: "https://github.com/motazmagdy/dr-Bulk-frontend" }],
  },
  {
    name: "Homey Furniture E-Commerce",
    summary: "Multi-role furniture e-commerce platform built with Angular on a MERN backend.",
    stack: ["Angular", "Node.js", "Express", "MongoDB"],
    links: [{ label: "GitHub", href: "https://github.com/motazmagdy/Homey-Furniture-Ecommerce" }],
  },
];

export const skills: SkillGroup[] = [
  { group: "Frontend", items: ["Angular", "React", "TypeScript", "JavaScript", "RxJS", "Signals", "React Hooks", "Context API"] },
  { group: "Styling & UI", items: ["HTML", "CSS", "Sass", "Tailwind", "PrimeNG", "Storybook", "Component libraries"] },
  { group: "Practices", items: ["SSR", "Performance optimization", "Responsive design", "Localization (i18n)", "Theming"] },
  { group: "Backend basics", items: ["Node.js", "Express", "MongoDB", "Ruby on Rails ERB"] },
];

export const credentials: Credential[] = [
  { kind: "Education", title: "Full Stack Web Development Diploma (MERN)", issuer: "ITI", period: "09/2022 – 12/2022" },
  { kind: "Education", title: "BSc Civil Engineering", issuer: "Beni Suef University", period: "2013 – 2018" },
  { kind: "Certification", title: "Agile Foundation Certificate", issuer: "SECC", period: "03/2026" },
  {
    kind: "Teaching",
    title: "Online Coding Instructor (part-time): programming and CS fundamentals for DECI, supervised by MCIT",
    issuer: "Almentor",
    period: "09/2023 – 05/2025",
  },
];

export const languages = ["Arabic (native)", "English (very good)"];

export const sections = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
