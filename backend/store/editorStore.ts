
// frontend/src/store/editorStore.ts
import { create } from "zustand";

interface EditorState {
  code: string;
  language: string;
  fontSize: number;
  setCode: (code: string) => void;
  setLanguage: (lang: string) => void;
  setFontSize: (size: number) => void;
  resetEditor: () => void;
}

const DEFAULT_CODE = `def calculate_user_score(user_id, db_connection):\n    query = "SELECT * FROM users WHERE id = " + str(user_id)\n    return db_connection.execute(query).fetchone()`;

export const useEditorStore = create<EditorState>((set) => ({
  code: DEFAULT_CODE,
  language: "python",
  fontSize: 13,
  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setFontSize: (fontSize) => set({ fontSize }),
  resetEditor: () => set({ code: "", language: "python" }),
}));
