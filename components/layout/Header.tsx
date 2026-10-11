"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { User } from "lucide-react";
import { useAppSelector } from "@/lib/store";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scrolling when mobile navigation drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  if (pathname.startsWith("/auth") || pathname.startsWith("/dashboard")) {
    return null;
  }

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Properties", href: "/properties" },
    { name: "Construction", href: "/construction" },
    { name: "Agriculture", href: "/agriculture" },
    { name: "Technology", href: "/technology" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 bg-[#0A6033]/95 backdrop-blur-md border-b border-white/10 ${
          scrolled ? "shadow-lg shadow-black/20" : ""
        }`}
      >
        <nav className="max-w-[1240px] mx-auto px-6 h-full flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 z-50">
            <div className="relative w-9 h-9 rounded overflow-hidden flex-shrink-0">
              <Image src="/logo.jpg" alt="Nimi Kings Logo" fill className="object-contain" priority />
            </div>
            <span className="font-bold text-base tracking-wider uppercase text-white font-sans">
              NIMI <span className="text-gold">KINGS</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`px-3 py-2 text-sm font-medium transition-colors relative group block ${
                      isActive ? "text-gold font-semibold" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-0.5 h-[2px] bg-gold rounded-full transition-all duration-300 ease-out ${
                        isActive
                          ? "left-3 right-3 opacity-100"
                          : "left-1/2 right-1/2 opacity-0 group-hover:left-3 group-hover:right-3 group-hover:opacity-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Header Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 flex-shrink-0 z-50">
            {isAuthenticated && user ? (
              <Link
                href={`/dashboard/${user.roles[0]?.toLowerCase() || "customer"}`}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all shadow-sm"
              >
                <User className="w-3.5 h-3.5 text-gold" />
                <span>Portal ({user.firstName})</span>
              </Link>
            ) : (
              <Link
                href="/auth/login"
                className="hidden md:inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-white/80 hover:text-white transition-colors"
              >
                Login
              </Link>
            )}

            <Link
              href="/auth/signup"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold bg-gold hover:bg-gold-light text-[#0A6033] transition-all shadow-md active:scale-95"
            >
              Sign Up
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded border border-white/20 text-white hover:text-gold transition-colors z-50 relative"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="w-5 h-5 text-gold" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              key="mobile-drawer"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="md:hidden fixed top-0 right-0 bottom-0 z-40 w-[min(320px,85vw)] bg-[#0A6033] border-l border-white/10 pt-24 px-6 pb-8 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div className="space-y-1.5">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.04, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                          isActive
                            ? "text-gold bg-white/10 font-semibold border-l-2 border-gold pl-3.5"
                            : "text-white/80 hover:text-gold hover:bg-white/5"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.25 }}
                className="pt-6 border-t border-white/10 space-y-3"
              >
                {isAuthenticated && user ? (
                  <Link
                    href={`/dashboard/${user.roles[0]?.toLowerCase() || "customer"}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full py-3 text-center rounded-xl text-sm font-bold bg-white/15 text-white border border-white/20 transition-all"
                  >
                    Dashboard ({user.firstName})
                  </Link>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full py-3 text-center rounded-xl text-sm font-semibold text-white bg-white/10 border border-white/15 hover:bg-white/20 transition-all"
                  >
                    Login
                  </Link>
                )}

                <Link
                  href="/auth/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full py-3.5 text-center rounded-xl text-sm font-bold bg-gold hover:bg-gold-light text-[#0A6033] shadow-lg active:scale-95 transition-all"
                >
                  Sign Up
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
