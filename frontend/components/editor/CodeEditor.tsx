// frontend/src/components/editor/CodeEditor.tsx
"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import EditorSettings from "./EditorSettings";

interface CodeEditorProps {
  language: string;
  code: string;
  setCode: (val: string) => void;
}

export default function CodeEditor({
  language,
  code,
  setCode,
}: CodeEditorProps) {
  const [minimap, setMinimap] = useState(false);
  const [fontSize, setFontSize] = useState(13);

  // Dynamic extension mapping matrix configuration
  const getFileExtension = (lang: string) => {
    switch (lang.toLowerCase()) {
      case "python":
        return "py";
      case "javascript":
        return "js";
      case "typescript":
        return "ts";
      case "java":
        return "java";
      case "go":
        return "go";
      case "rust":
        return "rs";
      case "cpp":
        return "cpp";
      default:
        return "code";
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Ribbon Control Sub-header */}
      <div
        style={{
          padding: "12px 20px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "rgba(255,255,255,0.005)",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: "11px",
            color: "#525252",
            fontFamily: "monospace",
            fontWeight: 600,
          }}
        >
          active_buffer.{getFileExtension(language)}
        </span>

        <EditorSettings
          minimap={minimap}
          setMinimap={setMinimap}
          fontSize={fontSize}
          setFontSize={setFontSize}
        />
      </div>

      {/* Embedded Core Editor Screen */}
      <div
        style={{ flex: 1, width: "100%", height: "100%", overflow: "hidden" }}
      >
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={(val) => setCode(val || "")}
          theme="vs-dark"
          options={{
            fontSize: fontSize,
            fontFamily: "JetBrains Mono, monospace",
            minimap: { enabled: minimap },
            scrollBeyondLastLine: false,
            lineNumbers: "on",
            renderLineHighlight: "line",
            cursorBlinking: "smooth",
            smoothScrolling: true,
            padding: { top: 16, bottom: 16 },
          }}
        />
      </div>
    </div>
  );
}
