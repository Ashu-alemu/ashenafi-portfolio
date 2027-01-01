import { Bot, FileSearch, ListChecks, Sparkles } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const agents = [
  { title: "Research Agent", icon: FileSearch, description: "An agent concept for researching topics, collecting information, and producing structured summaries." },
  { title: "Document Intelligence Agent", icon: Sparkles, description: "An agent concept for document understanding, information extraction, and intelligent document workflows." },
  { title: "Business Workflow Agent", icon: ListChecks, description: "An agent concept for automating repetitive business processes and coordinating workflow tasks." },
  { title: "Personal AI Assistant", icon: Bot, description: "An agent concept for helping users manage information, tasks, and everyday workflows." },
];

export function AgentDemoCards() {
  return <div className="agent-demo-grid">{agents.map((agent, index) => { const Icon = agent.icon; return <Reveal key={agent.title} delay={index * .07}><article className="agent-demo-card"><div className="agent-demo-top"><span className="agent-demo-icon"><Icon size={17} /></span><span className="agent-demo-status">Concept</span></div><h3>{agent.title}</h3><p>{agent.description}</p><span className="agent-demo-note">No live execution connected</span></article></Reveal>; })}</div>;
}
