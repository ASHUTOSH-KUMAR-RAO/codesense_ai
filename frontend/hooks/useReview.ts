
// frontend/src/hooks/useReview.ts
"use client";

import { useState } from "react";

export function useReview() {
  const [loading, setLoading] = useState(false);
  const [pipelineStatus, setPipelineStatus] = useState<"idle" | "parsing" | "analyzing" | "rag_fetch" | "completed" | "failed">("idle");
  const [streamText, setStreamText] = useState("");

  const resetReviewState = () => {
    setLoading(false);
    setPipelineStatus("idle");
    setStreamText("");
  };

  return {
    loading,
    setLoading,
    pipelineStatus,
    setPipelineStatus,
    streamText,
    setStreamText,
    resetReviewState,
  };
}
