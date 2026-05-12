import { openai } from "@ai-sdk/openai";
import { streamText, ToolSet } from "ai";
import { MatrixConfig } from "./types";

/**
 * The Matrix Core Engine
 * 
 * This is the "Always-On" brain that can be dropped into any Next.js route.
 */
export async function createMatrixStream({
  messages,
  config,
  tools = {},
}: {
  messages: any[];
  config: MatrixConfig;
  tools?: ToolSet;
}) {
  const systemPrompt = `
# \${config.brandName} — AI Strategy Engine

\${config.personality}

## Business Intelligence
\${config.businessIntel}

## Operational Constraints
- Always maintain the brand persona.
- Use the specified currency: \${config.currency || "USD"}.
- If tools are available, use them to provide factual data.
  `;

  return streamText({
    model: openai(config.model || "gpt-4o"),
    system: systemPrompt,
    messages,
    tools,
  });
}
