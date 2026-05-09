export type DealStage =
  | "lead"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "closed";

export type DealPriority = "low" | "medium" | "high";

export type Deal = {
  id: string;

  company: string;

  contact: string;

  title: string;

  value: number;

  stage: DealStage;

  probability: number;

  priority: DealPriority;

  owner: string;

  lastActivity: string;

  nextStep: string;

  notes: string;
};

export type PipelineColumn = {
  key: DealStage;

  title: string;

  color: string;
};
