// frontend/src/components/dashboard/RecentReviews.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Zap, Terminal, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RecentReviews() {
  const router = useRouter();
  const [hasData, setHasData] = useState(true);

  const mockPipelines = [
    {
      id: "audit-9481",
      language: "Python",
      grade: "B",
      score: 78,
      status: "High Risk",
      time: "10m ago",
    },
    {
      id: "audit-2910",
      language: "TypeScript",
      grade: "A",
      score: 95,
      status: "Secure",
      time: "2h ago",
    },
    {
      id: "audit-0042",
      language: "Go Launcher",
      grade: "C",
      score: 62,
      status: "Critical",
      time: "1d ago",
    },
  ];

  const getStatusStyle = (status: string) => {
    if (status === "Secure")
      return {
        color: "#22c55e",
        bg: "rgba(34, 197, 94, 0.05)",
        border: "rgba(34, 197, 94, 0.12)",
      };
    if (status === "High Risk")
      return {
        color: "#f97316",
        bg: "rgba(249, 115, 22, 0.05)",
        border: "rgba(249, 115, 22, 0.12)",
      };
    return {
      color: "#ef4444",
      bg: "rgba(239, 68, 68, 0.05)",
      border: "rgba(239, 68, 68, 0.12)",
    };
  };

  return (
    <div
      style={{
        backgroundColor: "rgba(10, 10, 10, 0.6)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255, 255, 255, 0.03)",
        borderRadius: "20px",
        padding: "24px",
        boxSizing: "border-box",
        textAlign: "left",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        height: "100%", // Inherits height perfectly to lock row symmetry
        minHeight: "260px",
      }}
    >
      {/* Container Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
          flexShrink: 0,
        }}
      >
        <h2
          style={{
            color: "#ffffff",
            fontSize: "14px",
            fontWeight: 700,
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Recent Pipelines Activity
        </h2>
        <Link
          href="/history"
          style={{
            color: "#525252",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: 600,
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#525252")}
        >
          History logs &rarr;
        </Link>
      </div>

      {/* Core List Flow */}
      {!hasData ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
            padding: "20px 0",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              backgroundColor: "rgba(255, 255, 255, 0.01)",
              border: "1px solid rgba(255, 255, 255, 0.04)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "12px",
            }}
          >
            <Code2 size={16} style={{ color: "#404040" }} />
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#737373",
              fontWeight: 600,
              margin: "0 0 2px 0",
            }}
          >
            No active streams
          </p>
          <Link
            href="/review"
            style={{
              color: "#22c55e",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Start execution
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            flex: 1,
            justifyContent: "center",
          }}
        >
          {mockPipelines.map((pipe, idx) => {
            const theme = getStatusStyle(pipe.status);
            return (
              <motion.div
                key={pipe.id}
                onClick={() => router.push(`/review/${pipe.id}`)}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 16px",
                  backgroundColor: "rgba(255, 255, 255, 0.005)",
                  border: "1px solid rgba(255, 255, 255, 0.02)",
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                  boxSizing: "border-box",
                  height: "58px", // Sleek structured row height
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 0.015)";
                  e.currentTarget.style.borderColor = theme.color + "40";
                  e.currentTarget.style.boxShadow = `0 4px 15px ${theme.color}03`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 0.005)";
                  e.currentTarget.style.borderColor =
                    "rgba(255, 255, 255, 0.02)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Meta Identity Block */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "8px",
                      backgroundColor: "rgba(255,255,255,0.01)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(255,255,255,0.03)",
                    }}
                  >
                    <Terminal size={12} style={{ color: "#525252" }} />
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "12.5px",
                        fontWeight: 700,
                        color: "#ffffff",
                        fontFamily: "monospace",
                      }}
                    >
                      {pipe.id}
                    </p>
                    <p
                      style={{
                        margin: "1px 0 0 0",
                        fontSize: "10.5px",
                        color: "#525252",
                        fontWeight: 500,
                      }}
                    >
                      {pipe.language} &bull; {pipe.time}
                    </p>
                  </div>
                </div>

                {/* Status Ticker Parameters */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        fontSize: "9px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        padding: "2px 6px",
                        borderRadius: "5px",
                        color: theme.color,
                        backgroundColor: theme.bg,
                        border: `1px solid ${theme.border}`,
                        fontFamily: "monospace",
                      }}
                    >
                      {pipe.status}
                    </span>
                    <p
                      style={{
                        margin: "3px 0 0 0",
                        fontSize: "10px",
                        color: "#404040",
                        fontFamily: "monospace",
                        fontWeight: 600,
                      }}
                    >
                      SCORE: {pipe.score}
                    </p>
                  </div>
                  <ChevronRight size={12} style={{ color: "#303030" }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
