import { ArrowDown, ArrowUp, ChevronDown, FolderKanban, Plus, Trash2 } from "lucide-react";
import { useId } from "react";
import type { CVLink, Project } from "./cv";

export function Field({ label, value, change, rows, placeholder, wide, type = "text" }: {
  label: string;
  value: string;
  change: (value: string) => void;
  rows?: number;
  placeholder?: string;
  wide?: boolean;
  type?: "text" | "email" | "url";
}) {
  const inputId = useId();
  const properties = {
    id: inputId, value, placeholder,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(event.target.value),
  };
  return (
    <div className={wide ? "field wide" : "field"}>
      <label htmlFor={inputId}>{label}</label>
      {rows ? <textarea {...properties} rows={rows} maxLength={5000} /> :
        <input {...properties} type={type} maxLength={type === "url" ? 2048 : 500} />}
    </div>
  );
}

export function FieldGroup<T extends object>({ value, change, fields }: {
  value: T;
  change: (value: T) => void;
  fields: { key: Extract<keyof T, string>; label: string; rows?: number; wide?: boolean; type?: "text" | "email" }[];
}) {
  return <div className="field-grid">
    {fields.map(({ key, ...field }) => (
      <Field key={key} {...field} value={String(value[key])} change={(text) => change({ ...value, [key]: text })} />
    ))}
  </div>;
}

export function LinkFields({ links, change }: { links: CVLink[]; change: (links: CVLink[]) => void }) {
  function update(index: number, values: Partial<CVLink>) {
    change(links.map((link, position) => position === index ? { ...link, ...values } : link));
  }

  return <fieldset className="link-fields">
    <legend>Links</legend>
    {links.map((link, index) => (
      <div className="link-row" key={index}>
        <Field label={`Link ${index + 1} label`} value={link.label} change={(label) => update(index, { label })} placeholder="GitHub" />
        <Field label={`Link ${index + 1} URL`} type="url" value={link.url} change={(url) => update(index, { url })} placeholder="https://" />
        <button className="icon-button danger" type="button" aria-label={`Remove link ${index + 1}`}
          onClick={() => change(links.filter((_, position) => position !== index))}><Trash2 size={16} /></button>
      </div>
    ))}
    <button className="button small secondary" type="button" disabled={links.length >= 10} onClick={() => change([...links, { label: "", url: "" }])}>
      <Plus size={15} /> Add link
    </button>
  </fieldset>;
}

export function ProjectCard({ project, open, toggle, change, remove, move, first, last }: {
  project: Project;
  open: boolean;
  toggle: () => void;
  change: (project: Project) => void;
  remove: () => void;
  move: (step: number) => void;
  first: boolean;
  last: boolean;
}) {
  const formId = useId();
  const separator = project.title.indexOf(":");
  const title = separator > 0 ? project.title.slice(0, separator) : project.title;
  const description = separator > 0 ? project.title.slice(separator + 1).trim() : project.role;
  return <article className={open ? "project-card card expanded" : "project-card card"}>
    <h3 className="project-heading">
      <button className="project-toggle" type="button" onClick={toggle} aria-expanded={open} aria-controls={formId}>
        <span className="project-icon"><FolderKanban size={19} /></span>
        <span className="project-text">
          <span className="project-name">{title.trim() || "Untitled project"}</span>
          {description && <span className="project-description">{description}</span>}
        </span>
        <span className={project.kind === "Personal Project" ? "tag personal" : "tag"}>{project.kind}</span>
        <ChevronDown className="chevron" size={16} />
      </button>
    </h3>
    <div id={formId} hidden={!open}>
      {open && <div className="project-fields">
        <div className="field-grid">
          <Field wide label="Project name" value={project.title} change={(title) => change({ ...project, title })} />
          <Field label="Role" value={project.role} change={(role) => change({ ...project, role })} />
          <label className="field">Project type
            <select value={project.kind} onChange={(event) => change({ ...project, kind: event.target.value as Project["kind"] })}>
              <option>Personal Project</option><option>Team Project</option>
            </select>
          </label>
          <Field wide label="Technologies" value={project.tech} change={(tech) => change({ ...project, tech })} />
          <Field wide label="Highlights (one bullet per line)" rows={5} value={project.bullets} change={(bullets) => change({ ...project, bullets })} />
        </div>
        <LinkFields links={project.links} change={(links) => change({ ...project, links })} />
        <div className="project-actions">
          <button className="button small danger" type="button" onClick={remove}><Trash2 size={15} /> Remove project</button>
          <div className="reorder">
            <button className="icon-button" type="button" aria-label="Move project up" onClick={() => move(-1)} disabled={first}><ArrowUp size={16} /></button>
            <button className="icon-button" type="button" aria-label="Move project down" onClick={() => move(1)} disabled={last}><ArrowDown size={16} /></button>
          </div>
        </div>
      </div>}
    </div>
  </article>;
}
