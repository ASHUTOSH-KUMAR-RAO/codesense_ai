
// frontend/src/hooks/useCodeEditor.ts
"use client";

import { useState } from "react";

export function useCodeEditor(initialCode: string = "", initialLang: string = "python") {
  const [code, setCode] = useState(initialCode);
  const [language, setLanguage] = useState(initialLang);
  const [fontSize, setFontSize] = useState(13);

  const clearEditor = () => setCode("");

  return {
    code,
    setCode,
    language,
    setLanguage,
    fontSize,
    setFontSize,
    clearEditor,
  };
}
