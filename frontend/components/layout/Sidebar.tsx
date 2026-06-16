// frontend/src/components/layout/Sidebar.tsx
"use client";

import { UserButton } from "@clerk/nextjs";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  History,
  LayoutDashboard,
  Settings,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "New Review", href: "/review", icon: Code2 },
  { label: "History", href: "/history", icon: History },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setCollapsed(true); // Mobile filters start tracking close layout defaults
      } else {
        setCollapsed(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sync main grid layout tracking margins padding shifts
  useEffect(() => {
    const mainContent = document.querySelector("main");
    if (mainContent) {
      mainContent.style.paddingLeft = isMobile
        ? "0px"
        : collapsed
          ? "64px"
          : "240px";
      mainContent.style.transition =
        "padding-left 0.3s cubic-bezier(0.16, 1, 0.3, 1)";
    }
  }, [collapsed, isMobile]);

  const sidebarWidth = isMobile
    ? collapsed
      ? "0px"
      : "100vw"
    : collapsed
      ? "64px"
      : "240px";

  return (
    <>
      {/* 🎯 STANDALONE MOBILE FLOATING TOGGLE BUTTON - Completely detached from container boundaries */}
      {isMobile && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 999, // Super high index to float over everything
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            backgroundColor: "#0a0a0a",
            border: "1px solid rgba(34, 197, 94, 0.3)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(34, 197, 94, 0.25)",
          }}
        >
          {/* Icon conditional rendering explicitly changed to ChevronRight / X */}
          {collapsed ? (
            <ChevronRight size={22} style={{ color: "#22c55e" }} />
          ) : (
            <X size={20} style={{ color: "#ef4444" }} />
          )}
        </button>
      )}

      {/* Mobile Back-drop background overlay */}
      {isMobile && !collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(6px)",
            zIndex: 40,
          }}
        />
      )}

      {/* MAIN SIDEBAR CONSOLE ELEMENT */}
      <motion.aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          zIndex: 45,
          display: "flex",
          flexDirection: "column",
          borderRight:
            isMobile && collapsed
              ? "none"
              : "1px solid rgba(255, 255, 255, 0.06)",
          backgroundColor: "#0a0a0a",
          width: sidebarWidth,
          transition: "width 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {/* Safe Spacer Zone */}
        <div style={{ height: "80px", flexShrink: 0 }} />

        {/* INTERACTIVE NAVIGATION PANEL */}
        <nav
          style={{
            flex: 1,
            padding: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            boxSizing: "border-box",
            width: "100%",
          }}
        >
          {navItems.map((item, i) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            const isHovered = hoveredHref === item.href;

            return (
              <div
                key={item.href}
                style={{ position: "relative", width: "100%" }}
                onMouseEnter={() => setHoveredHref(item.href)}
                onMouseLeave={() => setHoveredHref(null)}
              >
                <Link
                  href={item.href}
                  onClick={() => {
                    if (isMobile) setCollapsed(true);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      collapsed && !isMobile ? "center" : "flex-start",
                    gap: "12px",
                    padding: "12px",
                    borderRadius: "10px",
                    textDecoration: "none",
                    position: "relative",
                    transition: "all 0.2s ease",
                    backgroundColor: isActive
                      ? "rgba(34, 197, 94, 0.08)"
                      : isHovered
                        ? "rgba(255, 255, 255, 0.02)"
                        : "transparent",
                    color: isActive
                      ? "#22c55e"
                      : isHovered
                        ? "#ffffff"
                        : "#737373",
                    boxSizing: "border-box",
                    width: "100%",
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      style={{
                        position: "absolute",
                        left: 0,
                        top: "25%",
                        width: "3px",
                        height: "50%",
                        backgroundColor: "#22c55e",
                        borderRadius: "9999px",
                      }}
                    />
                  )}

                  <Icon
                    size={16}
                    style={{
                      flexShrink: 0,
                      strokeWidth: isActive ? "2.5px" : "2px",
                    }}
                  />

                  {(!collapsed || isMobile) && (
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </span>
                  )}
                </Link>

                {/* 🎯 ULTRA-FIXED DYNAMIC DESKTOP FLYOUT TOOLTIP CARD */}
                {collapsed && !isMobile && isHovered && (
                  <div
                    style={{
                      position: "absolute",
                      left: "72px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      backgroundColor: "#111111",
                      border: "1px solid rgba(34, 197, 94, 0.3)",
                      color: "#ffffff",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "6px 12px",
                      borderRadius: "6px",
                      pointerEvents: "none",
                      whiteSpace: "nowrap",
                      zIndex: 9999, // Keep on top of any page nodes
                      boxShadow:
                        "0 4px 15px rgba(0,0,0,0.8), 0 0 10px rgba(34, 197, 94, 0.1)",
                    }}
                  >
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* BOTTOM UTILITY ACTIONS CONTROL */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "100%",
            paddingBottom: "24px",
            boxSizing: "border-box",
          }}
        >
          {/* DESKTOP TOGGLE TRIGGER */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                justifyContent: collapsed ? "center" : "flex-end",
                padding: "0 14px",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <button
                onClick={() => setCollapsed(!collapsed)}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  color: "#737373",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.borderColor = "rgba(34, 197, 94, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#737373";
                  e.currentTarget.style.borderColor =
                    "rgba(255, 255, 255, 0.05)";
                }}
              >
                {collapsed ? (
                  <ChevronRight size={14} />
                ) : (
                  <ChevronLeft size={14} />
                )}
              </button>
            </div>
          )}
          {/* USER PROFILE SECTION */}
          <div
            style={{
              padding: "16px 12px 0 12px",
              borderTop: "1px solid rgba(255, 255, 255, 0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "12px",
              boxSizing: "border-box",
              width: "100%",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", flexShrink: 0 }}
            >
              <UserButton />
            </div>
            {(!collapsed || isMobile) && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  textAlign: "left",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    color: "#ffffff",
                    fontWeight: 500,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  My Account
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    color: "#525252",
                    marginTop: "1px",
                  }}
                >
                  Free Plan
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
}
