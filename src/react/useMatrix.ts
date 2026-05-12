import { useChat } from "ai/react";

/**
 * Portable hook for connecting to the Matrix AI core.
 */
export function useMatrix(apiPath: string = "/api/chat") {
  return useChat({
    api: apiPath,
  });
}
