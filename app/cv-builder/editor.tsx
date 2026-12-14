"use client";

import {
  ArrowDownToLine, ArrowRight, BriefcaseBusiness, Check, CodeXml, ContactRound, Eye, FileText,
  FolderKanban, GraduationCap, Languages, LoaderCircle, Plus, Target, Trash2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { cvSchema, defaultCV, sampleCV, type CV, type Project } from "./cv";
import { Field, FieldGroup, LinkFields, ProjectCard } from "./fields";

const draftKey = "vinguyen:cv-builder:v1";

const sections = [
  { key: "profile", label: "Contact details", icon: ContactRound },
  { key: "objective", label: "Career objective", icon: Target },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "experience", label: "Work experience", icon: BriefcaseBusiness },
  { key: "skills", label: "Technical skills", icon: CodeXml },
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "languages", label: "Languages", icon: Languages },
] as const;

type Section = (typeof sections)[number]["key"];
function subscribeToDraft(change: () => void) {
  window.addEventListener("storage", change);
  return () => window.removeEventListener("storage", change);
}

function readDraft() {
  try {
    return localStorage.getItem(draftKey);
  } catch {
    return null;
  }
}

const emptyDraftSnapshot = () => null;

function decodeDraft(stored: string | null) {
  if (!stored) return defaultCV;
  try {
    const parsed = cvSchema.safeParse(JSON.parse(stored));
    return parsed.success ? parsed.data : defaultCV;
  } catch {
    return defaultCV;
  }
}

type RenderedPDF = { url: string; compact: boolean; snapshot: string };

function downloadPDF(url: string, name: string) {
  const link = document.createElement("a");
  link.href = url;
  const filename = name.trim().replace(/[^\p{L}\p{N}-]+/gu, "-").replace(/^-|-$/g, "");
  link.download = `${filename || "My"}-CV.pdf`;
  link.click();
}

