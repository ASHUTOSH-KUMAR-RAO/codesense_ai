// frontend/src/components/shared/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // useEffect ensures components are fully mounted on client to prevent hydration mismatch errors
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "8px",
          border: "1px solid rgba(255, 255, 255, 0.04)",
        }}
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <div
      onClick={() => setTheme(isDark ? "light" : "dark")} // 🚀 REAL CLICK ACTION CONNECTED HERE!
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "8px",
        backgroundColor: isDark
          ? "rgba(255, 255, 255, 0.01)"
          : "rgba(0, 0, 0, 0.03)",
        border: "1px solid",
        borderColor: isDark
          ? "rgba(255, 255, 255, 0.04)"
          : "rgba(0, 0, 0, 0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: isDark ? "#22c55e" : "#16a34a", // Green glow matches theme signature
        cursor: "pointer",
        transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        userSelect: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(34, 197, 94, 0.4)";
        e.currentTarget.style.backgroundColor = isDark
          ? "rgba(34, 197, 94, 0.03)"
          : "rgba(34, 197, 94, 0.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isDark
          ? "rgba(255, 255, 255, 0.04)"
          : "rgba(0, 0, 0, 0.08)";
        e.currentTarget.style.backgroundColor = isDark
          ? "rgba(255, 255, 255, 0.01)"
          : "rgba(0, 0, 0, 0.03)";
      }}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* 🎯 Icon dynamically toggles based on active window theme configuration */}
      {isDark ? (
        <Moon size={14} style={{ fill: "rgba(34, 197, 94, 0.1)" }} />
      ) : (
        <Sun size={14} style={{ fill: "rgba(34, 197, 94, 0.1)" }} />
      )}
    </div>
  );
}
