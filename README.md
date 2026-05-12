# MATRIX WEB 2 ⚡️

The **Always-On** autonomous AI agent core for modern websites.

## Features
- **Portable Brain**: Droppable into any Next.js (App Router) project.
- **Always-On**: Hosted directly in your backend—no local gateway required.
- **Autonomous Tooling**: Easily register functions for the AI to execute.
- **Brand-Ready**: Customizable personality and business intelligence templates.

## Quick Start (Next.js)

### 1. Create the API Route
In \`app/api/chat/route.ts\`:

\`\`\`typescript
import { createMatrixStream } from "matrix-web-2/core";
import { DEFAULT_TEMPLATE } from "matrix-web-2/templates";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = await createMatrixStream({
    messages,
    config: DEFAULT_TEMPLATE // Customize this!
  });
  return result.toDataStreamResponse();
}
\`\`\`

### 2. Use the Hook in your Component
\`\`\`typescript
"use client";
import { useMatrix } from "matrix-web-2/react";

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useMatrix();
  return (
    // Your UI here
  );
}
\`\`\`

## Installation
\`\`\`bash
npm install matrix-web-2 ai @ai-sdk/openai zod
\`\`\`

## License
MIT
