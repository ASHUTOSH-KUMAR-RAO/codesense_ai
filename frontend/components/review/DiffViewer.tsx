
// frontend/src/components/review/DiffViewer.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Split, Columns, Check, Copy } from "lucide-react";

interface DiffViewerProps {
  originalCode: string;
  refactoredCode: string;
  filename?: string;
}

export default function DiffViewer({
  originalCode = "// Original code stream data",
  refactoredCode = "// Refactored optimal execution block",
  filename = "main.py"
}: DiffViewerProps) {
  const [isSplit, setIsSplit] = useState(true);
  const [copiedOriginal, setCopiedOriginal] = useState(false);
  const [copiedRefactored, setCopiedRefactored] = useState(false);

  const handleCopy = (text: string, type: "orig" | "refactor") => {
    navigator.clipboard.writeText(text);
    if (type === "orig") {
      setCopiedOriginal(true);
      setTimeout(() => setCopiedOriginal(false), 2000);
    } else {
      setCopiedRefactored(true);
      setTimeout(() => setCopiedRefactored(false), 2000);
    }
  };

  const renderCodeBlock = (code: string, type: "old" | "new") => {
    const lines = code.split("\n");
    const isOld = type === "old";

    return (
      <div
        style={{
          flex: 1,
          backgroundColor: isOld ? "rgba(239, 68, 68, 0.01)" : "rgba(34, 197, 94, 0.01)",
          border: `1px solid ${isOld ? "rgba(239, 68, 68, 0.08)" : "rgba(34, 197, 94, 0.08)"}`,
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Header Ribbon for Code Block */}
        <div
          style={{
            padding: "10px 16px",
            backgroundColor: isOld ? "rgba(239, 68, 68, 0.03)" : "rgba(34, 197, 94, 0.03)",
            borderBottom: `1px solid ${isOld ? "rgba(239, 68, 68, 0.06)" : "rgba(34, 197, 94, 0.06)"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <span style={{ fontSize: "11px", fontFamily: "monospace", fontWeight: 700, color: isOld ? "#ef4444" : "#22c55e" }}>
            {isOld ? "CRITICAL_DEPRECATED_SRC" : "STABLE_REFACTORED_PATCH"}
          </span>
          <button
            onClick={() => handleCopy(code, isOld ? "orig" : "refactor")}
            style={{
              background: "none",
              border: "none",
              color: "#525252",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "11px",
              fontFamily: "monospace"
            }}
          >
            {isOld ? (copiedOriginal ? <Check size={12} style={{ color: "#22c55e" }} /> : <Copy size={12} />) : (copiedRefactored ? <Check size={12} style={{ color: "#22c55e" }} /> : <Copy size={12} />)}
            <span style={{ color: isOld ? (copiedOriginal ? "#22c55e" : "#525252") : (copiedRefactored ? "#22c55e" : "#525252") }}>
              {isOld ? (copiedOriginal ? "COPIED" : "COPY") : (copiedRefactored ? "COPIED" : "COPY")}
            </span>
          </button>
        </div>

        {/* Real Code Body Text Panel */}
        <pre
          style={{
            margin: 0,
            padding: "16px",
            overflowX: "auto",
            fontSize: "12px",
            fontFamily: "monospace",
            lineHeight: 1.6,
            textAlign: "left",
            color: "#d4d4d4"
          }}
        >
          {lines.map((line, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                backgroundColor: isOld ? (line.startsWith("-") ? "rgba(239,68,68,0.08)" : "transparent") : (line.startsWith("+") ? "rgba(34,197,94,0.08)" : "transparent"),
                margin: "0 -16px",
                padding: "0 16px"
              }}
            >
              <span style={{ width: "24px", color: "#404040", display: "inline-block", userSelect: "none", fontSize: "11px" }}>
                {idx + 1}
              </span>
              <span style={{ color: isOld ? (line.startsWith("-") ? "#fca5a5" : "#a3a3a3") : (line.startsWith("+") ? "#86efac" : "#ffffff") }}>
                {line}
              </span>
            </div>
          ))}
        </pre>
      </div>
    );
  };

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "14px" }}>
      {/* Top Controller Ribbon Menu */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          backgroundColor: "rgba(10, 10, 10, 0.4)",
          border: "1px solid rgba(255, 255, 255, 0.03)",
          borderRadius: "14px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#22c55e" }}></span>
          <span style={{ fontSize: "12.5px", fontWeight: 700, fontFamily: "monospace", color: "#ffffff" }}>
            target://{filename}
          </span>
        </div>

        {/* View Toggles Button */}
        <div style={{ display: "flex", backgroundColor: "#161616", padding: "2px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.04)" }}>
          <button
            onClick={() => setIsSplit(true)}
            style={{
              display: "flex", alignItems: "center", gap: "6px", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: 600, fontFamily: "monospace",
              backgroundColor: isSplit ? "rgba(255,255,255,0.03)" : "transparent",
              color: isSplit ? "#ffffff" : "#525252", cursor: "pointer", transition: "all 0.2s"
            }}
          >
            <Split size={11} /> SIDE_BY_SIDE
          </button>
          <button
            onClick={() => setIsSplit(false)}
            style={{
              display: "flex", alignItems: "center", gap: "6px", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "11px", fontWeight: 600, fontFamily: "monospace",
              backgroundColor: !isSplit ? "rgba(255,255,255,0.03)" : "transparent",
              color: !isSplit ? "#ffffff" : "#525252", cursor: "pointer", transition: "all 0.2s"
            }}
          >
            <Columns size={11} /> STACKED_FLOW
          </button>
        </div>
      </div>

      {/* Dynamic Main Code Canvas Rendering Matrix */}
      <div
        style={{
          display: "flex",
          flexDirection: isSplit ? "row" : "column",
          gap: "16px",
          width: "100%",
          boxSizing: "border-box"
        }}
      >
        {renderCodeBlock(originalCode, "old")}
        {renderCodeBlock(refactoredCode, "new")}
      </div>
    </div>
  );
}
