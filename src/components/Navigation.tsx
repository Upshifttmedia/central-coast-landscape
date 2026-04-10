"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className="fixed w-full top-0 z-50 transition-all duration-300"
        animate={{
          backgroundColor: scrolled ? "rgba(44, 62, 80, 0.97)" : "rgba(44, 62, 80, 0)",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.15)" : "none",
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1 group">
              <div className="leading-tight">
                <div
                  className="text-white font-bold tracking-wide"
                  style={{ fontFamily: "Outfit, sans-serif", fontSize: "18px" }}
                >
                  CENTRAL COAST
                </div>
                <div
                  className="text-white/80 tracking-widest"
                  style={{ fontFamily: "Outfit, sans-serif", fontSize: "13px", fontWeight: 400 }}
                >
                  LANDSCAPE
                </div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-white/90 hover:text-white text-sm tracking-wide transition-colors duration-200 group"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 h-0.5 bg-[#D4A843] transition-all duration-300 group-hover:w-full"
                    style={{ width: pathname === link.href ? "100%" : "0%" }}
                  />
                </Link>
              ))}
              <Link
                href="/contact"
                className="ml-4 px-5 py-2.5 border border-[#D4A843] text-[#D4A843] text-sm tracking-wide transition-all duration-300 hover:bg-[#D4A843] hover:text-[#1a2d3e] rounded-sm"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Free Estimate
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2 z-60 relative"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                className="block h-0.5 bg-white"
                animate={menuOpen ? { rotate: 45, y: 8, width: 24 } : { rotate: 0, y: 0, width: 24 }}
                style={{ width: 24 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-0.5 bg-white"
                animate={menuOpen ? { opacity: 0, width: 0 } : { opacity: 1, width: 20 }}
                style={{ width: 20 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-0.5 bg-white"
                animate={menuOpen ? { rotate: -45, y: -8, width: 24 } : { rotate: 0, y: 0, width: 24 }}
                style={{ width: 24 }}
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-[#2C3E50] z-40 flex flex-col items-center justify-center"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.1, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="text-white text-4xl font-bold hover:text-[#D4A843] transition-colors duration-200"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 + 0.1, duration: 0.4 }}
              >
                <Link
                  href="/contact"
                  className="mt-4 px-8 py-3 border-2 border-[#D4A843] text-[#D4A843] text-xl tracking-wide hover:bg-[#D4A843] hover:text-[#1a2d3e] transition-all duration-300 rounded-sm"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                  onClick={() => setMenuOpen(false)}
                >
                  Free Estimate
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
