import type { Metadata } from "next";
import Editor from "./editor";
import "./editor.css";

export const metadata: Metadata = {
  title: "CV Builder",
  description: "Build, preview, and download a one-page CV.",
  alternates: { canonical: "/cv-builder" },
};

export default function CVBuilderPage() {
  return <Editor />;
}
