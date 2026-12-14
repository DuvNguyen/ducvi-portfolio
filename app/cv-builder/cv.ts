import { z } from "zod";

const line = z.string().max(500);
const paragraph = z.string().max(5000);
const links = z.array(z.object({ label: line, url: z.string().max(2048) })).max(10);

export const projectSchema = z.object({
  id: z.string(),
  title: line,
  role: line,
  kind: z.enum(["Personal Project", "Team Project"]),
  tech: line,
  links,
  bullets: paragraph,
});

export const cvSchema = z.object({
  profile: z.object({ name: line, headline: line, location: line, email: line, phone: line, links }),
  objective: paragraph,
  education: z.object({ school: line, dates: line, degree: line, coursework: paragraph }),
  experience: z.object({ company: line, dates: line, details: line, bullets: paragraph }),
  skills: z.array(z.object({ label: line, details: line })).max(20),
  projects: z.array(projectSchema).max(30),
  languages: z.object({ score: line, level: line, notes: paragraph }),
});

export type CV = z.infer<typeof cvSchema>;
export type Project = z.infer<typeof projectSchema>;
export type CVLink = z.infer<typeof links>[number];
export const defaultCV: CV = {
  profile: { name: "", headline: "", location: "", email: "", phone: "", links: [] },
  objective: "",
  education: { school: "", dates: "", degree: "", coursework: "" },
  experience: { company: "", dates: "", details: "", bullets: "" },
  skills: [{ label: "", details: "" }],
  projects: [],
  languages: { score: "", level: "", notes: "" },
};

export const sampleCV: CV = {
  profile: {
    name: "Linh Tran",
    headline: "Software Developer",
    location: "Ho Chi Minh City, Vietnam",
    email: "linh.tran@example.com",
    phone: "+1 202 555 0142",
    links: [{ label: "Portfolio", url: "https://example.com/portfolio" }],
  },
  objective: "Build web applications that make everyday tasks easier, with a focus on accessible interfaces and maintainable APIs.",
  education: {
    school: "Example University",
    dates: "2020 - 2024",
    degree: "B.S. in Computer Science",
    coursework: "Database Systems, Web Development, and Software Testing",
  },
  experience: {
    company: "Example Studio",
    dates: "Jun 2024 - Present",
    details: "Junior Software Developer | TypeScript, React, and PostgreSQL",
    bullets: "Built a dashboard for support staff to review and assign incoming requests.\nAdded integration tests for account and notification workflows.",
  },
  skills: [
    { label: "Languages", details: "TypeScript, JavaScript, SQL" },
    { label: "Frameworks and tools", details: "React, Next.js, PostgreSQL, Git" },
  ],
  projects: [{
    id: "sample-reading-list",
    title: "Reading List",
    role: "Full-stack Developer",
    kind: "Personal Project",
    tech: "Next.js, TypeScript, PostgreSQL",
    links: [{ label: "Project demo", url: "https://example.com/reading-list" }],
    bullets: "Built a reading tracker with saved lists and filters for reading status.\nAdded keyboard navigation and export to CSV.",
  }],
  languages: {
    score: "IELTS 7.0",
    level: "Vietnamese (native), English (professional working proficiency)",
    notes: "Write technical documentation in English.",
  },
};
