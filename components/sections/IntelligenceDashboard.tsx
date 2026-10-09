"use client";

import { Check, ShieldCheck, AlertTriangle } from "lucide-react";

export function IntelligenceDashboard() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C9A84C]">
            The Platform
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1C1916] font-serif-display mt-2">
            What our intelligence engine shows you.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5A5651]">
            Every property we handle is run through the full intelligence stack. The output is a clear, data-backed report — not a gut feeling, not a sales pitch.
          </p>
        </div>

        {/* Dashboard Mockup Panel */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl border border-[#E8E4DC] overflow-hidden shadow-xl">
          {/* Topbar */}
          <div className="px-6 py-4 bg-[#0A6033] flex items-center justify-between text-white">
            <span className="text-xs sm:text-sm font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C9A84C]" />
              NIMI Intelligence Engine — Property Report Sample
            </span>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-700/40 text-emerald-100 text-xs font-semibold border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Data
            </div>
          </div>

          {/* Body Panels Grid */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#F8F7F4]">
            {/* Panel 1: Investment Score */}
            <div className="p-6 rounded-xl bg-white border border-[#E8E4DC] flex flex-col justify-between shadow-sm">
              <div className="text-xs font-bold text-[#5A5651] uppercase tracking-wider mb-4">
                Investment Score
              </div>
              <div className="text-center my-4">
                <div className="text-5xl sm:text-6xl font-extrabold text-[#0A6033] font-serif-display">
                  84
                </div>
                <div className="text-sm font-bold text-emerald-700 mt-2">
                  Strong Buy Signal
                </div>
                <div className="text-xs text-[#5A5651] mt-1 leading-relaxed">
                  Top 15% of scored properties in this corridor.
                </div>
              </div>
            </div>

            {/* Panel 2: Document Verification */}
            <div className="p-6 rounded-xl bg-white border border-[#E8E4DC] shadow-sm">
              <div className="text-xs font-bold text-[#5A5651] uppercase tracking-wider mb-4">
                Document Verification
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E4DC]">
                  <span className="text-[#1C1916] font-medium">Certificate of Occupancy</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Verified</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E4DC]">
                  <span className="text-[#1C1916] font-medium">Survey Plan Match</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Verified</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E4DC]">
                  <span className="text-[#1C1916] font-medium">Ownership Chain</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Clear</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E8E4DC]">
                  <span className="text-[#1C1916] font-medium">Gazette Cross-Check</span>
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">In Progress</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1C1916] font-medium">Litigation Search</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Clear</span>
                </div>
              </div>
            </div>

            {/* Panel 3: Risk Assessment */}
            <div className="p-6 rounded-xl bg-white border border-[#E8E4DC] shadow-sm">
              <div className="text-xs font-bold text-[#5A5651] uppercase tracking-wider mb-4">
                Risk Assessment
              </div>
              <div className="text-xs text-[#1C1916] font-bold mb-2">
                Overall Risk Score — 14 / 100
              </div>
              <div className="w-full h-2 rounded-full bg-[#E8E4DC] overflow-hidden mb-4">
                <div className="h-full bg-emerald-600 rounded-full w-[14%]" />
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#1C1916]">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>No encumbrance detected</span>
                </div>
                <div className="flex items-center gap-2 text-[#1C1916]">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>No active litigation</span>
                </div>
                <div className="flex items-center gap-2 text-[#1C1916]">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Not in flood zone</span>
                </div>
                <div className="flex items-center gap-2 text-[#1C1916]">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Single ownership confirmed</span>
                </div>
              </div>
            </div>

            {/* Wide Panel: Area Value Trend SVG Chart */}
            <div className="md:col-span-3 p-6 rounded-xl bg-white border border-[#E8E4DC] shadow-sm">
              <div className="text-xs font-bold text-[#5A5651] uppercase tracking-wider mb-4">
                Area Value Trend — Karu Corridor, Nasarawa
              </div>
              <div className="w-full h-28 relative flex items-center justify-center">
                <svg viewBox="0 0 580 80" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0A6033" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#0A6033" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 68 C40 64, 80 60, 120 56 C160 52, 190 57, 230 50 C270 43, 310 36, 350 29 C390 22, 430 16, 470 11 C510 7, 545 5, 580 4"
                    stroke="#0A6033"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  <path
                    d="M0 68 C40 64, 80 60, 120 56 C160 52, 190 57, 230 50 C270 43, 310 36, 350 29 C390 22, 430 16, 470 11 C510 7, 545 5, 580 4 L580 80 L0 80 Z"
                    fill="url(#trendFill)"
                  />
                  <circle cx="230" cy="50" r="4" fill="#0A6033" />
                  <circle cx="580" cy="4" r="4" fill="#0A6033" />
                </svg>
              </div>
              <div className="flex justify-between text-[10px] text-[#9B9490] pt-2 border-t border-[#E8E4DC] font-mono">
                <span>2021</span>
                <span>2022</span>
                <span>2023</span>
                <span>2024</span>
                <span>2025</span>
                <span>2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
