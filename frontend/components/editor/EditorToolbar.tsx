// frontend/src/components/editor/EditorToolbar.tsx
"use client";

import { motion } from "framer-motion";
import { Play, Loader2, ChevronDown } from "lucide-react";

interface EditorToolbarProps {
  language: string;
  setLanguage: (lang: string) => void;
  loading: boolean;
  onRunReview: () => void;
}

export default function EditorToolbar({
  language,
  setLanguage,
  loading,
  onRunReview,
}: EditorToolbarProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      {/* Sleek Custom Selector Box Frame */}
      <div style={{ position: "relative" }}>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            appearance: "none",
            backgroundColor: "#111111",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            color: "#ffffff",
            fontSize: "13px",
            fontWeight: 600,
            padding: "10px 36px 10px 16px",
            borderRadius: "12px",
            outline: "none",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "rgba(34, 197, 94, 0.4)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)")
          }
        >
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="java">Java</option>
          <option value="go">Go</option>
          <option value="rust">Rust</option>
          <option value="cpp">C++</option>
        </select>
        <ChevronDown
          size={14}
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "#666666",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Primary Running Trigger */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onRunReview}
        disabled={loading}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "#22c55e",
          color: "#000000",
          fontWeight: 700,
          padding: "0 20px",
          height: "40px",
          borderRadius: "12px",
          border: "none",
          fontSize: "13px",
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.6 : 1,
          boxShadow: "0 4px 15px rgba(34, 197, 94, 0.2)",
        }}
      >
        {loading ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Play size={14} style={{ fill: "#000000" }} />
        )}
        <span>{loading ? "Analyzing Pipeline..." : "Run Review"}</span>
      </motion.button>
    </div>
  );
}
