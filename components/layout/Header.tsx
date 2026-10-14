"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useHeaderNavigation } from "@/hooks/useHeaderNavigation";

export function Header() {
  const {
    scrolled,
    mobileMenuOpen,
    setMobileMenuOpen,
    closeMobileMenu,
    navLinks,
    isAuthOrDashboard,
    auth,
  } = useHeaderNavigation();

  // Hide on auth & dashboard routes
  if (isAuthOrDashboard) {
    return null;
  }

  const { isAuthenticated, user, portalHref } = auth;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 bg-[#0A6033]/95 backdrop-blur-md border-b border-white/10 ${
          scrolled ? "shadow-lg shadow-black/20" : ""
        }`}
      >
        <nav className="max-w-[1240px] mx-auto px-6 h-full flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group flex-shrink-0 z-50"
            onClick={closeMobileMenu}
          >
            <div className="relative w-9 h-9 rounded-md overflow-hidden bg-white/10 p-0.5">
              <Image
                src="/logo.jpg"
                alt="Nimi Kings Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-bold text-base tracking-wider uppercase text-white font-sans">
              NIMI <span className="text-gold">KINGS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors relative group block ${
                    link.isActive ? "text-gold font-semibold" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-0.5 h-[2px] bg-gold rounded-full transition-all duration-300 ease-out ${
                      link.isActive
                        ? "left-3 right-3 opacity-100"
                        : "left-1/2 right-1/2 opacity-0 group-hover:left-3 group-hover:right-3 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Header Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 flex-shrink-0 z-50">
            {isAuthenticated && user ? (
              <Link
                href={portalHref}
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

            {!isAuthenticated && (
              <Link
                href="/auth/signup"
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold bg-gold hover:bg-gold-light text-[#0A6033] transition-all shadow-md active:scale-95"
              >
                Sign Up
              </Link>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={closeMobileMenu}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-[#0A6033] text-white z-50 flex flex-col justify-between p-6 shadow-2xl lg:hidden overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-md overflow-hidden bg-white/10 p-0.5">
                      <Image
                        src="/logo.jpg"
                        alt="Nimi Kings Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="font-bold text-sm tracking-wider uppercase text-white">
                      NIMI <span className="text-gold">KINGS</span>
                    </span>
                  </div>
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <ul className="py-6 space-y-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMobileMenu}
                        className={`block px-4 py-3 rounded-lg text-base font-medium transition-all ${
                          link.isActive
                            ? "text-gold bg-white/10 font-semibold border-l-2 border-gold pl-3.5"
                            : "text-white/80 hover:text-gold hover:bg-white/5"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mobile Drawer Bottom Actions */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                {isAuthenticated && user ? (
                  <Link
                    href={portalHref}
                    onClick={closeMobileMenu}
                    className="block w-full py-3 text-center rounded-xl text-sm font-bold bg-white/15 text-white border border-white/20 transition-all"
                  >
                    Dashboard ({user.firstName})
                  </Link>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={closeMobileMenu}
                    className="block w-full py-3 text-center rounded-xl text-sm font-semibold text-white bg-white/10 border border-white/15 hover:bg-white/20 transition-all"
                  >
                    Login
                  </Link>
                )}

                {!isAuthenticated && (
                  <Link
                    href="/auth/signup"
                    onClick={closeMobileMenu}
                    className="block w-full py-3.5 text-center rounded-xl text-sm font-bold bg-gold hover:bg-gold-light text-[#0A6033] shadow-lg active:scale-95 transition-all"
                  >
                    Sign Up
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
