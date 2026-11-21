"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ShieldAlert,
  Building2,
  Users,
  CalendarCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  MapPin,
  ExternalLink,
  ClipboardList,
  Search,
  Filter,
  Award,
} from "lucide-react";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import { CustomSelect } from "@/components/ui/CustomSelect";

export default function AdminDashboardPage() {
  const {
    user,
    activeTab,
    setActiveTab,
    queue,
    agents,
    stats,
    approveVerification,
    flagVerification,
    rejectVerification,
    toggleAgentStatus,
  } = useAdminDashboard();

  const [filterRisk, setFilterRisk] = useState<string>("ALL");

  const filteredQueue = queue.filter((item) => {
    if (filterRisk === "ALL") return true;
    return item.riskScore === filterRisk;
  });

  return (
    <div className="space-y-8">
      {/* ======================================================== */}
      {/* 1. HERO EXECUTIVE BANNER                                 */}
      {/* ======================================================== */}
      <div className="bg-gradient-to-r from-[#071F11] via-[#0A6033] to-[#0A6033] rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-[#C9A84C]/30">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Executive Legal & Compliance Directorate</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-white mb-2 leading-tight">
            Administrative Command Console
          </h1>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans mb-6">
            Institutional oversight of land title verification queues, broker licensing compliance, survey plan validations, and transactional safety across Nigeria&apos;s growth corridors.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab("queue")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition-all shadow-md active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Review Verification Queue</span>
            </button>
            <button
              onClick={() => setActiveTab("agents")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all active:scale-95"
            >
              <Users className="w-4 h-4 text-[#C9A84C]" />
              <span>Manage Broker Network</span>
            </button>
          </div>
        </div>

        {/* Decorative watermark */}
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none hidden sm:block">
          <ShieldAlert className="w-72 h-72 text-white" />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. STATS KPI GRID                                        */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          let Icon = ShieldCheck;
          if (stat.iconName === "Building2") Icon = Building2;
          if (stat.iconName === "Users") Icon = Users;
          if (stat.iconName === "CalendarCheck") Icon = CalendarCheck;

          return (
            <div
              key={stat.label}
              className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm hover:border-[#0A6033]/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#5A5651]">
                  {stat.label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="font-serif-display text-2xl text-[#1C1916] mb-1">
                {stat.value}
              </div>
              <div className="text-[11px] text-[#9B9490] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-[#0A6033]" />
                <span className="truncate">{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* 3. TABS                                                  */}
      {/* ======================================================== */}
      <div className="border-b border-[#E8E4DC] flex items-center gap-2 overflow-x-auto pb-px">
        {[
          { key: "overview", label: "Executive Overview" },
          { key: "queue", label: `Title Verification Queue (${queue.length})` },
          { key: "agents", label: `Broker Network (${agents.length})` },
          { key: "audit", label: "Compliance & Audit Log" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.key
                ? "border-[#0A6033] text-[#0A6033]"
                : "border-transparent text-[#5A5651] hover:text-[#1C1916]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ======================================================== */}
      {/* TAB 1: TITLE VERIFICATION QUEUE                          */}
      {/* ======================================================== */}
      {(activeTab === "overview" || activeTab === "queue") && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Cadastral Title Verification Queue
              </h2>
              <p className="text-xs text-[#5A5651]">
                Review title deeds, cross-reference coordinates with State Geographic Repositories, and grant publication clearance.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#5A5651] shrink-0">Risk Filter:</span>
              <CustomSelect
                compact
                value={filterRisk}
                onChange={setFilterRisk}
                options={[
                  { value: "ALL", label: "All Risk Levels" },
                  { value: "LOW", label: "Low Risk" },
                  { value: "HIGH", label: "High Risk" },
                ]}
                className="w-40"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredQueue.map((item) => (
              <div
                key={item.id}
                className={`bg-white border rounded-xl p-5 shadow-sm transition-all ${
                  item.status === "FLAGGED"
                    ? "border-red-300 bg-red-50/20"
                    : item.status === "VERIFIED"
                    ? "border-emerald-300 bg-emerald-50/10"
                    : "border-[#E8E4DC]"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#071F11] text-[#C9A84C]">
                        {item.cadastralZone}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FAF9F5] border border-[#E8E4DC] text-[#5A5651]">
                        {item.documentType}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          item.riskScore === "LOW"
                            ? "bg-emerald-100 text-[#0A6033]"
                            : item.riskScore === "HIGH"
                            ? "bg-red-100 text-red-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {item.riskScore} RISK
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          item.status === "VERIFIED"
                            ? "bg-emerald-100 text-[#0A6033]"
                            : item.status === "FLAGGED"
                            ? "bg-red-100 text-red-800"
                            : item.status === "REJECTED"
                            ? "bg-gray-200 text-gray-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-lg text-[#1C1916]">
                      {item.propertyTitle}
                    </h3>

                    <div className="text-xs text-[#5A5651] flex items-center gap-4">
                      <span>Survey Plan: <strong className="font-mono text-[#1C1916]">{item.surveyPlanNumber}</strong></span>
                      <span>•</span>
                      <span>Submitted: {item.submissionDate}</span>
                    </div>
                  </div>

                  {/* Action Buttons for Administrator */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.status !== "VERIFIED" && (
                      <button
                        onClick={() => approveVerification(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-sm transition-all active:scale-95"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Certify & Publish</span>
                      </button>
                    )}

                    {item.status !== "FLAGGED" && item.status !== "REJECTED" && (
                      <button
                        onClick={() => flagVerification(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-all active:scale-95"
                      >
                        <AlertTriangle className="w-4 h-4" />
                        <span>Flag for Legal Review</span>
                      </button>
                    )}

                    {item.status !== "REJECTED" && (
                      <button
                        onClick={() => rejectVerification(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-red-50 text-red-600 border border-red-200 transition-all active:scale-95"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject Title</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] text-xs text-[#5A5651] space-y-1">
                  <div className="font-semibold text-[#1C1916] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#0A6033]" />
                    <span>Cadastral Registry Notes & Audit Findings:</span>
                  </div>
                  <p className="leading-relaxed">{item.verificationNotes}</p>
                  {item.verifiedBy && (
                    <div className="pt-1 text-[11px] font-semibold text-[#0A6033]">
                      Clearance signed by: {item.verifiedBy}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* TAB 2: AGENT NETWORK MANAGEMENT                          */}
      {/* ======================================================== */}
      {(activeTab === "overview" || activeTab === "agents") && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Licensed Real Estate Broker Directory
              </h2>
              <p className="text-xs text-[#5A5651]">
                Active corporate brokerages, REDAN licenses, and operating corridor authorizations.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Broker / Agency</th>
                    <th className="py-3 px-4">Corridor & State</th>
                    <th className="py-3 px-4">Specialization</th>
                    <th className="py-3 px-4">License / REDAN No.</th>
                    <th className="py-3 px-4">Active Inventory</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Administrative Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4DC]">
                  {agents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-[#FAF9F5]/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#1C1916]">{agent.name}</div>
                        <div className="text-[10px] text-[#9B9490]">{agent.agencyName}</div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#1C1916]">
                        {agent.operatingState}
                      </td>
                      <td className="py-3.5 px-4 text-[#5A5651] max-w-xs truncate">
                        {agent.specialization}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#5A5651]">
                        {agent.licenseNumber || "Pending REDAN Submission"}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#0A6033]">
                        {agent.activeListingsCount} parcels
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            agent.status === "ACTIVE"
                              ? "bg-emerald-100 text-[#0A6033]"
                              : agent.status === "PENDING_REVIEW"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {agent.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => toggleAgentStatus(agent.id)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                            agent.status === "ACTIVE"
                              ? "border-red-200 text-red-600 hover:bg-red-50"
                              : "border-emerald-200 text-[#0A6033] hover:bg-emerald-50"
                          }`}
                        >
                          {agent.status === "ACTIVE" ? "Suspend Broker" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* TAB 3: COMPLIANCE & AUDIT TRAIL                          */}
      {/* ======================================================== */}
      {(activeTab === "overview" || activeTab === "audit") && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Institutional Compliance & Audit Trail
              </h2>
              <p className="text-xs text-[#5A5651]">
                Immutable activity log recording title clearances, inspection bookings, and broker verifications.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm space-y-3">
            {[
              {
                id: "aud-01",
                time: "14 Oct 2026, 18:42",
                event: "Certificate of Occupancy Certified",
                detail: "Plot 44 Karu Urban Residential Corridor certified with FCDA Cadastral records by Legal Directorate.",
                type: "success",
              },
              {
                id: "aud-02",
                time: "14 Oct 2026, 15:20",
                event: "Title Discrepancy Flagged",
                detail: "Lokoja Bypass Parcel 12 flagged due to railway right-of-way buffer overlay conflict.",
                type: "warning",
              },
              {
                id: "aud-03",
                time: "13 Oct 2026, 11:05",
                event: "Broker Onboarding Authorized",
                detail: "Apex Corridors Realty REDAN license #894 confirmed active and authorized for Karu & Kubwa corridors.",
                type: "info",
              },
              {
                id: "aud-04",
                time: "12 Oct 2026, 09:30",
                event: "Physical Inspection Completed",
                detail: "Kubwa Mixed-Use Plot 18B boundary beacons verified with buyer surveyor present.",
                type: "success",
              },
            ].map((audit) => (
              <div
                key={audit.id}
                className="flex items-start justify-between gap-4 py-3 border-b border-[#E8E4DC] last:border-0 text-xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1C1916]">{audit.event}</span>
                    <span className="text-[10px] text-[#9B9490] font-mono">
                      {audit.time}
                    </span>
                  </div>
                  <p className="text-[#5A5651]">{audit.detail}</p>
                </div>

                <div className="shrink-0">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      audit.type === "success"
                        ? "bg-emerald-100 text-[#0A6033]"
                        : audit.type === "warning"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {audit.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