export default function Editor() {
  const [editedCV, setCV] = useState<CV | null>(null);
  const [sampleDraft, setSampleDraft] = useState<CV | null>(null);
  const stored = useSyncExternalStore(subscribeToDraft, readDraft, emptyDraftSnapshot);
  const savedCV = useMemo(() => decodeDraft(stored), [stored]);
  const cv = sampleDraft ?? editedCV ?? savedCV;
  const [active, setActive] = useState<Section>("profile");
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [removedProject, setRemovedProject] = useState<{ item: Project; index: number } | null>(null);
  const [pdf, setPDF] = useState<RenderedPDF | null>(null);
  const [busy, setBusy] = useState<"preview" | "export" | null>(null);
  const [error, setError] = useState("");
  const [saveFailed, setSaveFailed] = useState(false);
  const previewRef = useRef<HTMLElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const snapshot = JSON.stringify(cv);
  const current = pdf?.snapshot === snapshot;

  useEffect(() => {
    const url = pdf?.url;
    return () => { if (url) URL.revokeObjectURL(url); };
  }, [pdf?.url]);

  function update<K extends keyof CV>(key: K, value: CV[K]) {
    const next = { ...cv, [key]: value };
    setError("");
    if (sampleDraft) {
      setSampleDraft(next);
      return;
    }
    setCV(next);
    try {
      localStorage.setItem(draftKey, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }

  function changeSample(next: CV | null) {
    setSampleDraft(next);
    setOpenProject(null);
    setRemovedProject(null);
    setPDF(null);
    setError("");
    if (next) void render("preview", next);
  }

  function addProject() {
    const project: Project = {
      id: crypto.randomUUID(), title: "", role: "", kind: "Personal Project", tech: "", links: [], bullets: "",
    };
    update("projects", [...cv.projects, project]);
    setOpenProject(project.id);
    requestAnimationFrame(() => {
      const field = editorRef.current?.querySelector<HTMLInputElement>(".expanded input");
      field?.focus();
    });
  }

  function moveProject(index: number, step: number) {
    const projects = [...cv.projects];
    const [project] = projects.splice(index, 1);
    projects.splice(index + step, 0, project);
    update("projects", projects);
  }

  async function render(action: "preview" | "export", draft = cv) {
    if (busy) return;
    setError("");
    if (window.matchMedia("(max-width: 960px)").matches) {
      previewRef.current?.scrollIntoView({ block: "start" });
    }
    setBusy(action);
    try {
      let result = draft === cv && current ? pdf : null;
      if (!result) {
        const { generatePDF } = await import("./pdf");
        const { file, compact } = await generatePDF(draft);
        result = { url: URL.createObjectURL(file), compact, snapshot: JSON.stringify(draft) };
        setPDF(result);
      }
      if (action === "export") downloadPDF(result.url, draft.profile.name);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not generate the PDF.");
    } finally {
      setBusy(null);
    }
  }

  const section = sections.find(({ key }) => key === active)!;

  return <div className="portfolio-cv" ref={editorRef}>
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <span className="brand-mark"><FileText size={22} strokeWidth={2.1} /></span>
          <span>CV Builder</span>
        </div>
        <div className="toolbar">
          <button className="button secondary" onClick={() => void render("preview")} disabled={busy !== null}>
            {busy === "preview" ? <LoaderCircle className="spinner" size={17} /> : <Eye size={17} />}
            Preview
          </button>
          <button className="button primary" onClick={() => void render("export")} disabled={busy !== null}>
            {busy === "export" ? <LoaderCircle className="spinner" size={17} /> : <ArrowDownToLine size={17} />}
            Export PDF
          </button>
        </div>
      </div>
    </header>
    <div className="workspace">
      <div className="workspace-heading">
        <div>
          <h1>Build your CV</h1>
          <p>Add your details and projects, then download a one-page PDF.</p>
        </div>
        <div className="draft-controls">
          <div className="sample-actions">
            <button type="button" className="button small secondary" onClick={() => changeSample(sampleCV)} disabled={sampleDraft !== null || busy !== null}>
              Fill sample data
            </button>
            <button type="button" className="button small secondary" onClick={() => changeSample(null)} disabled={sampleDraft === null || busy !== null}>
              Clear sample data
            </button>
          </div>
          <p className="save-indicator" role="status">{sampleDraft ? "Sample data · Temporary" : saveFailed ? "Local saving unavailable" : <><Check size={15} /> Local draft · Autosave</>}</p>
        </div>
      </div>
      <div className="editor-layout">
        <nav className="section-nav card" aria-label="CV sections">
          <h2>Sections</h2>
          {sections.map(({ key, label, icon: Icon }) => <button
            key={key} type="button" aria-current={key === active ? "true" : undefined}
            className={key === active ? "nav-button active" : "nav-button"} onClick={() => setActive(key)}>
            <Icon size={18} /> <span>{label}</span>
            {key === active && <ArrowRight className="nav-arrow" size={14} />}
          </button>)}
        </nav>

        <section className="edit-column" aria-labelledby="section-heading">
          <div className="section-heading">
            <div>
              <h2 id="section-heading">{section.label}</h2>
              {active === "projects" && <p>{cv.projects.length} {cv.projects.length === 1 ? "project" : "projects"}</p>}
            </div>
            {active === "projects" && <button className="button primary" onClick={addProject} disabled={cv.projects.length >= 30}>
              <Plus size={17} /> Add project
            </button>}
          </div>

          {active === "projects" ? <div className="project-list">
            {cv.projects.length === 0 && <p className="card empty-projects">Use Add project to create your first project.</p>}
            {cv.projects.map((project, index) => <ProjectCard key={project.id} project={project}
              open={openProject === project.id} toggle={() => setOpenProject(openProject === project.id ? null : project.id)}
              change={(next) => update("projects", cv.projects.map((item) => item.id === project.id ? next : item))}
              remove={() => {
                setRemovedProject({ item: project, index });
                setOpenProject(null);
                update("projects", cv.projects.filter((item) => item.id !== project.id));
              }}
              move={(step) => moveProject(index, step)} first={index === 0} last={index === cv.projects.length - 1}
            />)}
            {removedProject && <div className="undo" role="status">
              Project removed
              <button className="button small secondary" disabled={cv.projects.length >= 30} onClick={() => {
                const projects = [...cv.projects];
                projects.splice(removedProject.index, 0, removedProject.item);
                update("projects", projects);
                setOpenProject(removedProject.item.id);
                setRemovedProject(null);
              }}>Undo</button>
            </div>}
          </div> : <div className="card section-form">
            {active === "profile" && <>
              <FieldGroup value={cv.profile} change={(value) => update("profile", value)} fields={[
                { key: "name", label: "Full name", wide: true },
                { key: "headline", label: "Headline", wide: true },
                { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone" },
                { key: "location", label: "Location", wide: true },
              ]} />
              <LinkFields links={cv.profile.links} change={(links) => update("profile", { ...cv.profile, links })} />
            </>}
            {active === "objective" && <Field label="Objective" rows={8} value={cv.objective} change={(value) => update("objective", value)} />}
            {active === "education" && <FieldGroup value={cv.education} change={(value) => update("education", value)} fields={[
              { key: "school", label: "Institution", wide: true }, { key: "degree", label: "Degree and GPA" },
              { key: "dates", label: "Dates" }, { key: "coursework", label: "Coursework", rows: 4, wide: true },
            ]} />}
            {active === "experience" && <FieldGroup value={cv.experience} change={(value) => update("experience", value)} fields={[
              { key: "company", label: "Company" }, { key: "dates", label: "Dates" },
              { key: "details", label: "Role and technologies", wide: true },
              { key: "bullets", label: "Highlights (one bullet per line)", rows: 7, wide: true },
            ]} />}
            {active === "skills" && <>
              <div className="skill-list">{cv.skills.map((skill, index) => <div className="skill-row" key={index}>
                <FieldGroup value={skill} change={(value) => update("skills", cv.skills.map((item, position) => position === index ? value : item))}
                  fields={[{ key: "label", label: `Category ${index + 1}` }, { key: "details", label: `Skills in category ${index + 1}` }]} />
                <button className="icon-button danger" aria-label={`Remove category ${index + 1}`}
                  onClick={() => update("skills", cv.skills.filter((_, position) => position !== index))}><Trash2 size={16} /></button>
              </div>)}</div>
              <button className="button secondary small" disabled={cv.skills.length >= 20} onClick={() => update("skills", [...cv.skills, { label: "", details: "" }])}><Plus size={15} /> Add category</button>
            </>}
            {active === "languages" && <FieldGroup value={cv.languages} change={(value) => update("languages", value)} fields={[
              { key: "score", label: "Test score" }, { key: "level", label: "Language and proficiency" },
              { key: "notes", label: "Additional details", rows: 4, wide: true },
            ]} />}
          </div>}
        </section>

        <aside ref={previewRef} className="preview-panel card" aria-labelledby="preview-heading" aria-busy={busy !== null}>
          <div className="preview-heading">
            <div><FileText size={18} /><h2 id="preview-heading">PDF preview</h2></div>
            <div>
              {pdf && <a className="preview-link" href={pdf.url} target="_blank" rel="noreferrer">Open PDF</a>}
              <span className="format">A4</span>
            </div>
          </div>
          <div className="paper-area" data-lenis-prevent>
            {pdf ? <iframe className="paper" src={`${pdf.url}#toolbar=0&view=FitH`} title="CV PDF preview" /> :
              <div className="paper paper-placeholder"><FileText size={29} /><span>{busy ? "Generating PDF…" : "Your PDF will appear here"}</span></div>}
          </div>
          <div className="preview-footer" aria-live="polite">
            {error ? <p className="notice error" role="alert">{error}</p> :
              busy ? <p>{busy === "export" ? "Preparing PDF…" : "Generating preview…"}</p> :
              pdf && !current ? <p className="notice">Draft changed. Select Preview to refresh.</p> :
              pdf ? <p><Check size={15} /> 1 page{pdf.compact ? " · Compact spacing" : ""}</p> :
              <p>Draft data stays in this browser.</p>}
          </div>
        </aside>
      </div>
    </div>
  </div>;
}
