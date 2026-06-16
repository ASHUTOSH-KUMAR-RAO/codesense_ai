
// frontend/src/components/layout/CommandMenu.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, LayoutDashboard, Code2, History, Settings, Search } from "lucide-react";

export default function CommandMenu() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Shortcut Listener: CMD + K or CTRL + K to toggle menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const menuItems = [
    { label: "Go to Dashboard", path: "/dashboard", icon: LayoutDashboard, category: "Navigation" },
    { label: "Initialize New Review", path: "/review", icon: Code2, category: "Navigation" },
    { label: "View Audit History Logs", path: "/history", icon: History, category: "Navigation" },
    { label: "Open Engine Settings", path: "/settings", icon: Settings, category: "Configuration" },
  ];

  // Filtering items based on modal input search query
  const filteredItems = menuItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleNavigate = (path: string) => {
    router.push(path);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <>
      {/* 🎯 FLOATING KEYBOARD SHORTCUT TRACER BADGE (Navbar corner placement match) */}
      <div
        onClick={() => setIsOpen(true)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          backgroundColor: "rgba(255, 255, 255, 0.02)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          padding: "6px 12px",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "all 0.2s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(34, 197, 94, 0.3)"}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.05)"}
      >
        <Search size={12} style={{ color: "#737373" }} />
        <span style={{ fontSize: "11px", color: "#737373", fontWeight: 500 }}>Search console...</span>
        <kbd style={{ backgroundColor: "#161616", border: "1px solid rgba(255,255,255,0.08)", color: "#a3a3a3", fontSize: "9px", padding: "1px 5px", borderRadius: "4px", fontFamily: "monospace", marginLeft: "4px" }}>
          Ctrl K
        </kbd>
      </div>

      {/* COMMAND MENU OVAL MODAL BACKDROP LAYER */}
      <AnimatePresence>
        {isOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(8px)",
              zIndex: 99999, // Highest hierarchy bounds
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "center",
              paddingTop: "12vh",
              boxSizing: "border-box"
            }}
            onClick={() => setIsOpen(false)}
          >
            {/* CORE DIALOG FRAME CONSOLE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()} // Prevent trigger collapse when clicking box interior
              style={{
                width: "100%",
                maxWidth: "540px",
                backgroundColor: "#0d0d0d",
                border: "1px solid rgba(34, 197, 94, 0.2)",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.9), 0 0 30px rgba(34, 197, 94, 0.03)",
                margin: "0 16px",
                boxSizing: "border-box"
              }}
            >
              {/* INPUT MATRIX ROW CONTAINER */}
              <div style={{ display: "flex", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid rgba(255, 255, 255, 0.06)", gap: "12px" }}>
                <Terminal size={16} style={{ color: "#22c55e" }} />
                <input
                  type="text"
                  placeholder="Type a command or navigate engine locations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  autoFocus
                  style={{
                    flex: 1,
                    background: "none",
                    border: "none",
                    color: "#ffffff",
                    fontSize: "14px",
                    outline: "none",
                    fontFamily: "monospace"
                  }}
                />
              </div>

              {/* LIST ITEMS VIEW NODE */}
              <div style={{ padding: "8px", maxHeight: "300px", overflowY: "auto" }}>
                {filteredItems.length === 0 ? (
                  <div style={{ padding: "32px 16px", textAlign: "center", color: "#525252", fontSize: "12.5px", fontFamily: "monospace" }}>
                    No execution parameters matched string query context.
                  </div>
                ) : (
                  filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        onClick={() => handleNavigate(item.path)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "12px 16px",
                          borderRadius: "12px",
                          cursor: "pointer",
                          transition: "all 0.15s ease",
                          backgroundColor: "transparent"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "rgba(34, 197, 94, 0.05)";
                          e.currentTarget.style.paddingLeft = "20px";
                          const labelSpan = e.currentTarget.querySelector(".cmd-label") as HTMLElement;
                          if (labelSpan) labelSpan.style.color = "#22c55e";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                          e.currentTarget.style.paddingLeft = "16px";
                          const labelSpan = e.currentTarget.querySelector(".cmd-label") as HTMLElement;
                          if (labelSpan) labelSpan.style.color = "#ffffff";
                        }}
                      >
                        <Icon size={14} style={{ color: "#737373" }} />
                        <span className="cmd-label" style={{ flex: 1, fontSize: "13px", fontWeight: 600, color: "#ffffff", textAlign: "left", transition: "color 0.15s" }}>
                          {item.label}
                        </span>
                        <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#404040", backgroundColor: "rgba(255,255,255,0.01)", padding: "2px 6px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.03)" }}>
                          {item.category}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
