import { MatrixConfig } from "../core/types";

export const DEFAULT_TEMPLATE: MatrixConfig = {
  brandName: "My Brand",
  personality: `
- Confident and helpful.
- Direct and actionable advice.
- Professional yet accessible tone.
  `,
  businessIntel: `
- We provide high-quality services.
- Our primary goal is customer satisfaction.
- We operate globally.
  `,
  currency: "USD",
  model: "gpt-4o",
};
