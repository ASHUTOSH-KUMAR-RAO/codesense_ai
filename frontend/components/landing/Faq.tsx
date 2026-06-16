// frontend/src/components/landing/FAQ.tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

// frontend/src/components/landing/FAQ.tsx ke faqs array mein change karo:

const faqs = [
  {
    question: "What exactly is CodeSense AI?",
    answer: "CodeSense AI is an intelligent code review platform that combines deep static analysis with Retrieval-Augmented Generation (RAG). It doesn't just find bugs; it provides context-backed suggestions with direct citations from official documentation and security best practices."
  },
  {
    question: "Which programming languages are supported?",
    answer: "We support over 80+ languages! We use a Hybrid Tier system: Tier 1 languages (Python, JS, TS, Go, Rust, etc.) get dedicated deep scanning. All other languages are supported via universal Tree-sitter AST parsing and direct LLM evaluation."
  },
  {
    question: "How does the RAG pipeline prevent hallucinations?",
    answer: "Unlike generic AI, our LangGraph agent workflows first plan a retrieval strategy. It queries a curated knowledge base of PEP guides, OWASP security standards, and documentation. Suggestions are only generated if they are grounded in these retrieved citations."
  },
  {
    question: "Is my code secure and private?",
    answer: "Absolutely. Code is processed in isolated containers during analysis. We use Clerk for enterprise-grade authentication and your code is never used to train global public models. Pro tier users also get isolated custom Supabase RAG storage."
  },
  {
    // CITATION REPLACEMENT LOGIC HERE ✅
    question: "How do the clickable citations in my review reports work?",
    answer: "Every defect, style violation, or security bottleneck flagged by CodeSense AI is paired with a direct citation badge. Clicking it opens a dedicated sidebar panel mapping the exact rule ID, source metadata, and official documentation URL (e.g., specific PEP-8 sections or OWASP entries) that triggered the suggestion, ensuring total audit transparency."
  }
];

export default function FAQ() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      style={{
        width: "100%",
        maxWidth: "800px",
        margin: "0 auto",
        padding: isMobile ? "60px 16px" : "100px 24px",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 10
      }}
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: "64px" }}
      >
        <h2 style={{ fontSize: isMobile ? "28px" : "36px", fontWeight: 800, color: "#ffffff", margin: "0 0 16px 0", letterSpacing: "-0.02em" }}>
          Frequently Asked Questions
        </h2>
        <p style={{ fontSize: "14px", color: "#a3a3a3", lineHeight: 1.6, margin: 0 }}>
          Everything you need to know about the CodeSense AI analysis engine and security protocols.
        </p>
      </motion.div>

      {/* Accordion List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
        {faqs.map((faq, i) => {
          const isOpen = activeIndex === i;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              style={{
                width: "100%",
                backgroundColor: isOpen ? "rgba(255, 255, 255, 0.02)" : "transparent",
                border: "1px solid",
                borderColor: isOpen ? "rgba(34, 197, 94, 0.3)" : "rgba(255, 255, 255, 0.05)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "all 0.3s ease",
                boxSizing: "border-box"
              }}
            >
              {/* Question Trigger */}
              <button
                onClick={() => toggleFAQ(i)}
                style={{
                  width: "100%",
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  outline: "none"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <HelpCircle size={18} style={{ color: isOpen ? "#22c55e" : "#525252", transition: "color 0.3s" }} />
                  <span style={{ fontSize: "15px", fontWeight: 600, color: isOpen ? "#ffffff" : "#d4d4d4", transition: "color 0.3s" }}>
                    {faq.question}
                  </span>
                </div>

                {/* Plus/Minus Icon with Rotation */}
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ color: isOpen ? "#22c55e" : "#525252", display: "flex", alignItems: "center" }}
                >
                  {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </motion.div>
              </button>

              {/* Collapsible Answer Content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      style={{
                        padding: "0 24px 24px 54px",
                        fontSize: "14px",
                        color: "#a3a3a3",
                        lineHeight: 1.6,
                        boxSizing: "border-box"
                      }}
                    >
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
