import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { IntelligenceDashboard } from "@/components/sections/IntelligenceDashboard";
import { CtaBand } from "@/components/sections/CtaBand";

export default function IntelligencePage() {
  return (
    <div className="bg-white text-[#1C1916]">
      <PageHero
        label="AI & Intelligence"
        title="Data-driven property decisions, finally."
        description="Our intelligence engine continuously ingests market data, land records, transaction history, and construction benchmarks — turning raw information into defensible, precise decisions on every property in our network."
        bgImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90"
        actions={
          <Link
            href="/contact"
            className="px-7 py-3.5 rounded-xl font-bold text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-lg hover:-translate-y-[1px]"
          >
            Request an Intelligence Report
          </Link>
        }
      >
        {/* Stats Grid inside Hero */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20">
            <div className="text-xs text-white/70 font-semibold mb-1">Properties in Network</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#C9A84C] font-serif-display">1,200+</div>
            <div className="text-[11px] text-white/60">Scored & tracked</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20">
            <div className="text-xs text-white/70 font-semibold mb-1">Score Accuracy Rate</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300 font-serif-display">94%</div>
            <div className="text-[11px] text-white/60">3-year validation</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20">
            <div className="text-xs text-white/70 font-semibold mb-1">Documents Verified</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-serif-display">3,800+</div>
            <div className="text-[11px] text-white/60">Across all states</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20">
            <div className="text-xs text-white/70 font-semibold mb-1">Fraud Cases Flagged</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-300 font-serif-display">47+</div>
            <div className="text-[11px] text-white/60">Pre-transaction</div>
          </div>
        </div>
      </PageHero>

      {/* INTERACTIVE DASHBOARD SECTION */}
      <IntelligenceDashboard />

      <CtaBand />
    </div>
  );
}
