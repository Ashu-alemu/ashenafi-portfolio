"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, CircleAlert, RotateCcw, Sparkles } from "lucide-react";
import { playgroundAgents } from "@/data/agent-playground";
import type { PlaygroundAgentId } from "@/types/agent-playground";
import { MarkdownResponse } from "@/components/lab/MarkdownResponse";

type RunStatus = "idle" | "running" | "complete" | "error";
const SIMULATION_DELAY = 560;

export function AgentPlayground() {
  const [task, setTask] = useState("");
  const [agentId, setAgentId] = useState<PlaygroundAgentId>(playgroundAgents[0].id);
  const [runStatus, setRunStatus] = useState<RunStatus>("idle");
  const [currentStage, setCurrentStage] = useState(-1);
  const [validationMessage, setValidationMessage] = useState("");
  const [response, setResponse] = useState("");
  const [requestError, setRequestError] = useState("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestInFlightRef = useRef(false);
  const [requestDone, setRequestDone] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const agent = useMemo(() => playgroundAgents.find((item) => item.id === agentId) ?? playgroundAgents[0], [agentId]);
  const progress = runStatus === "complete" ? 100 : currentStage < 0 ? 0 : Math.round(((currentStage + 1) / agent.stages.length) * 100);

  useEffect(() => {
    if (runStatus !== "running" || currentStage < 0) return;
    const isGeneratingStage = currentStage === agent.stages.length - 2;
    if (isGeneratingStage && !requestDone) return;
    timerRef.current = setTimeout(() => {
      if (currentStage >= agent.stages.length - 1) setRunStatus("complete");
      else setCurrentStage((stage) => stage + 1);
    }, prefersReducedMotion ? 50 : SIMULATION_DELAY);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [agent.stages.length, currentStage, prefersReducedMotion, requestDone, runStatus]);

  const runAgent = async () => {
    if (requestInFlightRef.current) return;
    const trimmedTask = task.trim();
    if (!trimmedTask) {
      setValidationMessage("Add a task so Gemini has something to respond to.");
      return;
    }
    setValidationMessage("");
    setRequestError("");
    setResponse("");
    setRequestDone(false);
    setRunStatus("running");
    setCurrentStage(0);
    requestInFlightRef.current = true;

    try {
      const result = await fetch("/api/agent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task: trimmedTask, agent: agentId }) });
      const data: unknown = await result.json();
      if (!result.ok || typeof data !== "object" || data === null || !("output" in data) || typeof data.output !== "string") {
        const message = typeof data === "object" && data !== null && "error" in data && typeof data.error === "string" ? data.error : "The Gemini request could not be completed.";
        throw new Error(message);
      }
      setResponse(data.output);
      setRequestDone(true);
      setCurrentStage((stage) => Math.max(stage, agent.stages.length - 2));
    } catch (error) {
      setRequestDone(true);
      setRequestError(error instanceof Error ? error.message : "The Gemini request could not be completed.");
      setRunStatus("error");
    } finally {
      requestInFlightRef.current = false;
    }
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setRequestDone(false);
    setTask("");
    setAgentId(playgroundAgents[0].id);
    setRunStatus("idle");
    setCurrentStage(-1);
    setValidationMessage("");
    setRequestError("");
    setResponse("");
  };

  const isBusy = runStatus === "running";
  return <section className="agent-playground" aria-labelledby="agent-playground-title">
    <div className="playground-heading"><div><p className="section-kicker">Interactive demonstration</p><h3 id="agent-playground-title">Interactive Agent <em>Playground</em></h3></div><span className="simulation-badge"><Sparkles size={13} /> Gemini-powered · visual workflow</span></div>
    <p className="playground-explanation">Submit a task, choose an agent concept, and receive a real Gemini response. The workflow stages are visual progress indicators only; no files, databases, APIs, or external tools are connected.</p>
    <div className="playground-grid">
      <div className="playground-controls">
        <label className="playground-label" htmlFor="agent-task">Describe a task</label>
        <textarea id="agent-task" rows={5} value={task} onChange={(event) => { setTask(event.target.value); if (validationMessage) setValidationMessage(""); }} placeholder="e.g. Explain the trade-offs of a document archive search workflow" disabled={isBusy} aria-invalid={Boolean(validationMessage)} aria-describedby={validationMessage ? "agent-task-error" : "agent-task-help"} />
        <p className="playground-help" id="agent-task-help">Your task is sent to the server-side Gemini route. Keep it under 4,000 characters.</p>
        {validationMessage ? <p className="playground-error" id="agent-task-error" role="alert"><CircleAlert size={14} /> {validationMessage}</p> : null}
        <label className="playground-label" htmlFor="agent-type">Choose an agent concept</label>
        <select id="agent-type" value={agentId} onChange={(event) => { setAgentId(event.target.value as PlaygroundAgentId); setRunStatus("idle"); setCurrentStage(-1); setResponse(""); setRequestError(""); }} disabled={isBusy}>{playgroundAgents.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}</select>
        <p className="selected-agent-description">{agent.description}</p>
        <div className="playground-actions"><button className="button button-primary" type="button" onClick={() => { void runAgent(); }} disabled={isBusy}>{isBusy ? "Running Gemini…" : "Run Agent"}<Sparkles size={16} /></button><button className="button button-ghost" type="button" onClick={reset} disabled={isBusy}><RotateCcw size={15} /> Reset</button></div>
      </div>
      <div className="playground-output">
        <div className="playground-output-header"><div><span className="playground-label">Visual workflow status</span><strong>{runStatus === "idle" ? "Ready to send" : runStatus === "running" ? "Waiting for Gemini" : runStatus === "error" ? "Request failed" : "Response received"}</strong></div><span className="playground-progress-value">{progress}%</span></div>
        <div className="playground-progress-track" aria-label={`Visual workflow progress ${progress}%`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><motion.span className="playground-progress-bar" animate={{ width: `${progress}%` }} transition={{ duration: prefersReducedMotion ? 0 : .35 }} /></div>
        <ol className="playground-stages">{agent.stages.map((stage, index) => { const completed = runStatus === "complete" || (runStatus === "running" && index < currentStage); const active = runStatus === "running" && index === currentStage; return <li className={`playground-stage ${completed ? "is-complete" : ""} ${active ? "is-active" : ""}`} key={stage.label}><span className="playground-stage-marker">{completed ? <Check size={12} /> : index + 1}</span><span><strong>{stage.label}</strong><small>{active ? stage.note : completed ? "Visual stage complete" : "Pending"}</small></span></li>; })}</ol>
        <div className="playground-result" aria-live="polite">{runStatus === "complete" && response ? <><div className="playground-result-heading"><span className="result-check"><Check size={14} /></span><div><span className="playground-label">Real Gemini response</span><strong>{agent.label}</strong></div></div><MarkdownResponse content={response} /></> : runStatus === "error" ? <div className="playground-error-panel"><CircleAlert size={17} /><div><span className="playground-label">Gemini request error</span><p>{requestError}</p></div></div> : <div className="playground-empty"><span className="empty-orb"><Sparkles size={17} /></span><p>{isBusy ? "The visual stages are illustrative while the server waits for Gemini…" : "The real Gemini response will appear here after the request completes."}</p></div>}</div>
      </div>
    </div>
  </section>;
}
