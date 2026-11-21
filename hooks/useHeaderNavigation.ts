"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAuthSession, AuthSession } from "./useAuthSession";

export interface NavLinkItem {
  name: string;
  href: string;
  isActive: boolean;
}

export interface HeaderNavigation {
  scrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  closeMobileMenu: () => void;
  navLinks: NavLinkItem[];
  isAuthOrDashboard: boolean;
  auth: AuthSession;
}

const STATIC_NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Properties", href: "/properties" },
  { name: "Construction", href: "/construction" },
  { name: "Agriculture", href: "/agriculture" },
  { name: "Technology", href: "/technology" },
  { name: "Intelligence", href: "/intelligence" },
  { name: "Contact", href: "/contact" },
];

/**
 * Custom hook to isolate header navigation state, scroll listeners, and path checks.
 * Completely decouples routing & session state from Header presentation JSX.
 */
export function useHeaderNavigation(): HeaderNavigation {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const auth = useAuthSession();

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ensure every route change restores scroll position to the very top immediately
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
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

  const isAuthOrDashboard =
    pathname.startsWith("/auth") || pathname.startsWith("/dashboard");

  const navLinks: NavLinkItem[] = STATIC_NAV_LINKS.map((link) => ({
    ...link,
    isActive: link.href === "/" ? pathname === "/" : pathname.startsWith(link.href),
  }));

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return {
    scrolled,
    mobileMenuOpen,
    setMobileMenuOpen,
    closeMobileMenu,
    navLinks,
    isAuthOrDashboard,
    auth,
  };
}
