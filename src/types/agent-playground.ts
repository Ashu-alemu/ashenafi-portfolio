export type PlaygroundAgentId = "research" | "document" | "business" | "assistant";

export type PlaygroundStage = {
  label: string;
  note: string;
};

export type PlaygroundAgent = {
  id: PlaygroundAgentId;
  label: string;
  description: string;
  stages: PlaygroundStage[];
};
