
// frontend/src/types/api.ts

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

export interface StreamChunk {
  status: "parsing" | "analyzing" | "rag_fetch" | "completed" | "failed";
  text?: string;
  report?: any;
}
