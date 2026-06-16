// frontend/src/components/landing/Navbar.tsx

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth, UserButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Menu, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Navbar() {
  const { isSignedIn } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
  }, [isDesktop]);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Languages", href: "#languages" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#111111]/90 backdrop-blur-md border-b border-white/10 shadow-lg h-16"
          : "bg-transparent h-20"
      }`}
    >
      <div
        className="w-full h-full flex items-center justify-between"
        style={{
          paddingLeft: isDesktop ? "5rem" : "1.25rem",
          paddingRight: isDesktop ? "5rem" : "1.25rem",
        }}
      >
        {/* ── LOGO ── */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-lg bg-[#22c55e] flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.2)]"
            >
              <Code2 size={18} className="text-black" />
            </motion.div>
            <span className="font-bold text-white text-base tracking-tight whitespace-nowrap">
              CodeSense AI
            </span>
          </Link>
          <Badge
            variant="outline"
            className="text-[10px] border-[#22c55e]/30 text-[#22c55e] bg-[#22c55e]/10 hidden lg:inline-flex px-2 py-0.5 rounded-full"
          >
            Beta
          </Badge>
        </div>

        {/* ── DESKTOP NAV LINKS ── */}
        <div className="hidden md:flex items-center justify-center gap-8 flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ── DESKTOP AUTH ── */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {isSignedIn ? (
            <>
              <Link
                href="/dashboard"
                className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
              >
                Dashboard
              </Link>
              <UserButton />
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="text-gray-400 hover:text-white text-sm font-medium transition-colors h-10 flex items-center"
              >
                Login
              </Link>
              <Link
                href="/sign-up"
                className="bg-white text-black hover:bg-gray-200 text-sm font-semibold rounded-xl shadow-md flex items-center justify-center transition-all duration-200"
                style={{ height: "40px", width: "105px" }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* ── MOBILE HAMBURGER ── */}
        <div className="flex md:hidden shrink-0">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-400 hover:text-white p-2 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full bg-[#111111] border-b border-white/10 absolute top-full left-0 right-0 shadow-2xl z-50"
          >
            {/* Nav Links */}
            <div className="flex flex-col px-6 pt-4 pb-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-base py-3.5 block border-b border-white/5 last:border-0 font-medium transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="px-6 pb-6 pt-3">
              {isSignedIn ? (
                <div className="flex items-center justify-between py-2">
                  <Link
                    href="/dashboard"
                    className="text-white text-sm font-medium"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard →
                  </Link>
                  <UserButton />
                </div>
              ) : (
                <div className="flex flex-col gap-3 w-full">
                  <Link
                    href="/sign-in"
                    className="text-white text-sm font-semibold rounded-xl text-center w-full flex items-center justify-center border border-white/10 bg-[#1a1a1a] hover:bg-[#222222] transition-all active:scale-[0.99]"
                    style={{ height: "46px" }}
                    onClick={() => setMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/sign-up"
                    className="bg-white text-black text-sm font-semibold rounded-xl text-center w-full flex items-center justify-center transition-all active:scale-[0.99] hover:bg-gray-200"
                    style={{ height: "46px" }}
                    onClick={() => setMenuOpen(false)}
                  >
                    Sign Up Free
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
