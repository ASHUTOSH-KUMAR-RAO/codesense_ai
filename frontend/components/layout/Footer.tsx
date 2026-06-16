// frontend/src/components/layout/Footer.tsx
"use client";

import { Terminal, Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        borderTop: "1px solid rgba(255, 255, 255, 0.03)",
        backgroundColor: "rgba(10, 10, 10, 0.2)",
        backdropFilter: "blur(4px)",
        padding: "12px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
        marginTop: "auto",
        zIndex: 30,
      }}
    >
      {/* LEFT NODE: System Trace & Build Version */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "#404040",
          fontSize: "11px",
          fontFamily: "monospace",
          letterSpacing: "0.02em",
        }}
      >
        <Terminal size={11} style={{ color: "#22c55e", opacity: 0.7 }} />
        <span>
          [ CODESENSE_CORE_v1.0.0 ]{" "}
          <span style={{ color: "#262626" }}>&bull;</span> BUILD_2026.06.13
        </span>
      </div>

      {/* RIGHT NODE: Author Node Validation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          color: "#525252",
          fontSize: "11px",
          fontFamily: "monospace",
          fontWeight: 500,
        }}
      >
        <Cpu size={11} style={{ color: "#737373" }} />
        <span>
          OPERATOR:{" "}
          <span style={{ color: "#a3a3a3", fontWeight: 700 }}>
            ASHUTOSH_KUMAR_RAO
          </span>
        </span>
      </div>
    </footer>
  );
}
