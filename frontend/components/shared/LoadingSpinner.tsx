
// frontend/src/components/shared/LoadingSpinner.tsx
"use client";

import { motion } from "framer-motion";

export default function LoadingSpinner({ size = 24, color = "#22c55e" }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: "2px solid rgba(255, 255, 255, 0.03)",
          borderTopColor: color,
          boxSizing: "border-box"
        }}
      />
    </div>
  );
}
