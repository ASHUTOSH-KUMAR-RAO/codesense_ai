// frontend/src/components/landing/HowItWorks.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Code Submission", desc: "Paste your code into the Monaco Editor. Our machine learning core instantly identifies the syntax grammar and complexity footprint." },
  { num: "02", title: "Static Analysis", desc: "Asynchronous backend workers trigger multi-language scanners in isolated containers to run parallel security reviews." },
  { num: "03", title: "RAG Agent Retrieval", desc: "The LangGraph agent transforms issues into semantic vector queries, drawing documentation context from Supabase pgvector." },
  { num: "04", title: "Streaming Review", desc: "Server-Sent Events (SSE) stream detailed token reviews directly to your screen with clickable citations and interactive diff mappings." }
];

export default function HowItWorks() {
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="how-it-works"
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: isMobile ? "60px 16px" : "100px 24px",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 10
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 80px auto" }}
      >
        <h2 style={{ fontSize: isMobile ? "28px" : "40px", fontWeight: 900, color: "#ffffff", margin: "0 0 16px 0", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
          The Engine Pipeline
        </h2>
        <p style={{ fontSize: isMobile ? "13px" : "16px", color: "#a3a3a3", lineHeight: 1.6, margin: 0 }}>
          Discover how CodeSense AI analyzes your codebase and compiles high-integrity citation maps in seconds.
        </p>
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(4, minmax(0, 1fr))",
          gap: isMobile ? "40px" : "24px",
          width: "100%",
          boxSizing: "border-box"
        }}
      >
        {steps.map((step, i) => {
          const isHovered = hoveredIndex === i;
          const isAnyHovered = hoveredIndex !== null;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              animate={{
                opacity: isAnyHovered ? (isHovered ? 1 : 0.35) : 1,
                scale: isHovered ? 1.04 : 1,
              }}
              style={{
                position: "relative",
                textAlign: "left",
                padding: "24px",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.02)",
                backgroundColor: isHovered ? "rgba(255, 255, 255, 0.02)" : "transparent",
                backdropFilter: isHovered ? "blur(12px)" : "none",
                transition: "background-color 0.3s ease, border-color 0.3s ease, opacity 0.3s ease, scale 0.3s ease",
                boxSizing: "border-box",
                cursor: "pointer"
              }}
            >
              <motion.div
                animate={{
                  color: isHovered ? "#22c55e" : "rgba(34, 197, 94, 0.15)",
                  textShadow: isHovered ? "0 0 20px rgba(34, 197, 94, 0.6)" : "none"
                }}
                style={{ fontSize: "56px", fontWeight: 900, fontFamily: "monospace", lineHeight: 1, marginBottom: "16px", transition: "color 0.3s ease, text-shadow 0.3s ease" }}
              >
                {step.num}
              </motion.div>

              <h3 style={{ fontSize: "17px", fontWeight: 700, color: isHovered ? "#22c55e" : "#ffffff", margin: "0 0 10px 0", transition: "color 0.3s ease" }}>
                {step.title}
              </h3>

              <p style={{ fontSize: "13px", color: isHovered ? "#d4d4d4" : "#737373", lineHeight: 1.6, margin: 0, transition: "color 0.3s ease" }}>
                {step.desc}
              </p>

              {!isMobile && i < 3 && (
                <div style={{ position: "absolute", top: "52px", right: "-16px", width: "28px", height: "2px", backgroundColor: "rgba(255, 255, 255, 0.05)", zIndex: 5 }}>
                  <motion.div
                    animate={{ left: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                    style={{ position: "absolute", top: 0, width: "50%", height: "100%", background: "linear-gradient(90deg, transparent, #22c55e, transparent)" }}
                  />
                </div>
              )}
            </motion.div>
          );
        }
        )}
      </div>
    </section>
  );
}
