
// frontend/src/components/dashboard/WelcomeBanner.tsx
"use client";

import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";

export default function WelcomeBanner() {
  const { user } = useUser();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{ marginBottom: "36px", textAlign: "left" }}
    >
      <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#ffffff", margin: "0 0 6px 0", letterSpacing: "-0.02em" }}>
        Welcome back, {user?.firstName || "Developer"} 👋
      </h1>
      <p style={{ fontSize: "14px", color: "#666666", margin: 0, fontWeight: 400 }}>
        Here's an analytical overview of your code intelligence and security pipelines.
      </p>
    </motion.div>
  );
}
