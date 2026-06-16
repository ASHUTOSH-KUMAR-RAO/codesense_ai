// frontend/src/app/(dashboard)/layout.tsx
"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";

// 🚀 Injecting Shared Safety and Motion Tools Here
import ErrorBoundary from "@/components/shared/ErrorBoundary";
import PageTransition from "@/components/shared/PageTransition";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "transparent",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          width: "100%",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 20,
          paddingTop: "72px",
        }}
      >
        {/* 🛡️ Error Boundary traps downstream runtime crashes */}
        <ErrorBoundary>
          {/* 🎬 Page Transition brings smooth fluid motion to every sub-page view */}
          <PageTransition>
            <div style={{ flex: 1, width: "100%" }}>{children}</div>
          </PageTransition>
        </ErrorBoundary>

        <Footer />
      </main>
    </div>
  );
}
