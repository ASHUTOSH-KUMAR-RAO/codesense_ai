// frontend/src/store/reviewStore.ts
import { create } from "zustand";
import { ReviewReport } from "@/types/review";

interface ReviewState {
  loading: boolean;
  pipelineStatus:
    | "idle"
    | "parsing"
    | "analyzing"
    | "rag_fetch"
    | "completed"
    | "failed";
  terminalStream: string;
  currentReview: ReviewReport | null;
  history: ReviewReport[];

  totalRuns: number;
  threatsIsolated: number;
  averageScore: number;

  setPipelineStatus: (status: any) => void;
  clearCurrentReview: () => void;
  runCodeReview: (
    code: string,
    language: string,
    token: string,
  ) => Promise<void>;
}

export const useReviewStore = create<ReviewState>((set, get) => ({
  loading: false,
  pipelineStatus: "idle",
  terminalStream: "",
  currentReview: null,
  history: [],
  totalRuns: 24,
  threatsIsolated: 12,
  averageScore: 84,

  setPipelineStatus: (pipelineStatus) => set({ pipelineStatus }),
  clearCurrentReview: () =>
    set({ currentReview: null, terminalStream: "", pipelineStatus: "idle" }),

  runCodeReview: async (code, language, token) => {
    set({
      loading: true,
      currentReview: null,
      terminalStream: "",
      pipelineStatus: "parsing",
    });

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/review/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code, language }),
      });

      if (!response.ok) throw new Error("FASTAPI_PIPELINE_CRASH");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");

      if (!reader) throw new Error("STREAM_READER_UNAVAILABLE");

      let buffer = "";
      let finalJsonData: any = null;

      set({ pipelineStatus: "analyzing" });

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk;

        set((state) => ({ terminalStream: state.terminalStream + chunk }));

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const cleanLine = line.replace(/^data:\s*/, "").trim();
          if (!cleanLine || cleanLine === "[DONE]") continue;

          try {
            const parsedChunk = JSON.parse(cleanLine);

            if (parsedChunk.type === "language") {
              set({ pipelineStatus: "rag_fetch" });
            }

            if (parsedChunk.type === "complete") {
              finalJsonData = parsedChunk.data;
            }
          } catch (e) {
            // Partial chunk stream context safety pass
          }
        }
      }

      if (buffer) {
        const cleanLine = buffer.replace(/^data:\s*/, "").trim();
        if (cleanLine && cleanLine !== "[DONE]") {
          try {
            const parsedChunk = JSON.parse(cleanLine);
            if (parsedChunk.type === "complete")
              finalJsonData = parsedChunk.data;
          } catch (e) {}
        }
      }

      if (!finalJsonData) {
        try {
          const cleanBuffer = buffer.replace(/^data:\s*/, "").trim();
          finalJsonData = JSON.parse(cleanBuffer);
        } catch (e) {
          // If pure stream reading fallback is required
        }
      }

      // 🔥 FIXED DYNAMIC EXTRACTION LAYER OVERRIDE MATRIX
      if (finalJsonData) {
        const rawIssues = Array.isArray(finalJsonData?.issues) ? finalJsonData.issues : [];

        const mappedReview = {
          ...finalJsonData,

          // 🪲 Logic Bugs Tab Binder
          bugs: finalJsonData?.bugs && finalJsonData.bugs.length > 0
            ? finalJsonData.bugs
            : rawIssues.filter((i: any) => i.category === "bug" || i.category === "logic"),

          // 🛡️ Security Flaws Tab Binder
          vulnerabilities: finalJsonData?.vulnerabilities && finalJsonData.vulnerabilities.length > 0
            ? finalJsonData.vulnerabilities
            : rawIssues.filter((i: any) => i.category === "security" || i.category === "vulnerability"),

          // ⚡ Performance Analysis Binder
          metrics: finalJsonData?.metrics
            ? finalJsonData.metrics
            : rawIssues.filter((i: any) => i.category === "performance"),

          // 🏅 Best Practices Tab Binder
          practices: finalJsonData?.practices && finalJsonData.practices.length > 0
            ? finalJsonData.practices
            : rawIssues.filter((i: any) => i.category === "practice" || i.category === "best_practice"),

          // ✨ Linter Styles Tab Binder
          styles: finalJsonData?.styles && finalJsonData.styles.length > 0
            ? finalJsonData.styles
            : rawIssues.filter((i: any) => i.category === "style" || i.category === "linter"),

          citations: finalJsonData?.citations || [],
          original_code: finalJsonData?.original_code || code,
          refactored_code: finalJsonData?.refactored_code || finalJsonData?.formatted_code || code,
        };

        const nextTotalRuns = get().totalRuns + 1;

        // Safe count verification loops to stop NaN bounds crashes
        const bugCount = Array.isArray(mappedReview.bugs) ? mappedReview.bugs.length : 0;
        const vulnCount = Array.isArray(mappedReview.vulnerabilities) ? mappedReview.vulnerabilities.length : 0;
        const discoveredThreats = bugCount + vulnCount;

        const nextThreatsIsolated = get().threatsIsolated + discoveredThreats;

        set({
          currentReview: mappedReview,
          pipelineStatus: "completed",
          loading: false,
          totalRuns: nextTotalRuns,
          threatsIsolated: nextThreatsIsolated,
          history: [mappedReview, ...get().history],
        });
      }
    } catch (error) {
      console.error("[FASTAPI_ORCHESTRATION_ERR]:", error);
      set({
        pipelineStatus: "failed",
        loading: false,
        terminalStream:
          get().terminalStream +
          "\n> [FATAL] Extraction crash or Handshaking with FastAPI engine failed.",
      });
    }
  },
}));
