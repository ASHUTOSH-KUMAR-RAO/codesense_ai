// frontend/src/components/NeuralForge.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

function useWindowSize() {
  const [size, setSize] = useState({ width: 1200, height: 800 });
  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

export default function NeuralForge() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [scanLine, setScanLine] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { width } = useWindowSize();

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine((prev) => (prev + 1) % 100);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const pipelineSteps = [
    {
      num: "01",
      title: "Contextual Node Embedding",
      desc: "Raw logic trees are parsed and dynamically tokenized into a high-dimensional vector map context.",
      meta: "Status: Optimization Active",
      icon: "⬡"
    },
    {
      num: "02",
      title: "RAG Threat Semantic Search",
      desc: "Code vectors match instantly against secure rule parameters to isolate logical traversal risks.",
      meta: "Database: Real-time CWE Sync",
      icon: "◈"
    },
    {
      num: "03",
      title: "Deterministic Safe Patching",
      desc: "The core engine returns pristine reporting matrices along with verified refactored code fixes.",
      meta: "Output: Secure Patch Generated",
      icon: "◉"
    }
  ];

  return (
    <section
      style={{
        backgroundColor: "#000000",
        padding: isMobile ? "60px 16px" : isTablet ? "80px 24px" : "120px 24px",
        width: "100%",
        boxSizing: "border-box",
        fontFamily: "system-ui, -apple-system, sans-serif",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Background grid */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)
        `,
        backgroundSize: isMobile ? "40px 40px" : "60px 60px",
        pointerEvents: "none"
      }} />

      {/* Green glow top */}
      <div style={{
        position: "absolute",
        top: "-200px",
        left: "50%",
        transform: "translateX(-50%)",
        width: isMobile ? "400px" : "800px",
        height: "400px",
        background: "radial-gradient(ellipse, rgba(34,197,94,0.06) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>

        {/* ── HEADER ── */}
        <div style={{ marginBottom: isMobile ? "40px" : "72px", textAlign: "center" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#22c55e",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            backgroundColor: "rgba(34,197,94,0.05)",
            padding: "6px 14px",
            borderRadius: "30px",
            border: "1px solid rgba(34,197,94,0.15)",
            fontFamily: "monospace",
            marginBottom: "20px"
          }}>
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%",
              backgroundColor: "#22c55e",
              boxShadow: "0 0 8px #22c55e",
              display: "inline-block"
            }} />
            Engine Pipeline
          </div>

          <h2 style={{
            fontSize: isMobile ? "28px" : isTablet ? "36px" : "48px",
            fontWeight: 800,
            color: "#ffffff",
            margin: "0 0 16px 0",
            letterSpacing: "-0.03em",
            display: "block"
          }}>
            The{" "}
            <span style={{
              background: "linear-gradient(135deg, #22c55e, #16a34a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              Neural
            </span>{" "}
            Forge
          </h2>

          <p style={{
            fontSize: isMobile ? "13px" : "15px",
            color: "#555558",
            maxWidth: "560px",
            margin: "0 auto",
            lineHeight: 1.7,
            letterSpacing: "-0.01em",
            padding: isMobile ? "0 8px" : "0"
          }}>
            Experience transparent, zero-cost security analytics powered by a deep RAG-oriented pipeline that analyzes logic flaws in milliseconds.
          </p>
        </div>

        {/* ── MAIN GRID ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
          gap: "2px",
          backgroundColor: "#0f0f12",
          border: "1px solid #1a1a20",
          borderRadius: isMobile ? "16px" : "24px",
          overflow: "hidden"
        }}>

          {/* LEFT: Video Panel */}
          <div style={{
            backgroundColor: "#080809",
            padding: isMobile ? "20px" : "32px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            borderBottom: !isDesktop ? "1px solid #1a1a20" : "none",
            borderRight: isDesktop ? "1px solid #1a1a20" : "none"
          }}>

            {/* Terminal top bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: "6px" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#ff5f57" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#febc2e" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#28c840" }} />
              </div>
              <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#333336", letterSpacing: "0.1em" }}>
                forge_pipeline.exe
              </div>
              <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#22c55e", display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{
                  width: "5px", height: "5px", borderRadius: "50%",
                  backgroundColor: "#22c55e",
                  boxShadow: "0 0 6px #22c55e",
                  display: "inline-block"
                }} />
                LIVE
              </div>
            </div>

            {/* Video */}
            <div style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "12px",
              overflow: "hidden",
              backgroundColor: "#000000",
              border: "1px solid #1e1e24"
            }}>
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              >
                <source src="/codesense_ai.mp4" type="video/mp4" />
              </video>

              {/* Scan line */}
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(to bottom, transparent ${scanLine - 2}%, rgba(34,197,94,0.04) ${scanLine}%, transparent ${scanLine + 2}%)`,
                pointerEvents: "none"
              }} />

              {/* Vignette */}
              <div style={{
                position: "absolute", inset: 0,
                background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)",
                pointerEvents: "none"
              }} />

              {/* Corner brackets */}
              <div style={{ position: "absolute", top: "12px", left: "12px", width: "20px", height: "20px", borderTop: "2px solid #22c55e", borderLeft: "2px solid #22c55e", opacity: 0.8 }} />
              <div style={{ position: "absolute", top: "12px", right: "12px", width: "20px", height: "20px", borderTop: "2px solid #22c55e", borderRight: "2px solid #22c55e", opacity: 0.8 }} />
              <div style={{ position: "absolute", bottom: "12px", left: "12px", width: "20px", height: "20px", borderBottom: "2px solid #22c55e", borderLeft: "2px solid #22c55e", opacity: 0.8 }} />
              <div style={{ position: "absolute", bottom: "12px", right: "12px", width: "20px", height: "20px", borderBottom: "2px solid #22c55e", borderRight: "2px solid #22c55e", opacity: 0.8 }} />
            </div>

            {/* Stats Row */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: isMobile ? "8px" : "12px"
            }}>
              {[
                { label: "LATENCY", value: "0.24ms" },
                { label: "ACCURACY", value: "99.7%" },
                { label: "UPTIME", value: "99.9%" }
              ].map((stat, i) => (
                <div key={i} style={{
                  backgroundColor: "rgba(34,197,94,0.03)",
                  border: "1px solid rgba(34,197,94,0.08)",
                  borderRadius: "8px",
                  padding: isMobile ? "8px" : "10px 12px",
                  textAlign: "center"
                }}>
                  <div style={{ fontSize: isMobile ? "13px" : "15px", fontWeight: 700, color: "#22c55e", fontFamily: "monospace" }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: "9px", color: "#333336", fontFamily: "monospace", letterSpacing: "0.1em", marginTop: "2px" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Pipeline Steps */}
          <div style={{
            backgroundColor: "#060607",
            padding: isMobile ? "20px" : "32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "24px"
          }}>
            <div>
              <div style={{
                fontSize: "11px",
                fontFamily: "monospace",
                color: "#333336",
                letterSpacing: "0.15em",
                marginBottom: "20px",
                textTransform: "uppercase"
              }}>
                // Analysis Pipeline
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {pipelineSteps.map((step, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    style={{
                      padding: isMobile ? "14px" : "20px",
                      backgroundColor: hoveredIdx === idx ? "rgba(34,197,94,0.04)" : "transparent",
                      border: "1px solid",
                      borderColor: hoveredIdx === idx ? "rgba(34,197,94,0.15)" : "transparent",
                      borderRadius: "12px",
                      transition: "all 0.2s ease",
                      cursor: "default",
                      position: "relative",
                      overflow: "hidden"
                    }}
                  >
                    <div style={{
                      position: "absolute", left: 0, top: "20%", bottom: "20%",
                      width: "2px", backgroundColor: "#22c55e", borderRadius: "2px",
                      opacity: hoveredIdx === idx ? 1 : 0,
                      transition: "opacity 0.2s ease"
                    }} />

                    <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                      <div style={{
                        fontFamily: "monospace",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: hoveredIdx === idx ? "#22c55e" : "#2a2a2f",
                        backgroundColor: hoveredIdx === idx ? "rgba(34,197,94,0.08)" : "rgba(255,255,255,0.02)",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        border: "1px solid",
                        borderColor: hoveredIdx === idx ? "rgba(34,197,94,0.2)" : "#1a1a1f",
                        transition: "all 0.2s ease",
                        flexShrink: 0,
                        marginTop: "2px"
                      }}>
                        {step.num}
                      </div>

                      <div style={{ flex: 1 }}>
                        <h4 style={{
                          fontSize: isMobile ? "14px" : "15px",
                          fontWeight: 600,
                          color: hoveredIdx === idx ? "#ffffff" : "#aaaaaa",
                          margin: "0 0 6px 0",
                          letterSpacing: "-0.01em",
                          transition: "color 0.2s ease"
                        }}>
                          {step.title}
                        </h4>
                        <p style={{
                          fontSize: isMobile ? "12px" : "13px",
                          color: "#444448",
                          margin: 0,
                          lineHeight: 1.6,
                          transition: "color 0.2s ease"
                        }}>
                          {step.desc}
                        </p>

                        <div style={{
                          maxHeight: hoveredIdx === idx ? "30px" : "0px",
                          opacity: hoveredIdx === idx ? 1 : 0,
                          overflow: "hidden",
                          transition: "all 0.25s ease",
                          marginTop: hoveredIdx === idx ? "10px" : "0px"
                        }}>
                          <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#22c55e", letterSpacing: "0.05em" }}>
                            {step.icon} {step.meta}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => window.location.href = "/review"}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#16a34a";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(34,197,94,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#22c55e";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(34,197,94,0.15)";
              }}
              style={{
                width: "100%",
                padding: isMobile ? "14px" : "16px",
                backgroundColor: "#22c55e",
                color: "#000000",
                border: "none",
                borderRadius: "12px",
                fontSize: isMobile ? "13px" : "14px",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s ease",
                boxShadow: "0 0 20px rgba(34,197,94,0.15)",
                letterSpacing: "-0.01em"
              }}
            >
              Enter Core Workspace <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
