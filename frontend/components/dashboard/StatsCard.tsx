// frontend/src/components/dashboard/StatsCard.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export default function StatsCard({
  label,
  value,
  icon: Icon,
  color,
}: StatsCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Technical terminology mapping to make the dashboard look like a security console
  const getFuturisticLabel = (txt: string) => {
    switch (txt) {
      case "Total Reviews":
        return "PIPELINE_RUNS";
      case "Avg Score":
        return "INTEGRITY_INDEX";
      case "Issues Found":
        return "THREATS_ISOLATED";
      case "Time Saved":
        return "REMEDIATION_ETA";
      default:
        return txt.toUpperCase();
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: "rgba(10, 10, 10, 0.6)",
        backdropFilter: "blur(8px)",
        border: "1px solid",
        borderColor: isHovered ? color : "rgba(255, 255, 255, 0.03)",
        borderRadius: "14px",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
        transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        cursor: "default",
        height: "84px", // Fixed minimal height to keep them sleek
        boxShadow: isHovered
          ? `0 8px 24px ${color}08, inset 0 0 12px ${color}03`
          : "none",
      }}
    >
      {/* LEFT BLOCK: Typography Layout */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          textAlign: "left",
        }}
      >
        <span
          style={{
            color: isHovered ? "#ffffff" : "#525252",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            fontFamily: "monospace",
            transition: "color 0.2s",
          }}
        >
          {getFuturisticLabel(label)}
        </span>
        <p
          style={{
            fontSize: "24px",
            fontWeight: 800,
            color: "#ffffff",
            margin: 0,
            fontFamily: "monospace",
            letterSpacing: "-0.02em",
          }}
        >
          {value}
        </p>
      </div>

      {/* RIGHT BLOCK: Dynamic Lit Icon Badge */}
      <div
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isHovered
            ? `${color}15`
            : "rgba(255, 255, 255, 0.01)",
          border: "1px solid",
          borderColor: isHovered ? `${color}30` : "rgba(255, 255, 255, 0.03)",
          boxShadow: isHovered ? `0 0 12px ${color}20` : "none",
          transition: "all 0.25s ease",
        }}
      >
        <Icon
          size={15}
          style={{
            color: isHovered ? color : "#404040",
            transition: "color 0.2s",
          }}
        />
      </div>
    </motion.div>
  );
}
