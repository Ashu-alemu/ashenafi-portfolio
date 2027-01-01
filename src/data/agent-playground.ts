import type { PlaygroundAgent } from "@/types/agent-playground";

export const playgroundAgents: PlaygroundAgent[] = [
  {
    id: "research",
    label: "Research Agent",
    description: "A concept for organizing a research task into sources, evidence, and a structured summary.",
    stages: [
      { label: "Task received", note: "Reading the submitted research prompt." },
      { label: "Understanding request", note: "Identifying the topic, scope, and desired format." },
      { label: "Planning workflow", note: "Creating a source-review and synthesis outline." },
      { label: "Selecting tools", note: "Conceptually selecting search and note-taking tools." },
      { label: "Processing information", note: "Organizing illustrative evidence into themes." },
      { label: "Generating result", note: "Drafting a structured sample research summary." },
      { label: "Completed", note: "Frontend simulation complete." },
    ],
  },
  {
    id: "document",
    label: "Document Intelligence Agent",
    description: "A concept for turning an incoming document into a structured extraction preview and review checklist.",
    stages: [
      { label: "Task received", note: "Reading the requested document operation." },
      { label: "Understanding request", note: "Mapping the requested fields and document type." },
      { label: "Planning workflow", note: "Defining extraction, normalization, and review steps." },
      { label: "Selecting tools", note: "Conceptually selecting OCR and document parsing tools." },
      { label: "Processing information", note: "Grouping illustrative fields for human review." },
      { label: "Generating result", note: "Preparing a sample document extraction preview." },
      { label: "Completed", note: "Frontend simulation complete." },
    ],
  },
  {
    id: "business",
    label: "Business Workflow Agent",
    description: "A concept for breaking a repetitive business request into coordinated tasks and hand-offs.",
    stages: [
      { label: "Task received", note: "Reading the submitted workflow request." },
      { label: "Understanding request", note: "Identifying actors, inputs, and completion criteria." },
      { label: "Planning workflow", note: "Sequencing the proposed business process." },
      { label: "Selecting tools", note: "Conceptually selecting approved workflow integrations." },
      { label: "Processing information", note: "Checking dependencies and possible hand-offs." },
      { label: "Generating result", note: "Drafting a sample workflow plan for review." },
      { label: "Completed", note: "Frontend simulation complete." },
    ],
  },
  {
    id: "assistant",
    label: "Personal AI Assistant",
    description: "A concept for turning an everyday request into an organized list of information, tasks, and follow-up actions.",
    stages: [
      { label: "Task received", note: "Reading the personal workflow request." },
      { label: "Understanding request", note: "Separating information needs from action items." },
      { label: "Planning workflow", note: "Organizing tasks by priority and dependency." },
      { label: "Selecting tools", note: "Conceptually selecting calendar or notes capabilities." },
      { label: "Processing information", note: "Grouping the request into an actionable outline." },
      { label: "Generating result", note: "Preparing a sample task organization." },
      { label: "Completed", note: "Frontend simulation complete." },
    ],
  },
];
