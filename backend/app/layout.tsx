// frontend/src/app/layout.tsx

import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import SmoothScroll from "@/components/shared/SmoothScroll";
import Navbar from "@/components/landing/Navbar";
import DotBackground from "@/components/shared/DotBackground";

export const metadata: Metadata = {
  title: "CodeSense AI — Intelligent Code Review Platform",
  description: "AI-powered code review with RAG pipeline.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        {/* Removed text-white and absolute background hex so the theme tailwind handles light/dark transitions */}
        <body
          className="bg-white dark:bg-[#0a0a0a] text-black dark:text-white antialiased"
          style={{ margin: 0, padding: 0 }}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={true} // 🚀 System preference read parameters active
            // 🎯 Fixed: deleted forcedTheme="dark" to allow complete light layout execution
          >
            <TooltipProvider>
              {/* 2. Global Dotted Background yahan render hoga (z-index: 0 automatically freeze rahega) */}
              <DotBackground />

              {/* Tumhara safe pinned Navbar */}
              <Navbar />

              <SmoothScroll>
                {/* z-index: 10 diya hua hai jo dots ke upar content ko float rakhega */}
                <main
                  style={{
                    paddingTop: "64px",
                    position: "relative",
                    zIndex: 10,
                  }}
                >
                  {children}
                </main>
              </SmoothScroll>
            </TooltipProvider>

            <Toaster
              position="bottom-right"
              theme="dark"
              richColors
              closeButton
            />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
