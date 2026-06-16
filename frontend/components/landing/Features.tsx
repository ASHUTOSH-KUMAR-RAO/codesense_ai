// frontend/src/components/landing/Features.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Terminal, Cpu, Database, Eye, CheckCircle2 } from "lucide-react";

// Unique Agent features mapped into complex mathematical parameters
const analysisNodes = [
  { id: 1, title: "Deep Security Scan", icon: <ShieldAlert size={20} />, data: "Criticals: 3 | Hardcoded Secrets", desc: "Native Bandit & Gosec isolated container scanning pipeline." },
  { id: 2, title: "Structured RAG Citations", icon: <Database size={20} />, data: "Refs: 14 | OWASP, PEP-8 | Zero Hallucination", desc: "Context-backed documentation retrieval and verification engine." },
  { id: 3, title: "Complexity Metrics", icon: <Terminal size={20} />, data: "Radon: 6.2 | Long Methods | Cognitive Load", desc: "Runtime complexity, nested loops, and cognitive load tracing." },
  { id: 4, title: "Hybrid Tier support", icon: <Cpu size={20} />, data: "Native: Python, Go, Rust | Tree-sitter: 80+ Langs", desc: "Dedicated scanner tiers mixed with universal AST parsing." }
];

export default function Features() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState(1);
  const [rotationAngle, setRotationAngle] = useState(0);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);

    // Slow mathematical continuous auto-rotation
    const interval = setInterval(() => {
      setRotationAngle(prev => (prev + 0.1) % 360);
    }, 100);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(interval);
    };
  }, []);

  const activeNode = analysisNodes.find(node => node.id === activeNodeId);

  return (
    <section
      id="features-cortex"
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: isMobile ? "80px 16px" : "120px 24px",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 10
      }}
    >
      {/* Redesigned Section Header with staggered animation */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 100px auto" }}
      >
        <h2 style={{ fontSize: isMobile ? "28px" : "40px", fontWeight: 900, color: "#ffffff", margin: "0 0 16px 0", letterSpacing: "-0.03em", lineHeight: 1.2 }}>
          Production-Grade Analysis Cortex
        </h2>
        <p style={{ fontSize: isMobile ? "13px" : "16px", color: "#a3a3a3", lineHeight: 1.6, margin: 0 }}>
          Unlike static linters, our analysis nodes operate in a multi-step agent orchestra. Interact with nodes to trace live parameters.
        </p>
      </motion.div>

      {/* Main Unique Architecture: Central Vortex and Orbital Nodes */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          gap: isMobile ? "60px" : "32px",
          position: "relative",
          boxSizing: "border-box"
        }}
      >

        {/* CENTRAL VORTEX MONITOR (Locked boundary, no grid structure!) */}
        <motion.div
          animate={{ scale: [1, 1.01, 1], rotate: rotationAngle }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: isMobile ? "100%" : "55%",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "20px",
            backgroundColor: "rgba(10, 10, 10, 0.9)",
            backdropFilter: "blur(28px)",
            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.8)",
            overflow: "hidden",
            padding: "32px",
            textAlign: "left",
            boxSizing: "border-box",
            cursor: "default"
          }}
        >
          {/* Terminal window style header (no grid) */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "28px", borderBottom: "1px solid rgba(255, 255, 255, 0.04)", paddingBottom: "12px" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "rgba(239, 68, 68, 0.4)" }} />
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "rgba(245, 158, 11, 0.4)" }} />
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#22c55e" }} />
              <span style={{ fontSize: "11px", color: "#525252", fontFamily: "monospace", marginLeft: "6px" }}>cortex_stream.py</span>
            </div>
            <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#4ade80", backgroundColor: "rgba(74, 222, 128, 0.1)", padding: "2px 8px", borderRadius: "6px", border: "1px solid rgba(74, 222, 128, 0.15)", textTransform: "uppercase" }}>Live Orchestra</span>
          </div>

          {/* Dynamic Content Rendering on Node Interact */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNodeId}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              {/* Dynamic Overall score section */}
              <div style={{ border: "1px solid rgba(255, 255, 255, 0.03)", borderRadius: "14px", padding: "18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", backgroundColor: "rgba(255, 255, 255, 0.01)" }}>
                <div>
                  <span style={{ fontSize: "9px", color: "#525252", display: "block", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>Node Type</span>
                  <span style={{ fontSize: "20px", fontWeight: 800, color: "#ffffff", fontFamily: "sans-serif", marginTop: "2px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#22c55e" }}>{activeNode?.icon}</span> {activeNode?.title}
                  </span>
                </div>
                <div style={{ width: "100px", minWidth: "120px", height: "3px", backgroundColor: "#22c55e", borderRadius: "4px", position: "relative" }}>
                  <motion.div animate={{ width: [0, 100, 0]}} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut"}} style={{ position: "absolute", top: 0, left: 0, height: "100%", width: "40%", background: "linear-gradient(90deg, #4ade80, #22c55e)" }} />
                </div>
              </div>

              {/* Dynamic feedback messages/data */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", textAlign: "left", fontFamily: "monospace" }}>
                <span style={{ fontSize: "9px", color: "#525252", display: "block", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>Live Parameters Tracing</span>
                <p style={{ fontSize: "12px", color: "#d4d4d4", margin: 0, paddingLeft: "12px", borderLeft: "2px solid rgba(34, 197, 94, 0.2)"}}>{activeNode?.data}</p>
                <p style={{ fontSize: "11px", color: "#737373", margin: 0, fontStyle: "italic"}}>{activeNode?.desc}</p>
              </div>

              {/* RAG Verification Footer */}
              <div style={{ paddingTop: "12px", borderTop: "1px solid rgba(255, 255, 255, 0.04)", display: "flex", alignItems: "center", gap: "6px", color: "#525252", fontSize: "10px" }}>
                <CheckCircle2 size={12} style={{ color: "#22c55e", flexShrink: 0 }} /> Verified with semantic RAG citations pipeline
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* INTERACTIVE FEATURE NODES (Chaaro taraf semi-rotating system) */}
        <div
          style={{
            width: isMobile ? "100%" : "40%",
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "1fr",
            gap: isMobile ? "16px" : "20px",
            boxSizing: "border-box"
          }}
        >
          {analysisNodes.map((node, i) => {
            const isActive = activeNodeId === node.id;

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: isMobile ? 0 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onMouseEnter={() => setActiveNodeId(node.id)}
                whileHover={{ y: -4 }}
                style={{
                  width: "100%",
                  padding: "18px 20px",
                  borderRadius: "14px",
                  backgroundColor: isActive ? "rgba(34, 197, 94, 0.04)" : "rgba(255, 255, 255, 0.01)",
                  border: "1px solid",
                  borderColor: isActive ? "rgba(34, 197, 94, 0.2)" : "rgba(255, 255, 255, 0.03)",
                  textAlign: "left",
                  transition: "all 0.3s ease",
                  boxSizing: "border-box",
                  cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "12px"
                }}
              >
                {/* Node icon wrapper with dynamic glow */}
                <motion.div
                  animate={{ scale: isActive ? 1.05 : 1 }}
                  style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    backgroundColor: isActive ? "rgba(34, 197, 94, 0.1)" : "rgba(255, 255, 255, 0.03)",
                    color: isActive ? "#4ade80" : "#22c55e",
                    transition: "background-color 0.3s, color 0.3s"
                  }}
                >
                  {node.icon}
                </motion.div>

                {/* Node Text Content */}
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: 700, color: isActive ? "#ffffff" : "#d4d4d4", margin: 0 }}>{node.title}</h4>
                  <p style={{ fontSize: "11px", color: isActive ? "#a3a3a3" : "#525252", margin: "2px 0 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{node.data.split("|")[0].trim()}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
