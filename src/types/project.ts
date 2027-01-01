export type ProjectStatus = "In progress" | "Concept / prototype" | "Complete";

export type Project = {
  id: string;
  index: string;
  title: string;
  accentTitle: string;
  shortDescription: string;
  overview: string;
  problem: string;
  approach: string;
  architecture: string[];
  decisions: string[];
  status: ProjectStatus;
  statusNote: string;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  visualLabel: string;
  visualTone: "violet" | "cyan";
};
