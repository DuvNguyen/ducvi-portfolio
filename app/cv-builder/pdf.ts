import { jsPDF } from "jspdf";
import type { CV, CVLink } from "./cv";

const fontFiles = {
  normal: "CVRoman-Regular",
  bold: "CVRoman-Bold",
  italic: "CVRoman-Italic",
  heading: "CVRoman-Heading",
  fallback: "NotoSerif-Regular",
  fallbackBold: "NotoSerif-Bold",
} as const;

type Font = keyof typeof fontFiles;
type PrintStyle = "normal" | "bold" | "italic" | "heading";
type Run = { value: string; style?: PrintStyle; url?: string };
type Word = { value: string; font: Font; url?: string; gap: number; width: number };
type TextOptions = {
  size?: number;
  step?: number;
  after?: number;
  x?: number;
  width?: number;
  align?: "left" | "center" | "right" | "justify";
};

let fonts: Promise<[Font, string][]> | undefined;

function loadFonts() {
  fonts ??= Promise.all((Object.keys(fontFiles) as Font[]).map(async (font): Promise<[Font, string]> => {
    const response = await fetch(`/cv-builder/fonts/${fontFiles[font]}.ttf`);
    if (!response.ok) throw new Error("Could not load the PDF fonts. Try again.");
    const bytes = new Uint8Array(await response.arrayBuffer());
    const chunks: string[] = [];
    for (let index = 0; index < bytes.length; index += 8192) {
      chunks.push(String.fromCharCode(...bytes.subarray(index, index + 8192)));
    }
    return [font, btoa(chunks.join(""))];
  })).catch((error) => {
    fonts = undefined;
    throw error;
  });
  return fonts;
}

const line = (value: string) => value.normalize("NFC").trim().replace(/\s+/g, " ");
const bullets = (value: string) => value.split("\n").map(line).filter(Boolean);

function joined(runs: Run[]) {
  return runs.filter(({ value }) => value).flatMap((run, index) =>
    index === 0 ? [run] : [{ value: " | ", style: run.style }, run],
  );
}

function link(entry: CVLink, style?: PrintStyle): Run {
  const target = entry.url.trim();
  if (!target) return { value: "" };
  const url = URL.canParse(target) ? new URL(target) : null;
  if (!url || !["http:", "https:", "mailto:"].includes(url.protocol)) {
    throw new Error(`Enter a full URL for “${entry.label.trim() || target}”.`);
  }
  return { value: line(entry.label) || target, url: url.href, style };
}

