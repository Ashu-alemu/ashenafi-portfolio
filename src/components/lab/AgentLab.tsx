import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ArchitectureExplorer } from "@/components/lab/ArchitectureExplorer";
import { AgentDemoCards } from "@/components/lab/AgentDemoCards";
import { AgentPlayground } from "@/components/lab/AgentPlayground";

export function AgentLab() {
  return <section className="lab-section section-wrap" id="lab">
    <Reveal><div className="section-heading"><p className="section-kicker">/ 04 — AI Agent Laboratory</p><span className="heading-note">Architecture explorer</span></div></Reveal>
    <div className="lab-intro"><Reveal delay={.08}><h2>AI Agent <em>Laboratory</em></h2></Reveal><Reveal delay={.15} className="lab-intro-copy"><p>Exploring intelligent systems, agentic workflows, and the architecture behind autonomous AI applications.</p><p className="lab-context">This laboratory showcases agent architectures, experiments, and intelligent workflow concepts as a way to make the underlying systems easier to understand.</p><a className="text-link" href="#agent-concepts">Explore agent concepts <ArrowUpRight size={15} /></a></Reveal></div>
    <Reveal delay={.12}><ArchitectureExplorer /></Reveal>
    <Reveal delay={.1}><AgentPlayground /></Reveal>
    <Reveal delay={.08}><div className="lab-subheading" id="agent-concepts"><p className="section-kicker">Concept library</p><span>Possible directions for future experiments</span></div></Reveal>
    <AgentDemoCards />
  </section>;
}
