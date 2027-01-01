"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bot, BrainCircuit, Cable, Database, FileInput, Globe, Send } from "lucide-react";
import { ArchitectureNode, type ArchitectureNodeData } from "@/components/lab/ArchitectureNode";

const architectureNodes: ArchitectureNodeData[] = [
  { id: "input", label: "User Input", shortLabel: "User input", responsibility: "Receives the user’s goal, question, or instruction and gives the system a starting point.", communication: "Passes a structured request to the orchestrator, including any available context or constraints.", example: "A user asks the system to summarize a set of project documents.", icon: FileInput },
  { id: "orchestrator", label: "Agent / Orchestrator", shortLabel: "Agent / orchestrator", responsibility: "Coordinates the workflow, keeps track of the current objective, and decides which capabilities are relevant.", communication: "Routes the request to reasoning, tools, memory, and output stages instead of treating every task as a single prompt.", example: "The orchestrator identifies that document search and extraction are needed before drafting a response.", icon: Bot },
  { id: "reasoning", label: "Reasoning and Planning", shortLabel: "Reasoning + planning", responsibility: "Breaks a larger objective into steps and evaluates what should happen next.", communication: "Sends planned actions to tools and integrations, then receives results for the next decision.", example: "The system plans: find relevant files, extract key fields, compare them, and prepare a summary.", icon: BrainCircuit },
  { id: "tools", label: "Tools", shortLabel: "Tools", responsibility: "Provides controlled capabilities that let an agent work with software, files, or services.", communication: "Receives an explicit action request and returns a result, error, or permission boundary to the orchestrator.", example: "A document parser, search function, calculator, or database query is invoked as a bounded tool.", icon: Cable },
  { id: "memory", label: "Memory", shortLabel: "Memory + context", responsibility: "Supplies relevant prior information and preserves useful state for the current workflow.", communication: "Retrieves context for planning and stores selected results according to the application’s data policy.", example: "The system retrieves a previous project preference or relevant document chunk before continuing.", icon: Database },
  { id: "integrations", label: "APIs and Integrations", shortLabel: "APIs + integrations", responsibility: "Connects the workflow to external systems when an authorized integration is available.", communication: "Exposes authenticated, well-defined interfaces and returns structured external data to the workflow.", example: "A permitted CRM, calendar, or internal service becomes a tool the agent can coordinate with.", icon: Globe },
  { id: "output", label: "Response / Output", shortLabel: "Response / output", responsibility: "Turns the workflow result into a useful response, artifact, or next action for the user.", communication: "Receives the completed context and communicates results with clear boundaries around uncertainty.", example: "The user receives a structured summary with source references and any unresolved questions called out.", icon: Send },
];

export function ArchitectureExplorer() {
  const [selectedId, setSelectedId] = useState(architectureNodes[1].id);
  const selectedNode = architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[1];
  const prefersReducedMotion = useReducedMotion();

  return <div className="architecture-explorer">
    <div className="architecture-flow" aria-label="Interactive agent architecture">
      <div className="architecture-flow-line" aria-hidden="true" />
      {architectureNodes.map((node, index) => <div className="architecture-step" key={node.id}><ArchitectureNode node={node} selected={selectedNode.id === node.id} onSelect={setSelectedId} index={index} />{index < architectureNodes.length - 1 ? <span className="architecture-arrow" aria-hidden="true">↓</span> : null}</div>)}
    </div>
    <AnimatePresence mode="wait">
      <motion.aside className="architecture-detail" key={selectedNode.id} initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: .3 }} aria-live="polite">
        <div className="architecture-detail-top"><span className="section-kicker">Selected component</span><span className="architecture-detail-count">{String(architectureNodes.indexOf(selectedNode) + 1).padStart(2, "0")} / 07</span></div>
        <h3>{selectedNode.label}</h3>
        <div className="architecture-detail-block"><span>Responsibility</span><p>{selectedNode.responsibility}</p></div>
        <div className="architecture-detail-block"><span>Communication</span><p>{selectedNode.communication}</p></div>
        <div className="architecture-example"><span>Practical example</span><p>{selectedNode.example}</p></div>
      </motion.aside>
    </AnimatePresence>
  </div>;
}