function renderDraft(cv: CV, fontData: [Font, string][], compact: boolean) {
  const pdf = new jsPDF({ unit: "pt", format: "a4", putOnlyUsedFonts: true, compress: true });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - 2 * margin;
  const pageBottom = pageHeight - 34;
  const bodySize = compact ? 8.5 : 9;
  const leading = compact ? 9.5 : 10.3;
  let y = 40;

  for (const [font, data] of fontData) {
    const file = `${fontFiles[font]}.ttf`;
    pdf.addFileToVFS(file, data);
    pdf.addFont(file, fontFiles[font], "normal");
  }

  function chooseFont(value: string, style: PrintStyle): Font {
    pdf.setFont(fontFiles[style], "normal");
    const { metadata } = pdf.getFont() as {
      metadata: { characterToGlyph: (character: number) => number };
    };
    const supported = Array.from(value).every((character) => metadata.characterToGlyph(character.charCodeAt(0)) > 0);
    if (supported) return style;
    return style === "bold" || style === "heading" ? "fallbackBold" : "fallback";
  }

  function wrap(runs: Run[], width: number) {
    const rows: { words: Word[]; width: number }[] = [];
    let words: Word[] = [];
    let used = 0;
    let space = false;

    function endRow() {
      if (words.length) rows.push({ words, width: used });
      words = [];
      used = 0;
    }

    for (const { value, style = "normal", url } of runs) {
      for (const token of value.match(/\S+| +/g) ?? []) {
        if (token.startsWith(" ")) {
          space = true;
          continue;
        }

        const font = chooseFont(token, style);
        pdf.setFont(fontFiles[font], "normal");
        const gap = space && words.length ? pdf.getTextWidth(" ") : 0;
        const parts: string[] = pdf.getTextWidth(token) > width ? pdf.splitTextToSize(token, width) : [token];

        for (const [index, part] of parts.entries()) {
          const partWidth = pdf.getTextWidth(part);
          if (index > 0 || used + gap + partWidth > width) endRow();
          const wordGap = words.length ? gap : 0;
          words.push({ value: part, font, url, gap: wordGap, width: partWidth });
          used += wordGap + partWidth;
        }
        space = false;
      }
    }
    endRow();
    return rows;
  }

  function text(input: string | Run[], {
    size = bodySize, step = leading, after = step, x = margin, width = contentWidth, align = "left",
  }: TextOptions = {}) {
    pdf.setFontSize(size);
    const runs = typeof input === "string" ? [{ value: input }] : input;
    const rows = wrap(runs, width);
    for (const [index, row] of rows.entries()) {
      const slack = width - row.width;
      const gaps = row.words.filter(({ gap }) => gap > 0).length;
      const extra = align === "justify" && index < rows.length - 1 && gaps ? slack / gaps : 0;
      let cursor = x + (align === "center" ? slack / 2 : align === "right" ? slack : 0);
      let span: Word | undefined;

      function drawSpan(word: Word) {
        pdf.setFont(fontFiles[word.font], "normal");
        pdf.setTextColor(word.url ? "#0000ff" : "#000000");
        pdf.text(word.value, cursor, y);
        if (word.url) pdf.link(cursor, y - size, word.width, size + 2, { url: word.url });
        cursor += word.width;
      }

      for (const word of row.words) {
        if (span && !extra && span.font === word.font && span.url === word.url) {
          span.value += (word.gap ? " " : "") + word.value;
          span.width += word.gap + word.width;
          continue;
        }
        if (span) drawSpan(span);
        cursor += word.gap ? word.gap + extra : 0;
        span = { ...word };
      }
      if (span) drawSpan(span);
      y += index === rows.length - 1 ? after : step;
    }
  }

  function section(title: string) {
    y += compact ? 6 : 8.5;
    text([{ value: title.toUpperCase(), style: "heading" }], { size: compact ? 11.5 : 12, step: compact ? 13 : 14.4 });
  }

  function datedTitle(title: string, date: string) {
    const name = [{ value: line(title), style: "bold" }] satisfies Run[];
    const dates = line(date);
    if (!dates) {
      text(name, { step: leading - 1 });
      return;
    }
    pdf.setFont(fontFiles[chooseFont(dates, "normal")], "normal");
    pdf.setFontSize(bodySize);
    const dateWidth = Math.min(contentWidth / 2, pdf.getTextWidth(dates) + 1);
    const start = y;
    text(name, { width: contentWidth - dateWidth - 12, step: leading - 1 });
    const titleEnd = y;
    y = start;
    text(dates, { x: pageWidth - margin - dateWidth, width: dateWidth, align: "right", step: leading - 1 });
    y = Math.max(y, titleEnd);
  }

  function bulletList(items: string[]) {
    for (const item of items) {
      text("•", { x: margin + 1.6, after: 0 });
      text(item, { x: margin + 11, width: contentWidth - 11, align: "justify" });
    }
  }

  const { profile, objective, education, experience, skills, projects, languages } = cv;
  text([{ value: line(profile.name).toUpperCase(), style: "heading" }], { size: 14.4, step: 16, after: 9.5, align: "center" });
  text(line(profile.headline), { step: 12.3, align: "center" });
  const email = line(profile.email);
  text(joined([
    { value: line(profile.location) },
    { value: email, url: email.includes("@") ? `mailto:${email}` : undefined },
    { value: line(profile.phone) },
  ]), { step: 11.3, align: "center" });
  text(joined(profile.links.map((entry) => link(entry))), { step: 15.4, align: "center" });

  if (line(objective)) {
    section("Career Objective");
    text(line(objective), { align: "justify" });
  }
  if (Object.values(education).some(line)) {
    section("Education");
    datedTitle(education.school, education.dates);
    text([{ value: line(education.degree), style: "italic" }]);
    text(line(education.coursework));
  }
  if (Object.values(experience).some(line)) {
    section("Work Experience");
    datedTitle(experience.company, experience.dates);
    text([{ value: line(experience.details), style: "italic" }]);
    bulletList(bullets(experience.bullets));
  }
  const categories = skills.filter(({ label, details }) => line(label) || line(details));
  if (categories.length) {
    section("Technical Skills");
    for (const { label, details } of categories) {
      const category = line(label);
      const description = line(details);
      text([
        { value: category && (description ? `${category}: ` : category), style: "bold" },
        { value: description },
      ]);
    }
  }
  const entries = projects.filter((project) => [project.title, project.role, project.tech, project.bullets, ...project.links.map(({ url }) => url)].some(line));
  if (entries.length) {
    section("Projects");
    for (const project of entries) {
      if (!line(project.title)) throw new Error("Enter a name for each project with content.");
      text([{ value: line(project.title), style: "bold" }], { step: leading - 2 });
      text(joined([
        { value: line(project.role), style: "italic" },
        { value: project.kind, style: "italic" },
        { value: line(project.tech) ? `Tech: ${line(project.tech)}` : "", style: "italic" },
        ...project.links.map((entry) => link(entry, "italic")),
      ]), { align: "justify" });
      const highlights = bullets(project.bullets);
      if (highlights.length) y += compact ? 5 : 8;
      bulletList(highlights);
      y += compact ? 1 : 2;
    }
  }
  if (Object.values(languages).some(line)) {
    section("Languages");
    text([{ value: line(languages.score), style: "bold" }], { step: leading - 2 });
    text([{ value: line(languages.level), style: "italic" }], { step: leading - 1 });
    text(line(languages.notes), { align: "justify" });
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
