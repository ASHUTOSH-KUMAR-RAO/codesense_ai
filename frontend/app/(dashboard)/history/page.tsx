// frontend/src/app/(dashboard)/history/page.tsx
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  Code2,
  Loader2,
  Shield,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useReviewStore } from "@/store/reviewStore";

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const loading = useReviewStore((state) => state.loading);
  const [isMobile, setIsMobile] = useState(false);
  const { getToken } = useAuth();

  // Zustand live active history logs store link
  const localHistory = useReviewStore((state) => state.history);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    fetchHistory();
    return () => window.removeEventListener("resize", handleResize);
  }, [localHistory]);

  const fetchHistory = async () => {
    try {
      let token = null;
      try { token = await getToken(); } catch (e) {}

      const headers: HeadersInit = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const response = await fetch("http://127.0.0.1:8000/api/v1/history/", { headers, mode: "cors" });

      if (!response.ok) {
        setHistory(localHistory || []);
        return;
      }

      const data = await response.json();
      if (data && Array.isArray(data.items) && data.items.length > 0) {
        setHistory(data.items);
      } else {
        setHistory(localHistory || []);
      }
    } catch (error) {
      setHistory(localHistory || []);
    }
  };

  const getGradeColor = (grade: string) => {
    const upperGrade = String(grade || "D").toUpperCase();
    if (upperGrade === "A") return "#22c55e";
    if (upperGrade === "B") return "#3b82f6";
    if (upperGrade === "C") return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div style={{ padding: isMobile ? "84px 16px 40px 16px" : "40px 48px", maxWidth: "1200px", margin: "0 auto", boxSizing: "border-box", textAlign: "left" }}>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: isMobile ? "24px" : "32px", fontWeight: 800, color: "#ffffff", margin: "0 0 6px 0", letterSpacing: "-0.02em" }}>
          Audit Pipeline Logs
        </h1>
        <p style={{ fontSize: "14px", color: "#666666", margin: 0 }}>
          Review historical metrics, system codes analysis, and cryptographic citations parameters.
        </p>
      </motion.div>

      {history.length === 0 ? (
        <div style={{ border: "1px solid rgba(255,255,255,0.05)", backgroundColor: "rgba(11,11,11,0.4)", borderRadius: "24px", padding: "64px 20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.02)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", border: "1px solid rgba(255,255,255,0.04)" }}>
            <Clock size={20} style={{ color: "#404040" }} />
          </div>
          <p style={{ fontSize: "14px", color: "#a3a3a3", fontWeight: 600, margin: "0 0 4px 0" }}>No audit history found</p>
          <p style={{ fontSize: "12px", color: "#525252", margin: 0 }}>Execute a live evaluation report to compile your first telemetry node.</p>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ backgroundColor: "#0a0a0a", border: "1px solid rgba(255, 255, 255, 0.06)", borderRadius: "20px", overflow: "hidden", width: "100%", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>

            {!isMobile && (
              <div style={{ display: "flex", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid rgba(255, 255, 255, 0.06)", backgroundColor: "rgba(255,255,255,0.01)", fontSize: "12px", color: "#525252", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <div style={{ flex: 2 }}>Pipeline ID / Token</div>
                <div style={{ flex: 1.5 }}>Analysis Target</div>
                <div style={{ flex: 1.2 }}>Vulnerabilities</div>
                <div style={{ flex: 1 }}>Quality Grade</div>
                {!isMobile && <div style={{ flex: 0.5, textAlign: "right" }} />}
              </div>
            )}

            {history.map((log, i) => {
              const bugsCount = Array.isArray(log.bugs) ? log.bugs.length : 0;
              const vulnCount = Array.isArray(log.vulnerabilities) ? log.vulnerabilities.length : 0;
              const finalIssues = log.issue_count !== undefined ? log.issue_count : (bugsCount + vulnCount);
              const letterGrade = log.letter_grade || "D";
              const currentId = log.id || `AUDIT-${i}`;

              return (
                <div
                  key={currentId}
                  // 🚀 ACTION RESET: Direct jumps back into workspace playground
                  onClick={() => router.push("/review")}
                  style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", padding: "20px 24px", borderBottom: i === history.length - 1 ? "none" : "1px solid rgba(255, 255, 255, 0.04)", cursor: "pointer", transition: "background-color 0.2s ease", backgroundColor: "transparent", gap: isMobile ? "12px" : "0", boxSizing: "border-box" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.01)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <div style={{ flex: 2, display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Code2 size={14} style={{ color: "#22c55e" }} />
                    </div>
                    <div style={{ textAlign: "left" }}>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", fontFamily: "monospace" }}>{currentId}</span>
                      <span style={{ display: "block", fontSize: "11px", color: "#404040", marginTop: "2px" }}>
                        {log.created_at ? new Date(log.created_at).toLocaleDateString() : new Date().toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div style={{ flex: 1.5, textAlign: "left", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 500, color: "#d4d4d4", textTransform: "capitalize" }}>
                      {log.language || "python"}
                    </span>
                  </div>

                  <div style={{ flex: 1.2, textAlign: "left", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Shield size={12} style={{ color: finalIssues > 0 ? "#ef4444" : "#22c55e" }} />
                    <span style={{ fontSize: "13px", fontWeight: 600, color: finalIssues > 0 ? "#ef4444" : "#22c55e", fontFamily: "monospace" }}>
                      {finalIssues} Issues
                    </span>
                  </div>

                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "10px", width: "100%", justifyContent: isMobile ? "space-between" : "flex-start" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 800, color: getGradeColor(letterGrade), backgroundColor: `${getGradeColor(letterGrade)}12`, border: `1px solid ${getGradeColor(letterGrade)}20` }}>
                        {letterGrade}
                      </div>
                      <span style={{ fontSize: "12px", color: "#737373", fontFamily: "monospace" }}>
                        ({log.quality_score || 70}/100)
                      </span>
                    </div>
                  </div>

                  {!isMobile && (
                    <div style={{ flex: 0.5, textAlign: "right", color: "#404040" }}>
                      <ArrowRight size={14} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
