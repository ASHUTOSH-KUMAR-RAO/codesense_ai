// frontend/src/app/(dashboard)/review/[id]/page.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Check,
  Code2,
  Copy,
  Loader2,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ReviewDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [review, setReview] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("issues");
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    fetchReview();
    return () => window.removeEventListener("resize", handleResize);
  }, [id]);

  const fetchReview = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/review/${id}`);
      if (!response.ok) throw new Error("Review logs not found");
      const data = await response.json();
      setReview(data);
    } catch (error) {
      toast.error("Failed to fetch historical pipeline parameters");
      router.push("/history");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(review?.formatted_code || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success("Code copied!");
  };

  const getGradeColor = (grade: string) => {
    if (grade === "A") return "#22c55e";
    if (grade === "B") return "#3b82f6";
    if (grade === "C") return "#f59e0b";
    return "#ef4444";
  };

  const getSeverityColor = (severity: string) => {
    if (severity === "critical") return "#ef4444";
    if (severity === "high") return "#f97316";
    if (severity === "medium") return "#f59e0b";
    return "#22c55e";
  };

  const tabs = [
    { id: "issues", label: "Issues", icon: Shield },
    { id: "citations", label: "Citations", icon: BookOpen },
    { id: "formatted", label: "Fixed Code", icon: Code2 },
    { id: "original", label: "Original", icon: TrendingUp },
  ];

  if (loading) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 80px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "transparent",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <Loader2
            size={24}
            className="animate-spin"
            style={{ color: "#22c55e" }}
          />
          <p
            style={{
              color: "#525252",
              fontSize: "13px",
              fontFamily: "monospace",
            }}
          >
            Retrieving archive metrics...
          </p>
        </div>
      </div>
    );
  }

  if (!review) return null;

  return (
    <div
      style={{
        padding: isMobile ? "84px 16px 40px 16px" : "40px 48px",
        maxWidth: "1100px",
        margin: "0 auto",
        boxSizing: "border-box",
        textAlign: "left",
      }}
    >
      {/* HEADER ROW CONFIGURATIONS */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: "32px" }}
      >
        <button
          onClick={() => router.back()}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "#525252",
            background: "none",
            border: "none",
            fontSize: "13px",
            fontWeight: 600,
            cursor: "pointer",
            marginBottom: "24px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#525252")}
        >
          <ArrowLeft size={14} />
          <span>Back to audit logs</span>
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            width: "100%",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: isMobile ? "22px" : "28px",
                fontWeight: 800,
                color: "#ffffff",
                margin: "0 0 6px 0",
                letterSpacing: "-0.02em",
              }}
            >
              Review Details
            </h1>
            <p
              style={{
                fontSize: "12px",
                color: "#666666",
                margin: 0,
                fontFamily: "monospace",
              }}
            >
              ID: {id} &bull; {review.language} &bull;{" "}
              {new Date(review.created_at).toLocaleDateString()}
            </p>
          </div>

          {/* Core Grade Shield Badge */}
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 800,
              color: getGradeColor(review.letter_grade),
              backgroundColor: `${getGradeColor(review.letter_grade)}12`,
              border: `1px solid ${getGradeColor(review.letter_grade)}25`,
              flexShrink: 0,
            }}
          >
            {review.letter_grade}
          </div>
        </div>
      </motion.div>

      {/* STATS MATRIX HORIZONTAL GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
          gap: "16px",
          marginBottom: "32px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {[
          {
            label: "Quality Score",
            value: `${review.quality_score}/100`,
            icon: TrendingUp,
            color: getGradeColor(review.letter_grade),
          },
          {
            label: "Issues Captured",
            value: review.review_data?.issues?.length || 0,
            icon: Shield,
            color: "#f59e0b",
          },
          {
            label: "RAG Citations",
            value: review.citations?.length || 0,
            icon: BookOpen,
            color: "#3b82f6",
          },
          {
            label: "Runtime Tier",
            value: review.language,
            icon: Code2,
            color: "#8b5cf6",
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              style={{
                backgroundColor: "rgba(14, 14, 14, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.04)",
                borderRadius: "16px",
                padding: "20px",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    color: "#525252",
                    fontSize: "11px",
                    fontWeight: 600,
                  }}
                >
                  {stat.label}
                </span>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: `${stat.color}10`,
                  }}
                >
                  <Icon size={12} style={{ color: stat.color }} />
                </div>
              </div>
              <p
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: 0,
                  fontFamily: "monospace",
                }}
              >
                {stat.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* ARCHIVE CORE SUMMARY BOX */}
      {review.review_data?.summary && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          style={{
            backgroundColor: "rgba(14, 14, 14, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.04)",
            borderRadius: "20px",
            padding: "24px",
            marginBottom: "32px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "12px",
            }}
          >
            <Zap
              size={14}
              style={{ color: "#22c55e", fill: "rgba(34, 197, 94, 0.1)" }}
            />
            <span
              style={{ fontSize: "13px", fontWeight: 700, color: "#ffffff" }}
            >
              Engine Pipeline Summary
            </span>
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#a3a3a3",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {review.review_data.summary}
          </p>
        </motion.div>
      )}

      {/* INTERACTIVE DATA CONSOLE TABS VIEW */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          backgroundColor: "#0a0a0a",
          border: "1px solid rgba(255, 255, 255, 0.06)",
          borderRadius: "24px",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Tab Header Ribbon */}
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
            overflowX: "auto",
            backgroundColor: "rgba(255,255,255,0.01)",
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
                  padding: "14px 24px",
                  fontSize: "12px",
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

        {/* Tab Interactive Window Body */}
        <div style={{ padding: "24px", boxSizing: "border-box" }}>
          <AnimatePresence mode="wait">
            {/* VIEW SUB-LAYER: ISSUES LISTS */}
            {activeTab === "issues" && (
              <motion.div
                key="issues"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {review.review_data?.issues?.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "40px 0",
                      color: "#22c55e",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    &bull; Safe Baseline Confirmed. Zero code violations
                    detected.
                  </div>
                ) : (
                  review.review_data?.issues?.map((issue: any, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      style={{
                        backgroundColor: "rgba(14, 14, 14, 0.4)",
                        border: "1px solid rgba(255, 255, 255, 0.04)",
                        borderRadius: "14px",
                        padding: "16px",
                        boxSizing: "border-box",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "start",
                          justifyContent: "space-between",
                          gap: "16px",
                          marginBottom: "8px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <div
                            style={{
                              width: "6px",
                              height: "6px",
                              borderRadius: "50%",
                              backgroundColor: getSeverityColor(issue.severity),
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              fontSize: "13.5px",
                              fontWeight: 600,
                              color: "#ffffff",
                            }}
                          >
                            {issue.message}
                          </span>
                        </div>
                        <div
                          style={{ display: "flex", gap: "6px", flexShrink: 0 }}
                        >
                          <span
                            style={{
                              fontSize: "10px",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              padding: "2px 8px",
                              borderRadius: "6px",
                              color: getSeverityColor(issue.severity),
                              backgroundColor: `${getSeverityColor(issue.severity)}12`,
                            }}
                          >
                            {issue.severity}
                          </span>
                          {issue.line_number && (
                            <span
                              style={{
                                fontSize: "10px",
                                padding: "2px 6px",
                                borderRadius: "6px",
                                color: "#525252",
                                backgroundColor: "rgba(255, 255, 255, 0.03)",
                                fontFamily: "monospace",
                              }}
                            >
                              L{issue.line_number}
                            </span>
                          )}
                        </div>
                      </div>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#737373",
                          margin: 0,
                          lineHeight: 1.5,
                          paddingLeft: "14px",
                        }}
                      >
                        {issue.suggestion}
                      </p>
                    </motion.div>
                  ))
                )}
              </motion.div>
            )}

            {/* VIEW SUB-LAYER: CITATIONS MAPS */}
            {activeTab === "citations" && (
              <motion.div
                key="citations"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {review.citations?.length === 0 ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "40px 0",
                      color: "#525252",
                      fontSize: "13px",
                    }}
                  >
                    No source reference tracking schemas returned.
                  </div>
                ) : (
                  review.citations?.map((citation: any, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      style={{
                        backgroundColor: "rgba(14, 14, 14, 0.4)",
                        border: "1px solid rgba(255, 255, 255, 0.04)",
                        borderRadius: "14px",
                        padding: "16px",
                        boxSizing: "border-box",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          marginBottom: "8px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "#22c55e",
                          }}
                        >
                          {citation.title}
                        </span>
                        <span
                          style={{
                            fontSize: "11px",
                            color: "#525252",
                            fontFamily: "monospace",
                          }}
                        >
                          {Math.round(citation.relevance_score * 100)}% match
                          weight
                        </span>
                      </div>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "#737373",
                          margin: 0,
                          lineHeight: 1.5,
                          fontStyle: "italic",
                        }}
                      >
                        "{citation.excerpt}"
                      </p>
                      <p
                        style={{
                          fontSize: "10px",
                          color: "#404040",
                          margin: "10px 0 0 0",
                          fontFamily: "monospace",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Source Mapping Link: {citation.source}
                      </p>
                    </motion.div>
                  ))
                )}
              </motion.div>
            )}

            {/* VIEW SUB-LAYER: REFACTORED PATCH */}
            {activeTab === "formatted" && (
              <motion.div
                key="formatted"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginBottom: "10px",
                  }}
                >
                  <button
                    onClick={handleCopy}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "none",
                      border: "none",
                      color: "#525252",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#ffffff")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#525252")
                    }
                  >
                    {copied ? (
                      <Check size={12} style={{ color: "#22c55e" }} />
                    ) : (
                      <Copy size={12} />
                    )}
                    <span>{copied ? "Copied Patch!" : "Copy Code"}</span>
                  </button>
                </div>
                <pre
                  style={{
                    margin: 0,
                    fontSize: "12px",
                    color: "#cccccc",
                    backgroundColor: "rgba(255,255,255,0.01)",
                    border: "1px solid rgba(255,255,255,0.03)",
                    borderRadius: "14px",
                    padding: "16px",
                    overflowX: "auto",
                    fontFamily: "JetBrains Mono, monospace",
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {review.formatted_code || "No formatted code payload cached."}
                </pre>
              </motion.div>
            )}

            {/* VIEW SUB-LAYER: ORIGINAL PAYLOAD */}
            {activeTab === "original" && (
              <motion.div
                key="original"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <pre
                  style={{
                    margin: 0,
                    fontSize: "12px",
                    color: "#666666",
                    backgroundColor: "rgba(255,255,255,0.01)",
                    border: "1px solid rgba(255,255,255,0.03)",
                    borderRadius: "14px",
                    padding: "16px",
                    overflowX: "auto",
                    fontFamily: "JetBrains Mono, monospace",
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {review.original_code || "Empty payload structure returned."}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
