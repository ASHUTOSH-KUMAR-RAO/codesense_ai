// frontend/src/components/review/SecurityTab.tsx
"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Terminal } from "lucide-react";

interface Vulnerability {
  title?: string;
  name?: string;
  description?: string;
  message?: string;
  severity?: string; // Made completely optional for absolute safety
  line?: number;
}

interface SecurityTabProps {
  vulnerabilities: Vulnerability[] | null | undefined;
}

export default function SecurityTab({ vulnerabilities = [] }: SecurityTabProps) {
  // 🚀 BULLETPROOF CHECK: Map safely even if backend returns an object instead of array or null values
  const safeVulns = Array.isArray(vulnerabilities)
    ? vulnerabilities
    : (vulnerabilities ? [vulnerabilities] : []);

  if (safeVulns.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "10px", color: "#525252" }}>
        <ShieldAlert size={18} style={{ color: "#22c55e" }} />
        <p style={{ fontSize: "13px", fontWeight: 600, margin: 0, color: "#22c55e" }}>No vulnerabilities leaked</p>
        <p style={{ fontSize: "11px", margin: 0, color: "#404040" }}>Entropy strings and token guardrails verified secure.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {safeVulns.map((vuln, idx) => {
        // 🚀 ULTRA DEFENSIVE PARSING: Agar vuln object hi stringified format mein ho ya values missing hon
        if (!vuln || typeof vuln !== "object") return null;

        const titleText = vuln.title || vuln.name || "Security Risk Discovered";
        const descText = vuln.description || vuln.message || "Potential data leak or exploit vector identified in current scope.";

        // Safe string boundary evaluation to stop exact property crashes loop
        const severityStr = String(vuln.severity || "high").toLowerCase();
        const isCritical = severityStr === "critical" || severityStr === "high";

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              backgroundColor: isCritical ? "rgba(239, 68, 68, 0.02)" : "rgba(245, 158, 11, 0.02)",
              border: isCritical ? "1px solid rgba(239, 68, 68, 0.15)" : "1px solid rgba(245, 158, 11, 0.15)",
              borderRadius: "12px",
              padding: "14px 16px",
              textAlign: "left",
              boxSizing: "border-box"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Terminal size={13} style={{ color: isCritical ? "#ef4444" : "#f59e0b" }} />
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff" }}>{titleText}</span>
              </div>
              <span style={{
                fontSize: "10px",
                fontFamily: "monospace",
                padding: "2px 6px",
                backgroundColor: isCritical ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)",
                color: isCritical ? "#ef4444" : "#f59e0b",
                borderRadius: "4px",
                fontWeight: 600,
                textTransform: "uppercase"
              }}>
                {vuln.severity || "HIGH"} {vuln.line ? `(Line ${vuln.line})` : ""}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "11.5px", color: "#a3a3a3", lineHeight: 1.5, paddingLeft: "21px" }}>
              {descText}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
