// frontend/src/components/ui/DotBackground.tsx

"use client";

import { useEffect, useState } from "react";

export default function DotBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* 1. Base Solid Visible Grid Layer — Yeh dots ko humesha saaf aur white dikhayega */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          pointerEvents: "none",
          // Opacity thodi standard rakhi hai taaki screen clear dikhe
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.22) 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* 2. Interactive Mouse Glow Layer — Masking logic to trace cursor coordinates
         Jaise hi mouse ghumega, cursor ke 250px ke radius wale dots extra bright (pure white) chamkenge
      */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.7) 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
          // Webkit mask engine dynamically creates a tracking radial center around the pointer
          WebkitMaskImage: `radial-gradient(250px circle at ${mousePos.x}px ${mousePos.y}px, black 20%, transparent 100%)`,
          maskImage: `radial-gradient(250px circle at ${mousePos.x}px ${mousePos.y}px, black 20%, transparent 100%)`,
          transition:
            "webkit-mask-image 0.1s ease-out, mask-image 0.1s ease-out",
        }}
      />

      {/* 3. Aceternity Smooth Fallback Mask Layer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at center, transparent 10%, rgba(10,10,10,0.95) 100%)",
        }}
      />
    </>
  );
}
