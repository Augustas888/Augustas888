"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Building2 } from "lucide-react";
import { cn } from "@/app/lib/utils";

const navLinks = [
  { href: "#objektai", label: "Objektai" },
  { href: "#apie-mus", label: "Apie mus" },
  { href: "#kontaktai", label: "Kontaktai" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center shadow-md group-hover:bg-amber-400 transition-colors duration-300">
                <Building2 className="w-5 h-5 text-stone-900" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={cn(
                    "font-bold text-lg tracking-tight transition-colors duration-300",
                    scrolled ? "text-stone-900" : "text-white"
                  )}
                >
                  AUGUS
                </span>
                <span
                  className={cn(
                    "font-light text-xs tracking-[0.2em] uppercase transition-colors duration-300 -mt-0.5",
                    scrolled ? "text-amber-600" : "text-amber-400"
                  )}
                >
                  PRO
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10",
                    scrolled
                      ? "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => handleNavClick("#kontaktai")}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-900 text-sm font-semibold transition-all duration-300 shadow-md shadow-amber-500/25 hover:shadow-amber-400/40 hover:-translate-y-0.5 active:translate-y-0"
              >
                Susisiekti
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "md:hidden p-2 rounded-lg transition-colors duration-300",
                scrolled
                  ? "text-stone-700 hover:bg-stone-100"
                  : "text-white hover:bg-white/10"
              )}
              aria-label="Atidaryti meniu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-stone-100 shadow-xl md:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-stone-700 font-medium hover:bg-stone-50 hover:text-stone-900 transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-3 pt-3 border-t border-stone-100">
                <button
                  onClick={() => handleNavClick("#kontaktai")}
                  className="w-full px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold transition-colors duration-300 shadow-md"
                >
                  Susisiekti
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
