// frontend/src/components/landing/Hero.tsx

"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Framer Motion Variants for cleaner orchestration
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      // use numeric bezier for typing compatibility with Framer Motion
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "120px 16px 60px 16px" : "120px 64px 80px 64px",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        backgroundColor: "transparent",
      }}
    >
      {/* 3D Radial Glow Orbs with Floating Breathing Animation */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: [0.42, 0, 0.58, 1],
        }}
        style={{
          position: "absolute",
          top: "15%",
          left: "15%",
          width: isMobile ? "250px" : "500px",
          height: isMobile ? "250px" : "500px",
          background: "rgba(34, 197, 94, 0.05)",
          borderRadius: "50%",
          filter: "blur(100px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Main Grid Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(12, minmax(0, 1fr))",
          gap: isMobile ? "48px" : "32px",
          alignItems: "center",
          position: "relative",
          zIndex: 10,
          boxSizing: "border-box",
        }}
      >
        {/* LEFT COLUMN: Content Wrapper with Staggered Entry */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          style={{
            gridColumn: isMobile ? "span 1" : "span 7",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "24px",
            boxSizing: "border-box",
          }}
        >
          {/* Sparkles Badge — Fade In Left */}
          <motion.div
            variants={fadeInUp as any}
            whileHover={{ scale: 1.02 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "9999px",
              padding: "6px 14px",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
              backdropFilter: "blur(8px)",
              maxWidth: "100%",
              boxSizing: "border-box",
              cursor: "default",
            }}
          >
            <Sparkles
              size={13}
              style={{ color: "#22c55e" }}
              className="animate-pulse"
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: "#a3a3a3",
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Next-Gen Agentic Code Analysis Pipeline
            </span>
          </motion.div>

          {/* Majestic Animated Heading */}
          <motion.h1
            variants={fadeInUp as any}
            style={{
              fontSize: isMobile ? "32px" : "56px",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              margin: 0,
              width: "100%",
              wordBreak: "break-word",
            }}
          >
            Stop guessing your <br />
            <span
              style={{
                background:
                  "linear-gradient(to right, #22c55e, #4ade80, #34d399)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              code quality.
            </span>
            <br /> Prove it with RAG.
          </motion.h1>

          {/* Description Paragraph */}
          <motion.p
            variants={fadeInUp as any}
            style={{
              fontSize: isMobile ? "13px" : "16px",
              color: "#a3a3a3",
              maxWidth: "540px",
              lineHeight: 1.6,
              margin: 0,
              fontWeight: 400,
            }}
          >
            CodeSense AI executes multi-step LangGraph agent workflows and
            hybrid static scanning to cross-verify structural flaws against
            authentic documentation. Zero hallucination, absolute transparency.
          </motion.p>

          {/* CTA Buttons with Micro-interactions */}
          <motion.div
            variants={fadeInUp as any}
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: "center",
              gap: "16px",
              width: "100%",
              maxWidth: isMobile ? "100%" : "none",
              paddingTop: "8px",
              boxSizing: "border-box",
            }}
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{ width: isMobile ? "100%" : "auto" }}
            >
              <Link
                href="/sign-up"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  background: "linear-gradient(to right, #22c55e, #10b981)",
                  color: "#000000",
                  padding: "0 28px",
                  borderRadius: "12px",
                  fontWeight: 700,
                  fontSize: "14px",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(34, 197, 94, 0.25)",
                  width: "100%",
                  whiteSpace: "nowrap",
                  height: "48px",
                  boxSizing: "border-box",
                }}
              >
                Get Started Free
                <ArrowRight size={15} style={{ strokeWidth: "2.5px" }} />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{
                scale: 1.03,
                backgroundColor: "rgba(255, 255, 255, 0.03)",
              }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: isMobile ? "100%" : "auto",
                borderRadius: "12px",
              }}
            >
              <Link
                href="#features"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  color: "#d4d4d4",
                  padding: "0 24px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  backgroundColor: "rgba(255, 255, 255, 0.01)",
                  backdropFilter: "blur(4px)",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                  width: "100%",
                  whiteSpace: "nowrap",
                  height: "48px",
                  boxSizing: "border-box",
                }}
              >
                Explore Features
              </Link>
            </motion.div>
          </motion.div>

          {/* Micro Trust Indicators Row */}
          <motion.div
            variants={fadeInUp as any}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "20px",
              paddingTop: "24px",
              marginTop: "16px",
              borderTop: "1px solid rgba(255, 255, 255, 0.05)",
              width: "100%",
              fontSize: "12px",
              color: "#737373",
              fontWeight: 500,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                whiteSpace: "nowrap",
              }}
            >
              <Shield size={13} style={{ color: "#22c55e" }} /> Deep Static
              Linters
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                whiteSpace: "nowrap",
              }}
            >
              <Zap size={13} style={{ color: "#22c55e" }} /> 80+ Languages
              Covered
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                whiteSpace: "nowrap",
              }}
            >
              <Code size={13} style={{ color: "#22c55e" }} /> Tree-sitter AST
              Support
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Interactive Pipeline Terminal Card with Entry Slide Effect */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            x: isMobile ? 0 : 30,
            y: isMobile ? 20 : 0,
          }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          style={{
            gridColumn: isMobile ? "span 1" : "span 5",
            display: "flex",
            justifyContent: isMobile ? "center" : "flex-end",
            width: "100%",
            padding: "0 4px",
            boxSizing: "border-box",
          }}
        >
          {/* Cyber-box terminal frame wrapper */}
          <div
            style={{
              width: "100%",
              maxWidth: "400px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "16px",
              backgroundColor: "rgba(11, 11, 11, 0.8)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.6)",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            {/* Terminal Header Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                userSelect: "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(239, 68, 68, 0.4)",
                  }}
                />
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(245, 158, 11, 0.4)",
                  }}
                />
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(34, 197, 94, 0.4)",
                  }}
                />
                <span
                  style={{
                    fontSize: "11px",
                    color: "#737373",
                    fontFamily: "monospace",
                    marginLeft: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Terminal size={11} /> review_pipeline.py
                </span>
              </div>
              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "monospace",
                  color: "#34d399",
                  backgroundColor: "rgba(52, 211, 153, 0.1)",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  border: "1px solid rgba(52, 211, 153, 0.15)",
                }}
              >
                Live Engine
              </span>
            </div>

            {/* Dashboard Inside Visual Body */}
            <div
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                boxSizing: "border-box",
              }}
            >
              {/* Overall Grade Card */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.01)",
                  border: "1px solid rgba(255, 255, 255, 0.04)",
                  borderRadius: "12px",
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#525252",
                      display: "block",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                    }}
                  >
                    Overall Repository Score
                  </span>
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: "#ffffff",
                      fontFamily: "monospace",
                      marginTop: "2px",
                      display: "block",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Grade A+
                  </span>
                </div>
                {/* Circular Tracker with Continuous Subtle Rotation */}
                <motion.div
                  animate={{ rotate: [30, 390] }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "4px solid #22c55e",
                    borderRightColor: "transparent",
                    display: "flex",
                    alignItems: "center",
                    flexShrink: 0,
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#22c55e",
                      fontFamily: "monospace",
                    }}
                  >
                    94%
                  </span>
                </motion.div>
              </div>

              {/* Feedbacks list wrapper */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "10px",
                    color: "#525252",
                    display: "block",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                  }}
                >
                  Engine Analysis Feedback
                </span>

                {/* Critical item card */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    backgroundColor: "rgba(239, 68, 68, 0.01)",
                    border: "1px solid rgba(239, 68, 68, 0.12)",
                    padding: "12px",
                    borderRadius: "12px",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: "#ef4444",
                      marginTop: "4px",
                      flexShrink: 0,
                      boxShadow: "0 0 8px rgba(239,68,68,0.5)",
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#e5e5e5",
                        }}
                      >
                        Security Defect
                      </span>
                      <span
                        style={{
                          fontSize: "9px",
                          fontFamily: "monospace",
                          backgroundColor: "rgba(239,68,68,0.1)",
                          color: "#f87171",
                          padding: "1px 6px",
                          borderRadius: "4px",
                          border: "1px solid rgba(239,68,68,0.15)",
                        }}
                      >
                        Critical
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "11px",
                        color: "#a3a3a3",
                        marginTop: "6px",
                        margin: 0,
                        lineHeight: 1.4,
                      }}
                    >
                      SQL Injection vector located in raw query string injection
                      points.
                    </p>
                  </div>
                </div>

                {/* Performance Warning card */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    backgroundColor: "rgba(245, 158, 11, 0.01)",
                    border: "1px solid rgba(245, 158, 11, 0.12)",
                    padding: "12px",
                    borderRadius: "12px",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: "#f59e0b",
                      marginTop: "4px",
                      flexShrink: 0,
                      boxShadow: "0 0 8px rgba(245,158,11,0.5)",
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#e5e5e5",
                        }}
                      >
                        Performance Warning
                      </span>
                      <span
                        style={{
                          fontSize: "9px",
                          fontFamily: "monospace",
                          backgroundColor: "rgba(245,158,11,0.1)",
                          color: "#fbbf24",
                          padding: "1px 6px",
                          borderRadius: "4px",
                          border: "1px solid rgba(245,158,11,0.15)",
                        }}
                      >
                        Medium
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "11px",
                        color: "#a3a3a3",
                        marginTop: "6px",
                        margin: 0,
                        lineHeight: 1.4,
                      }}
                    >
                      Un-cached database call identified inside hot execution
                      loops.
                    </p>
                  </div>
                </div>
              </div>

              {/* RAG Verification Footer bar */}
              <div
                style={{
                  paddingTop: "12px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                  display: "flex",
                  flexDirection: isMobile ? "column" : "row",
                  alignItems: isMobile ? "flex-start" : "center",
                  gap: "8px",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#737373",
                    fontSize: "11px",
                    minWidth: 0,
                  }}
                >
                  <CheckCircle2
                    size={13}
                    style={{ color: "#22c55e", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Verified with PEP-8 & OWASP Base
                  </span>
                </div>
                <span
                  style={{
                    color: "#525252",
                    fontFamily: "monospace",
                    fontSize: "10px",
                    flexShrink: 0,
                  }}
                >
                  Citations: 04
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
