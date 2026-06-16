
// frontend/src/components/editor/LanguageBadge.tsx
"use client";

interface LanguageBadgeProps {
  language: string;
}

export default function LanguageBadge({ language }: LanguageBadgeProps) {
  const getLangColor = (lang: string) => {
    switch (lang.toLowerCase()) {
      case "python": return "#3572A5";
      case "javascript": return "#f1e05a";
      case "typescript": return "#3178c6";
      case "java": return "#b07219";
      case "go": return "#00ADD8";
      case "rust": return "#dea584";
      default: return "#22c55e";
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "11px",
        fontWeight: 600,
        color: "#ffffff",
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(255, 255, 255, 0.05)",
        padding: "4px 10px",
        borderRadius: "8px",
        textTransform: "capitalize",
      }}
    >
      <div
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          backgroundColor: getLangColor(language),
          boxShadow: `0 0 8px ${getLangColor(language)}`
        }}
      />
      <span>{language}</span>
    </div>
  );
}
