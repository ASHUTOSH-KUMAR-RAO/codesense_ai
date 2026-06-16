// frontend/src/app/review/page.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, BookOpen, Shield, Sparkles, Terminal, Zap } from "lucide-react";
import { useEffect, useState } from "react";
// 🛡️ Clerk auth hook imported to extract active session tokens
import { useAuth } from "@clerk/nextjs";

// REUSABLE SUB-COMPONENTS IMPORT MATRIX
import CodeEditor from "@/components/editor/CodeEditor";
import EditorToolbar from "@/components/editor/EditorToolbar";
import BestPracticesTab from "@/components/review/BestPracticesTab";
import BugsTab from "@/components/review/BugsTab";
import CitationPanel from "@/components/review/CitationPanel";
import DiffViewer from "@/components/review/DiffViewer";
import PerformanceTab from "@/components/review/PerformanceTab";
import QualityScore from "@/components/review/QualityScore";
import SecurityTab from "@/components/review/SecurityTab";
import StreamingReview from "@/components/review/StreamingReview";
import StyleTab from "@/components/review/StyleTab";

// ZUSTAND CONTEXT MATRIX STORES
import { useEditorStore } from "@/store/editorStore";
import { useReviewStore } from "@/store/reviewStore";

export default function ReviewPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState("bugs");
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  // 🔑 Extracting getToken method from Clerk Context Layer
  const { getToken } = useAuth();

  // Zustand bindings
  const { code, setCode, language, setLanguage } = useEditorStore();
  const {
    loading,
    pipelineStatus,
    terminalStream,
    currentReview,
    runCodeReview,
  } = useReviewStore();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleReviewTrigger = async () => {
    try {
      // 🔓 Fetching cryptographic live validation string from Clerk servers
      const token = await getToken();
      if (!token) {
        console.error("[AUTH_TOKEN_MISSING]: User session might have expired.");
        return;
      }

      // Sending payload to FastAPI endpoints safely with auth token parameter
      await runCodeReview(code, language, token);
    } catch (err) {
      console.error("[TRIGGER_EXCEPTION]:", err);
    }
  };

  const tabs = [
    { id: "bugs", label: "Logic Bugs", icon: Shield },
    { id: "security", label: "Security flaws", icon: Terminal },
    { id: "performance", label: "Performance", icon: Zap },
    { id: "practices", label: "Best Practices", icon: Award },
    { id: "style", label: "Linter Style", icon: Sparkles },
    { id: "citations", label: "Citations Maps", icon: BookOpen },
  ];

  const citationItems =
    currentReview?.citations?.map((citation) => ({
      ...citation,
      relevanceScore: (citation as any).relevanceScore ?? 0,
    })) || [];

  return (
    <div
      style={{
        minHeight: "calc(100vh - 120px)",
        display: "flex",
        flexDirection: "column",
        padding: isMobile ? "84px 16px 24px 16px" : "24px 40px",
        boxSizing: "border-box",
        maxWidth: "1450px",
        margin: "0 auto",
        gap: "20px",
        width: "100%",
      }}
    >
      {/* HEADER NODES */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "flex-start" : "center",
          justifyContent: "space-between",
          gap: "16px",
          width: "100%",
        }}
      >
        <div style={{ textAlign: "left" }}>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#ffffff",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            Code Review Workspace
          </h1>
          <p
            style={{
              fontSize: "12px",
              color: "#525252",
              margin: "4px 0 0 0",
              fontFamily: "monospace",
            }}
          >
            ENGINE_MODE: MULTI_PASS_AGENT_MESH
          </p>
        </div>

        <EditorToolbar
          language={language}
          setLanguage={setLanguage}
          loading={loading}
          onRunReview={handleReviewTrigger}
        />
      </div>

      {/* FRAME LAYOUT SPLIT GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
          gap: "20px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* LEFT CONTAINER: CodeEditor */}
        <div
          style={{
            backgroundColor: "rgba(10,10,10,0.4)",
            border: "1px solid rgba(255, 255, 255, 0.03)",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: isMobile ? "400px" : "580px", // 🚀 Fixed baseline height block for grid alignment
          }}
        >
          <CodeEditor language={language} code={code} setCode={setCode} />
        </div>

        {/* RIGHT CONTAINER: Output Terminal & Reports */}
        <div
          style={{
            backgroundColor: "rgba(10,10,10,0.4)",
            border: "1px solid rgba(255, 255, 255, 0.03)",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: isMobile ? "auto" : "580px", // 🚀 Matches Left Editor height on desktop perfectly
            minHeight: isMobile ? "350px" : "auto",
          }}
        >
          <AnimatePresence mode="wait">
            {/* STATE A: Loading Terminal Logs */}
            {loading && !currentReview && (
              <motion.div
                key="streaming"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  padding: "24px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <StreamingReview
                  streamText={terminalStream}
                  isStreaming={loading}
                  status={pipelineStatus}
                />
              </motion.div>
            )}

            {/* STATE B: Idle Screen */}
            {!loading && !currentReview && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  padding: "32px",
                  boxSizing: "border-box",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: "20px",
                    border: "1px dashed rgba(34, 197, 94, 0.03)",
                    borderRadius: "16px",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    backgroundColor: "rgba(34, 197, 94, 0.02)",
                    border: "1px solid rgba(34, 197, 94, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                  }}
                >
                  <Terminal
                    size={20}
                    style={{ color: "rgba(34, 197, 94, 0.4)" }}
                  />
                </div>
                <div style={{ textAlign: "center", zIndex: 10 }}>
                  <p
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      fontWeight: 700,
                      color: "#22c55e",
                      letterSpacing: "0.15em",
                      margin: "0 0 8px 0",
                    }}
                  >
                    [ SYSTEM_STATUS: IDLE_BUFFER_READY ]
                  </p>
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#ffffff",
                      margin: "0 0 8px 0",
                    }}
                  >
                    Awaiting Target Telemetry
                  </h3>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#525252",
                      margin: 0,
                      maxWidth: "280px",
                      lineHeight: 1.6,
                    }}
                  >
                    Pipe your custom snippet buffer fields through the compiler
                    node by triggering{" "}
                    <span style={{ color: "#22c55e", fontWeight: 600 }}>
                      Run Review
                    </span>{" "}
                    above.
                  </p>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    fontFamily: "monospace",
                    fontSize: "10px",
                    color: "#262626",
                    letterSpacing: "0.05em",
                  }}
                >
                  HOST_NODE_CONNECTION_IDLE // ACCESS_GRANTED
                </div>
              </motion.div>
            )}

            {/* STATE C: Real Core Report Display */}
            {currentReview && !loading && (
              <motion.div
                key="report"
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "16px 20px 12px 20px",
                    borderBottom: "1px solid rgba(255,255,255,0.03)",
                  }}
                >
                  {/* 🚀 FIX: Secure array length calculation with optional chaining to avoid crashes */}
                  <QualityScore
                    score={currentReview?.quality_score ?? 0}
                    grade={currentReview?.letter_grade ?? "N/A"}
                    issueCount={
                      (currentReview?.bugs?.length || 0) +
                      (currentReview?.vulnerabilities?.length || 0)
                    }
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    overflowX: "auto",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
                    backgroundColor: "rgba(0,0,0,0.1)",
                    flexShrink: 0,
                  }}
                >
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    const isHovered = hoveredTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        onMouseEnter={() => setHoveredTab(tab.id)}
                        onMouseLeave={() => setHoveredTab(null)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          padding: "12px 16px",
                          fontSize: "11.5px",
                          fontWeight: 600,
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          borderBottom: "2px solid",
                          borderColor: isActive ? "#22c55e" : "transparent",
                          color: isActive
                            ? "#22c55e"
                            : isHovered
                              ? "#ffffff"
                              : "#525252",
                          transition: "all 0.2s ease",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <Icon size={12} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* 🚀 FIX: Safe array pass fallbacks to tabs components */}
                <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
                  {activeTab === "bugs" && (
                    <BugsTab bugs={currentReview?.bugs || []} />
                  )}
                  {activeTab === "security" && (
                    <SecurityTab
                      vulnerabilities={currentReview?.vulnerabilities || []}
                    />
                  )}
                  {activeTab === "performance" && (
                    <PerformanceTab metrics={currentReview?.metrics || {}} />
                  )}
                  {activeTab === "practices" && (
                    <BestPracticesTab
                      practices={currentReview?.practices || []}
                    />
                  )}
                  {activeTab === "style" && (
                    <StyleTab styles={currentReview?.styles || []} />
                  )}
                  {activeTab === "citations" && (
                    <CitationPanel citations={currentReview?.citations || []} />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* FOOTER DIFF-VIEWER EXPANSION - Always pushed below the main grid securely */}
      {currentReview && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: "10px", width: "100%" }}
        >
          <DiffViewer
            originalCode={currentReview?.original_code || ""}
            refactoredCode={currentReview?.refactored_code || ""}
            filename={`buffer.${language === "python" ? "py" : "js"}`}
          />
        </motion.div>
      )}
    </div>
  );
}
