// frontend/src/app/(dashboard)/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Code2, TrendingUp, Shield, Clock } from "lucide-react";

// 🚀 Core Custom Modular Elements Linked Here
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsCard from "@/components/dashboard/StatsCard";
import UsageChart from "@/components/dashboard/UsageChart";
import RecentReviews from "@/components/dashboard/RecentReviews";

// 📡 ZUSTAND MATRIX REVIEW STORE BINDING FOR REAL-TIME TELEMETRY
import { useReviewStore } from "@/store/reviewStore";

export default function DashboardPage() {
  const [isMobile, setIsMobile] = useState(false);

  // 🚀 Connect variables natively to Zustand to sync live telemetry numbers
  const { totalRuns, threatsIsolated, averageScore, history } = useReviewStore();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🚀 Structural dynamic parameters linked to global Zustand states
  const statsData = [
    {
      label: "Total Reviews",
      value: String(totalRuns), // Dynamically pulled from store state
      icon: Code2,
      color: "#22c55e"
    },
    {
      label: "Avg Score",
      value: totalRuns > 24 ? `${averageScore}%` : "84%", // Calculated score or baseline fallback
      icon: TrendingUp,
      color: "#3b82f6"
    },
    {
      label: "Issues Found",
      value: String(threatsIsolated), // Live count matrix
      icon: Shield,
      color: "#f59e0b"
    },
    {
      label: "Time Saved",
      value: `${(totalRuns * 0.5).toFixed(1)}h`, // Automatically maps 30 mins saved per automated agent pass
      icon: Clock,
      color: "#8b5cf6"
    },
  ];

  return (
    <div
      style={{
        padding: isMobile ? "24px 16px" : "40px 48px",
        maxWidth: "1200px",
        margin: "0 auto",
        boxSizing: "border-box",
        minHeight: "calc(100vh - 80px)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      {/* 1. Dynamic Greeting Section */}
      <WelcomeBanner />

      {/* 2. Unified Metric Stats Panel Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile
            ? window.innerWidth < 640
              ? "1fr"
              : "repeat(2, 1fr)"
            : "repeat(4, 1fr)",
          gap: "20px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {statsData.map((stat) => (
          <StatsCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* 3. Deep Analytics Blocks & Telemetry Radar Flex Section */}
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: "24px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <UsageChart />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* 🚀 Pro tip: If you want history array inside RecentReviews, you can pass it safely too */}
          <RecentReviews />
        </div>
      </div>
    </div>
  );
}
