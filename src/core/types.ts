export interface MatrixConfig {
  brandName: string;
  personality: string;
  businessIntel: string;
  currency?: string;
  model?: string;
}

export interface MatrixMessage {
  role: "user" | "assistant" | "system" | "tool";
  content: string;
  timestamp?: string;
}
