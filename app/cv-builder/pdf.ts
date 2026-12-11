import { jsPDF } from "jspdf";
import type { CV, CVLink } from "./cv";

let fonts: Promise<string[]> | undefined;

function loadFonts() {
  fonts ??= Promise.all(["Regular", "Bold"].map(async (style) => {
    const response = await fetch(`/cv-builder/fonts/NotoSerif-${style}.ttf`);
    if (!response.ok) throw new Error("Could not load the PDF fonts. Try again.");
    const bytes = new Uint8Array(await response.arrayBuffer());
    const chunks: string[] = [];
    for (let index = 0; index < bytes.length; index += 8192) {
      chunks.push(String.fromCharCode(...bytes.subarray(index, index + 8192)));
    }
    return btoa(chunks.join(""));
  })).catch((error) => {
    fonts = undefined;
    throw error;
  });
  return fonts;
}

const line = (value: string) => value.normalize("NFC").trim().replace(/\s+/g, " ");
const combine = (values: string[]) => values.map(line).filter(Boolean).join(" | ");
const bullets = (value: string) => value.split("\n").map(line).filter(Boolean);

function renderDraft(cv: CV, fontData: string[], compact: boolean) {
  const pdf = new jsPDF({ unit: "pt", format: "a4", putOnlyUsedFonts: true, compress: true });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 34;
  const contentWidth = pageWidth - 2 * margin;
  const pageBottom = pageHeight - (compact ? 23 : 29);
  const bodySize = compact ? 9.4 : 10.1;
  let y = compact ? 29 : 34;

  for (const [index, style] of ["normal", "bold"].entries()) {
    const file = `NotoSerif-${style}.ttf`;
    pdf.addFileToVFS(file, fontData[index]);
    pdf.addFont(file, "NotoSerif", style);
  }

  function advance(amount: number) {
    y += amount;
  }

  function setStyle(size: number, bold: boolean) {
    pdf.setFont("NotoSerif", bold ? "bold" : "normal");
    pdf.setFontSize(size);
  }

  function text(value: string, {
    size = bodySize, bold = false, center = false, bullet = false, url,
  }: { size?: number; bold?: boolean; center?: boolean; bullet?: boolean; url?: string } = {}) {
    if (!value) return;
    setStyle(size, bold);
    const indent = bullet ? 10 : 0;
    const lines: string[] = pdf.splitTextToSize(value, contentWidth - indent);
    if (bullet) pdf.text("•", margin, y);
    for (const part of lines) {
      const width = pdf.getTextWidth(part);
      const x = center ? (pageWidth - width) / 2 : margin + indent;
      pdf.text(part, x, y);
      if (url) pdf.link(x, y - size, width, size + 2, { url });
      advance(size * (compact ? 1.18 : 1.23));
    }
  }

  function section(title: string) {
    advance(compact ? 3 : 5);
    text(title.toUpperCase(), { bold: true });
    pdf.setDrawColor(36);
    pdf.setLineWidth(0.5);
    pdf.line(margin, y - 8, pageWidth - margin, y - 8);
  }

  function link(entry: CVLink, center = false) {
    const target = entry.url.trim();
    if (!target) return;
    const url = URL.canParse(target) ? new URL(target) : null;
    if (!url || !["http:", "https:", "mailto:"].includes(url.protocol)) {
      throw new Error(`Enter a full URL for “${entry.label.trim() || target}”.`);
    }
    pdf.setTextColor(28, 69, 143);
    text(line(entry.label) || target, { size: bodySize - 0.6, center, url: url.href });
    pdf.setTextColor(0);
  }

  const { profile, objective, education, experience, skills, projects, languages } = cv;
  text(line(profile.name), { size: 21, bold: true, center: true });
  text(line(profile.headline), { center: true });
  text(combine([profile.location, profile.email, profile.phone]), { center: true, size: bodySize - 0.5 });
  profile.links.forEach((entry) => link(entry, true));

  if (line(objective)) {
    section("Career Objective");
    text(line(objective));
  }
  if (Object.values(education).some(line)) {
    section("Education");
    text(combine([education.school, education.dates]), { bold: true });
    text(line(education.degree));
    text(line(education.coursework));
  }
  if (Object.values(experience).some(line)) {
    section("Work Experience");
    text(combine([experience.company, experience.dates]), { bold: true });
    text(line(experience.details));
    bullets(experience.bullets).forEach((item) => text(item, { bullet: true }));
  }
  const categories = skills.filter(({ label, details }) => line(label) || line(details));
  if (categories.length) {
    section("Technical Skills");
    categories.forEach(({ label, details }) => text([line(label), line(details)].filter(Boolean).join(": ")));
  }
  const entries = projects.filter((project) => [project.title, project.role, project.tech, project.bullets, ...project.links.map(({ url }) => url)].some(line));
  if (entries.length) {
    section("Projects");
    for (const project of entries) {
      if (!line(project.title)) throw new Error("Enter a name for each project with content.");
      advance(compact ? 1 : 3);
      text(line(project.title), { bold: true });
      text(combine([project.role, project.kind, project.tech]), { size: bodySize - 0.5 });
      project.links.forEach((entry) => link(entry));
      bullets(project.bullets).forEach((item) => text(item, { bullet: true }));
    }
  }
  if (Object.values(languages).some(line)) {
    section("Languages");
    text(combine([languages.score, languages.level, languages.notes]));
  }

  return y <= pageBottom ? pdf.output("blob") : null;
}

export async function generatePDF(cv: CV) {
  if (!line(cv.profile.name)) throw new Error("Enter your full name in Contact details.");
  const fontData = await loadFonts();
  const regular = renderDraft(cv, fontData, false);
  if (regular) return { file: regular, compact: false };

  const compact = renderDraft(cv, fontData, true);
  if (!compact) throw new Error("This CV exceeds one A4 page. Shorten a few sections and try again.");
  return { file: compact, compact: true };
}
