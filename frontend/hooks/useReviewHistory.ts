
// frontend/src/hooks/useReviewHistory.ts
"use client";

import { useState } from "react";

export interface HistoryRecord {
  id: string;
  filename: string;
  timestamp: string;
  score: number;
  grade: string;
  issuesCount: number;
}

export function useReviewHistory() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [fetchingHistory, setFetchingHistory] = useState(false);

  const clearHistoryCache = () => setHistory([]);

  return {
    history,
    setHistory,
    fetchingHistory,
    setFetchingHistory,
    clearHistoryCache,
  };
}
