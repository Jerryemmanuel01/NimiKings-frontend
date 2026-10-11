import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Authentication | NIMI KINGS",
  description: "Secure customer and agent portal authentication for NIMI KINGS platform.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1C1916] flex flex-col lg:flex-row">
      {/* 1. BRAND SHOWCASE LEFT PANEL (Visible on lg and above) */}
      <aside className="hidden lg:flex lg:w-5/12 bg-[#0A6033] text-white p-12 flex-col justify-between relative overflow-hidden shrink-0">
        {/* Subtle Architectural Background Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A6033] via-transparent to-transparent pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
              <Image src="/logo.jpg" alt="Nimi Kings Logo" fill className="object-contain" priority />
            </div>
            <span className="font-bold text-lg tracking-wider uppercase text-white font-sans">
              NIMI <span className="text-[#C9A84C]">KINGS</span>
            </span>
          </Link>
        </div>

        {/* Center Scripture Vision */}
        <div className="relative z-10 my-auto py-12 max-w-md">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C9A84C] block mb-3 font-sans">
            The Foundation
          </span>
          <blockquote className="border-l-2 border-[#C9A84C] pl-5 my-4">
            <p className="font-serif-display text-xl sm:text-2xl italic leading-relaxed text-white font-normal">
              &quot;Write the vision and make it plain on tablets… For the vision is yet for an appointed time… it will surely come.&quot;
            </p>
            <footer className="text-xs font-semibold text-[#C9A84C] mt-2 tracking-wide font-sans">
              Habakkuk 2:2-3
            </footer>
          </blockquote>

          <p className="text-xs sm:text-sm text-white/75 leading-relaxed mt-6 font-sans">
            Real estate, construction, and agriculture, integrated with automated document intelligence across Nigeria.
          </p>

          {/* Institutional Trust Badges */}
          <div className="mt-8 space-y-2.5 pt-6 border-t border-white/10 text-xs">
            <div className="flex items-center gap-2 text-white/90">
              <ShieldCheck className="w-4 h-4 text-[#C9A84C] shrink-0" />
              <span>Registered with CAC & SCUML Compliant</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0" />
              <span>Multi-Source Land Registry & Title Verification</span>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="relative z-10 text-[11px] text-white/50 pt-4 border-t border-white/10 font-sans">
          © {new Date().getFullYear()} NIMI KINGS LTD. All rights reserved.
        </div>
      </aside>

      {/* 2. AUTH FORMS RIGHT PANEL */}
      <main className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-y-auto">
        {/* Top Header Row with Back Link */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A5651] hover:text-[#0A6033] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </Link>

          {/* Mobile-only logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2">
            <div className="relative w-7 h-7 rounded overflow-hidden shrink-0">
              <Image src="/logo.jpg" alt="Nimi Kings Logo" fill className="object-contain" />
            </div>
            <span className="font-bold text-sm tracking-wider uppercase text-[#1C1916] font-sans">
              NIMI <span className="text-[#C9A84C]">KINGS</span>
            </span>
          </Link>
        </div>

        {/* Centered Children Forms Container */}
        <div className="w-full max-w-md mx-auto my-auto py-4">
          {children}
        </div>

        {/* Legal & Terms Footer */}
        <div className="text-center pt-8 text-xs text-[#9B9490]">
          Protected by enterprise security. By continuing, you agree to NIMI KINGS{" "}
          <Link href="/terms" className="underline hover:text-[#1C1916]">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-[#1C1916]">
            Privacy Policy
          </Link>.
        </div>
      </main>
    </div>
  );
}
