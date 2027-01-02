import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import { ParticleField } from "@/components/animations/ParticleField";
import { Reveal } from "@/components/animations/Reveal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { AgentLab } from "@/components/lab/AgentLab";

export default function Home() {
  return <main className="site-shell">
    <ParticleField />
    <div className="ambient ambient-one" aria-hidden="true" /><div className="ambient ambient-two" aria-hidden="true" />
    <SiteHeader />

    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <Reveal><p className="eyebrow"><span className="status-dot" /> Available for meaningful builds</p></Reveal>
        <Reveal delay={0.08}><h1>Building digital experiences.<br /><em>Engineering intelligent systems.</em></h1></Reveal>
        <Reveal delay={0.16}><p className="hero-intro">Full-stack software engineer crafting thoughtful products, resilient systems, and AI-powered workflows for problems that matter.</p></Reveal>
        <Reveal delay={0.23}><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a><a className="button button-ghost" href="mailto:ashenafilakew721@gmail.com">Email Me <Mail size={17} /></a></div></Reveal>
        <Reveal delay={0.3}><div className="social-row" aria-label="Social links"><a href="https://github.com/Ashu-alemu" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={17} /></a><a href="https://www.linkedin.com/in/ashenafi-lakew-062a56305/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a><a href="mailto:ashenafilakew721@gmail.com" aria-label="Email Ashenafi"><Mail size={17} /></a><span className="social-rule" /><span className="social-label">Based in Ethiopia · Working globally</span></div></Reveal>
      </div>
      <Reveal className="hero-visual" delay={0.15} aria-label="Portrait of Ashenafi Lakew"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="profile-placeholder"><Image className="profile-photo" src="/images/ashenafi.webp" alt="Portrait of Ashenafi Lakew" fill priority sizes="(max-width: 720px) 72vw, 390px" /></div><div className="visual-caption"><span>01</span><span>Human-first<br />technology</span></div></Reveal>
    </section>

    <section className="marquee-strip" aria-label="Capabilities"><div>Full-stack engineering <span>✦</span> AI integration <span>✦</span> Product thinking <span>✦</span> Technical architecture <span>✦</span> Full-stack engineering <span>✦</span></div></section>

    <section className="intro-section section-wrap" id="about"><Reveal><p className="section-kicker">/ 01 — A little context</p></Reveal><div className="intro-grid"><Reveal delay={0.08}><h2>Technology should feel <em>clear, capable,</em> and human.</h2></Reveal><Reveal delay={0.16} className="intro-body"><p>I work across the product surface — from the first systems diagram to the final interaction. My focus is building digital tools that are useful today and ready for what comes next.</p><a className="text-link" href="#expertise">Discover my approach <ArrowUpRight size={15} /></a><div className="about-photo-frame"><Image className="about-photo" src="/images/ashenafi.webp" alt="Portrait of Ashenafi Lakew" fill sizes="(max-width: 720px) 100vw, 340px" /></div></Reveal></div></section>

    <section className="preview-section section-wrap" id="expertise"><Reveal><div className="section-heading"><p className="section-kicker">/ 02 — What I bring</p><span className="heading-note">Selected capabilities</span></div></Reveal><div className="capability-grid"><Reveal delay={0.05}><article><span className="cap-number">01</span><h3>Full-stack<br /><em>development</em></h3><p>Thoughtful frontends, dependable backends, and the connective tissue that makes a product feel whole.</p></article></Reveal><Reveal delay={0.12}><article><span className="cap-number">02</span><h3>AI &amp; agentic<br /><em>systems</em></h3><p>Practical intelligence through retrieval, tools, workflows, and interfaces people can trust.</p></article></Reveal><Reveal delay={0.19}><article><span className="cap-number">03</span><h3>Product &amp;<br /><em>architecture</em></h3><p>Clear technical decisions that turn ambiguous ideas into maintainable, real-world products.</p></article></Reveal></div></section>

    <ProjectShowcase />

    <AgentLab />

    <footer className="site-footer section-wrap" id="contact"><Reveal><p className="section-kicker">/ 04 — Start a conversation</p><h2>Have a problem worth<br /><em>solving?</em></h2><a className="footer-email" href="mailto:ashenafilakew721@gmail.com">ashenafilakew721@gmail.com <ArrowUpRight size={18} /></a><div className="footer-social-row" aria-label="Contact and social links"><a href="https://www.linkedin.com/in/ashenafi-lakew-062a56305/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn</a><a href="https://github.com/Ashu-alemu" target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a></div><div className="footer-meta"><span>© {new Date().getFullYear()} Ashenafi</span><span>Built with intention</span></div></Reveal></footer>
  </main>;
}
