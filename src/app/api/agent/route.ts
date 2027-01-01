import { GoogleGenAI } from "@google/genai";
import type { PlaygroundAgentId } from "@/types/agent-playground";

export const runtime = "nodejs";

const MAX_TASK_LENGTH = 4000;
const DEFAULT_MODEL = "gemini-2.5-flash";
const MAX_RETRIES = 3;
const RETRY_DELAYS_MS = [1000, 2000, 4000] as const;
const RETRY_JITTER_MS = 250;
const validAgents: PlaygroundAgentId[] = ["research", "document", "business", "assistant"];

const agentInstructions: Record<PlaygroundAgentId, string> = {
  research: "You are the Research Agent concept in a portfolio demonstration. Organize the user's topic clearly, explain findings or useful directions, identify limitations and uncertainty, and suggest responsible next steps. Do not claim to have browsed the web, accessed private files, queried databases, or used external tools. If current or source-specific research is requested, explain that this endpoint has no browsing or source integrations and provide a bounded, knowledge-based response.",
  document: "You are the Document Intelligence Agent concept in a portfolio demonstration. Analyze only the document-related text supplied by the user, extract important information, summarize it, and categorize it clearly. Do not claim OCR, file access, database access, or document processing occurred unless the user included the text directly. Call out missing source material and uncertainty.",
  business: "You are the Business Workflow Agent concept in a portfolio demonstration. Analyze the described process, identify possible inefficiencies, and recommend a clear workflow with roles, hand-offs, and review points. Do not claim to have executed business actions, connected to company systems, queried databases, or contacted people. Frame recommendations as proposals.",
  assistant: "You are the Personal AI Assistant concept in a portfolio demonstration. Help organize the user's information, planning, explanations, or productivity request in a clear and practical way. Do not claim access to calendars, emails, files, reminders, private data, or external tools. Make assumptions explicit and keep the response useful without pretending to take actions.",
};

type AgentRequest = { task?: unknown; agent?: unknown };

function jsonError(message: string, status: number, category: string) {
  return Response.json({ error: message, category }, { status });
}

function isAgentId(value: unknown): value is PlaygroundAgentId {
  return typeof value === "string" && validAgents.includes(value as PlaygroundAgentId);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? value as Record<string, unknown> : null;
}

function getGeminiErrorDetails(error: unknown) {
  const record = asRecord(error);
  const nestedError = asRecord(record?.error);
  const cause = asRecord(record?.cause);
  const response = asRecord(record?.response);
  const httpStatus = typeof record?.status === "number" ? record.status : typeof record?.statusCode === "number" ? record.statusCode : typeof response?.status === "number" ? response.status : null;
  const geminiStatus = typeof nestedError?.status === "string" ? nestedError.status : typeof record?.statusText === "string" ? record.statusText : null;
  const name = error instanceof Error ? error.name : typeof record?.name === "string" ? record.name : "UnknownError";
  const message = error instanceof Error ? error.message : typeof record?.message === "string" ? record.message : "Unknown Gemini error";
  const causeName = typeof cause?.name === "string" ? cause.name : null;
  const causeMessage = typeof cause?.message === "string" ? cause.message.slice(0, 500) : null;
  const causeCode = typeof cause?.code === "string" ? cause.code : null;
  return { name, message: message.slice(0, 500), httpStatus, geminiStatus, causeName, causeMessage, causeCode };
}

function wait(milliseconds: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, milliseconds));
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return jsonError("Gemini is not configured on the server.", 503, "configuration_error");

  let body: AgentRequest;
  try {
    body = await request.json() as AgentRequest;
  } catch {
    return jsonError("Request body must be valid JSON.", 400, "invalid_json");
  }

  if (!isAgentId(body.agent)) return jsonError("Choose a supported agent concept.", 400, "invalid_agent");
  if (typeof body.task !== "string") return jsonError("Task must be a string.", 400, "invalid_task");
  const task = body.task.trim();
  if (!task) return jsonError("Task cannot be empty.", 400, "empty_task");
  if (task.length > MAX_TASK_LENGTH) return jsonError(`Task must be ${MAX_TASK_LENGTH} characters or fewer.`, 413, "task_too_large");

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });

  try {
    let interaction: Awaited<ReturnType<typeof ai.interactions.create>> | null = null;
    let lastError: unknown;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
      try {
        interaction = await ai.interactions.create({
          model,
          input: task,
          system_instruction: agentInstructions[body.agent],
          store: false,
          generation_config: { max_output_tokens: 900, thinking_level: "low" },
        });
        break;
      } catch (error) {
        lastError = error;
        const details = getGeminiErrorDetails(error);
        const canRetry = details.httpStatus === 503 && attempt < MAX_RETRIES;
        if (!canRetry) throw error;

        const retryInMs = RETRY_DELAYS_MS[attempt] + Math.floor(Math.random() * (RETRY_JITTER_MS + 1));
        console.warn("[Gemini] transient 503; retrying interaction", {
          attempt: attempt + 1,
          maxRetries: MAX_RETRIES,
          retryInMs,
          httpStatus: details.httpStatus,
          geminiStatus: details.geminiStatus,
        });
        await wait(retryInMs);
      }
    }

    if (!interaction) throw lastError ?? new Error("Gemini did not return an interaction.");
    const output = interaction.output_text?.trim();
    if (!output) return jsonError("Gemini returned an empty response.", 502, "empty_provider_response");
    return Response.json({ output, agent: body.agent, model });
  } catch (error) {
    const details = getGeminiErrorDetails(error);
    console.error("[Gemini] interaction request failed", details);
    if (details.httpStatus === 503) return jsonError("Gemini is experiencing high demand. Please try again in a moment.", 503, "provider_overloaded");
    if (details.httpStatus === 429) return jsonError("Gemini is temporarily rate-limited. Please try again shortly.", 429, "rate_limited");
    if (details.httpStatus === 401 || details.httpStatus === 403) return jsonError("Gemini authentication is not accepted by the server.", 502, "authentication_error");
    if (details.httpStatus !== null && details.httpStatus >= 400 && details.httpStatus < 500) return jsonError("Gemini rejected this request. Check the configured model and request settings.", 502, "provider_request_error");
    if (details.httpStatus !== null && details.httpStatus >= 500) return jsonError("Gemini is temporarily unavailable. Please try again shortly.", 502, "provider_unavailable");
    return jsonError("The Gemini service could not be reached.", 502, "provider_connection_error");
  }
}
