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
