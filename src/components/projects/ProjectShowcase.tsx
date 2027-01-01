"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Clock3, Code2, ExternalLink, Github, X } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

function getVerifiedGitHubUrl(url: string | null) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if ((parsed.hostname === "github.com" || parsed.hostname === "www.github.com") && parsed.pathname.length > 1) return parsed.toString();
  } catch {
    return null;
  }
  return null;
}

function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  return <div className={`project-art project-art-${project.visualTone} ${compact ? "is-compact" : ""}`} aria-label={`${project.title} visual placeholder`}>
    <div className="project-art-grid" />
    <div className="project-art-orbit" />
    <div className="project-art-panel"><Code2 size={compact ? 16 : 20} /><span>{project.visualLabel.split("\n").map((line) => <span key={line}>{line}</span>)}</span></div>
    <span className="project-art-note">Visual placeholder</span>
  </div>;
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const githubUrl = getVerifiedGitHubUrl(project.githubUrl);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [onClose]);

  return <motion.div className="project-dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" initial={{ opacity: 0, y: 28, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .35, ease: [0.22, 1, 0.36, 1] }}>
      <button className="dialog-close" type="button" onClick={onClose} ref={closeButtonRef} aria-label="Close project details"><X size={18} /></button>
      <div className="dialog-heading"><span className="project-index">{project.index}</span><span className="project-status"><Clock3 size={13} /> {project.status}</span></div>
      <h2 id="project-dialog-title">{project.title}<br /><em>{project.accentTitle}</em></h2>
      <p className="dialog-overview">{project.overview}</p>
      <div className="dialog-columns">
        <div className="dialog-main"><DetailBlock label="Problem being addressed"><p>{project.problem}</p></DetailBlock><DetailBlock label="Technical approach"><p>{project.approach}</p></DetailBlock><DetailBlock label="Architecture overview"><ul>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ul></DetailBlock></div>
        <aside className="dialog-side"><DetailBlock label="Technology stack"><div className="tag-row">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></DetailBlock><DetailBlock label="Implementation decisions"><ul>{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></DetailBlock><div className="dialog-status"><CheckCircle2 size={15} /><p>{project.statusNote}</p></div></aside>
      </div>
      <div className="dialog-actions">{githubUrl ? <a className="button button-ghost" href={githubUrl} target="_blank" rel="noopener noreferrer">View Source Code <Github size={15} /></a> : <span className="button button-disabled" role="status"><Github size={15} /> GitHub repository unavailable</span>}{project.liveUrl ? <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open live project <ExternalLink size={15} /></a> : null}</div>
    </motion.section>
  </motion.div>;
}

function DetailBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="detail-block"><p className="detail-label">{label}</p>{children}</div>;
}

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return <>
    <section className="project-tease section-wrap" id="projects">
      <Reveal><div className="section-heading"><p className="section-kicker">/ 03 — Selected work</p><span className="heading-note">Two projects · Real direction</span></div></Reveal>
      <div className="project-grid" id="project-list">{projects.map((project, index) => <Reveal key={project.id} delay={index * .1}><article className="project-card"><div className="project-card-visual"><ProjectVisual project={project} compact /></div><div className="project-card-content"><div className="project-card-meta"><span className="project-index">{project.index}</span><span className="project-status"><Clock3 size={12} /> {project.status}</span></div><h2>{project.title}<br /><em>{project.accentTitle}</em></h2><p>{project.shortDescription}</p><div className="tag-row">{project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}{project.technologies.length > 4 ? <span>+{project.technologies.length - 4}</span> : null}</div><button className="text-link project-details-button" type="button" onClick={() => setSelectedProject(project)}>View details <ArrowUpRight size={15} /></button></div></article></Reveal>)}</div>
    </section>
    <AnimatePresence>{selectedProject ? <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}</AnimatePresence>
  </>;
}
