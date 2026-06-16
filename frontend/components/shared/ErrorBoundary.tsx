
// frontend/src/components/shared/ErrorBoundary.tsx
"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { ShieldAlert, RefreshCw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[CRITICAL_CORE_EXCEPTION]:", error, errorInfo);
  }

  returnToSafety = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/dashboard";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: "80vh", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", boxSizing: "border-box" }}>
          <div style={{ maxWidth: "460px", padding: "32px", backgroundColor: "rgba(239, 68, 68, 0.02)", border: "1px solid rgba(239, 68, 68, 0.15)", borderRadius: "20px", textAlign: "center", boxShadow: "0 0 30px rgba(239, 68, 68, 0.02)" }}>
            <div style={{ width: "48px", height: "48px", borderRadius: "14px", backgroundColor: "rgba(239, 68, 68, 0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px auto" }}>
              <ShieldAlert size={20} style={{ color: "#ef4444" }} />
            </div>

            <h2 style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: 700, color: "#ffffff", fontFamily: "monospace" }}>
              [ KERNEL_PANIC_ISOLATED ]
            </h2>
            <p style={{ margin: "0 0 24px 0", fontSize: "12.5px", color: "#737373", lineHeight: 1.6 }}>
              The runtime agent caught an unhandled stack loop. The memory partition context has been truncated safely to prevent credentials exposure.
            </p>

            <button
              onClick={this.returnToSafety}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px 18px", borderRadius: "10px", color: "#ffffff", fontSize: "12.5px", fontWeight: 600, cursor: "pointer", fontFamily: "monospace", transition: "all 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
            >
              <RefreshCw size={12} />
              REBOOT_SESSION
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
