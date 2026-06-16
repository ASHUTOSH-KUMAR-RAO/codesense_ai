
// frontend/src/components/editor/EditorSettings.tsx
"use client";

import { Sliders, Eye, EyeOff } from "lucide-react";

interface EditorSettingsProps {
  minimap: boolean;
  setMinimap: (val: boolean) => void;
  fontSize: number;
  setFontSize: (val: number) => void;
}

export default function EditorSettings({ minimap, setMinimap, fontSize, setFontSize }: EditorSettingsProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      {/* Font Size Adjuster */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <span style={{ fontSize: "11px", color: "#525252", fontWeight: 600, fontFamily: "monospace" }}>SIZE:</span>
        <select
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          style={{
            backgroundColor: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: "6px",
            color: "#ffffff",
            fontSize: "11px",
            padding: "2px 4px",
            outline: "none",
            cursor: "pointer"
          }}
        >
          {[12, 13, 14, 16, 18].map(size => (
            <option key={size} value={size}>{size}px</option>
          ))}
        </select>
      </div>

      {/* Minimap Toggle Switch Trigger */}
      <button
        onClick={() => setMinimap(!minimap)}
        title="Toggle Minimap"
        style={{
          background: "none",
          border: "none",
          color: minimap ? "#22c55e" : "#525252",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          transition: "color 0.2s"
        }}
      >
        {minimap ? <Eye size={14} /> : <EyeOff size={14} />}
      </button>
    </div>
  );
}
