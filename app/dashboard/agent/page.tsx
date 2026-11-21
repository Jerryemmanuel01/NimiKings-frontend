"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  CalendarCheck,
  DollarSign,
  ShieldCheck,
  PlusCircle,
  MapPin,
  Clock,
  Phone,
  User,
  ArrowRight,
  ExternalLink,
  Award,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import { useAgentDashboard } from "@/hooks/useAgentDashboard";
import { CustomSelect } from "@/components/ui/CustomSelect";

export default function AgentDashboardPage() {
  const {
    user,
    activeTab,
    setActiveTab,
    listings,
    inspections,
    commissions,
    stats,
    isAddModalOpen,
    setIsAddModalOpen,
    handleAddListing,
    updateInspectionStatus,
  } = useAgentDashboard();

  // Form state for new listing modal
  const [newTitle, setNewTitle] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newCorridor, setNewCorridor] = useState("Karu/Keffi Corridor");
  const [newPrice, setNewPrice] = useState("45000000");
  const [newSqm, setNewSqm] = useState("1000");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAddListing({
      title: newTitle || "New Verified Parcel",
      location: newLocation || "Abuja FCT",
      corridor: newCorridor,
      priceNgn: Number(newPrice) || 30000000,
      sqm: Number(newSqm) || 600,
    });
    setNewTitle("");
    setNewLocation("");
  };

  return (
    <div className="space-y-8">
      {/* ======================================================== */}
      {/* 1. HERO GREETING BANNER                                  */}
      {/* ======================================================== */}
      <div className="bg-gradient-to-r from-[#071F11] via-[#0A6033] to-[#0A6033] rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-[#C9A84C]/30">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Licensed Corridor Broker • {user?.agencyName || "Apex Corridors Realty"}</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-white mb-2 leading-tight">
            Broker Workspace: {user?.firstName} {user?.lastName}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans mb-6">
            Manage your pre-vetted land inventory, review client inspection bookings, verify boundary milestones, and track escrow commission payouts across active corridor sales.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition-all shadow-md active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List New Land Parcel</span>
            </button>
            <button
              onClick={() => setActiveTab("inspections")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all active:scale-95"
            >
              <CalendarCheck className="w-4 h-4 text-[#C9A84C]" />
              <span>Client Inspection Queue</span>
            </button>
          </div>
        </div>

        {/* Decorative watermark */}
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none hidden sm:block">
          <Building2 className="w-72 h-72 text-white" />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. STATS KPI GRID                                        */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          let Icon = Building2;
          if (stat.iconName === "CalendarCheck") Icon = CalendarCheck;
          if (stat.iconName === "DollarSign") Icon = DollarSign;
          if (stat.iconName === "ShieldCheck") Icon = ShieldCheck;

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
              <div className="font-serif-display text-xl sm:text-2xl text-[#1C1916] mb-1 truncate">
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
          { key: "overview", label: "Broker Overview" },
          { key: "listings", label: `My Parcels (${listings.length})` },
          { key: "inspections", label: `Client Inspections (${inspections.length})` },
          { key: "commissions", label: `Commission Ledger (${commissions.length})` },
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
      {/* TAB 1: LISTINGS INVENTORY TABLE                          */}
      {/* ======================================================== */}
      {(activeTab === "overview" || activeTab === "listings") && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Managed Land Listings
              </h2>
              <p className="text-xs text-[#5A5651]">
                Parcels published on NIMI KINGS public discovery catalog and deals pending verification.
              </p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Submit Parcel</span>
            </button>
          </div>

          <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Parcel Title & Location</th>
                    <th className="py-3 px-4">Price (NGN)</th>
                    <th className="py-3 px-4">Extent</th>
                    <th className="py-3 px-4">Listing Status</th>
                    <th className="py-3 px-4">Title Audit</th>
                    <th className="py-3 px-4 text-center">Interest</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4DC]">
                  {listings.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FAF9F5]/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#1C1916]">{item.title}</div>
                        <div className="text-[10px] text-[#9B9490] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#C9A84C]" />
                          <span>{item.location}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#0A6033]">
                        {formatPrice(item.priceNgn)}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#1C1916]">
                        {item.sqm.toLocaleString()} sqm
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            item.status === "PUBLISHED"
                              ? "bg-emerald-100 text-[#0A6033]"
                              : item.status === "PENDING_APPROVAL"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {item.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                            item.verificationStatus === "VERIFIED"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          <ShieldCheck className="w-3 h-3" />
                          {item.verificationStatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center text-[11px] text-[#5A5651]">
                        <span className="font-bold text-[#1C1916]">{item.inquiriesCount}</span> inquiries •{" "}
                        <span className="font-bold text-[#0A6033]">{item.inspectionsCount}</span> visits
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
      {/* TAB 2: CLIENT INSPECTIONS QUEUE                          */}
      {/* ======================================================== */}
      {(activeTab === "overview" || activeTab === "inspections") && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Client Inspection Assignments
              </h2>
              <p className="text-xs text-[#5A5651]">
                Prospective buyers scheduled for site boundary walkthroughs with your agency.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inspections.map((insp) => (
              <div
                key={insp.id}
                className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C] bg-[#FAF9F5] px-2 py-0.5 rounded border border-[#E8E4DC] inline-block mb-1">
                      {insp.corridor}
                    </span>
                    <h3 className="font-serif-display text-base text-[#1C1916]">
                      {insp.propertyTitle}
                    </h3>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                      insp.status === "CONFIRMED"
                        ? "bg-emerald-100 text-[#0A6033]"
                        : insp.status === "SCHEDULED"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {insp.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-[#5A5651]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#0A6033]" />
                    <strong className="text-[#1C1916]">{insp.scheduledDate}</strong>
                    <span>({insp.timeSlot})</span>
                  </div>
                  {insp.clientName && (
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#C9A84C]" />
                      <span>Client: <strong className="text-[#1C1916]">{insp.clientName}</strong></span>
                    </div>
                  )}
                  {insp.notes && (
                    <div className="p-2.5 rounded bg-[#FAF9F5] border border-[#E8E4DC] text-[11px] text-[#5A5651]">
                      {insp.notes}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-[#E8E4DC] flex items-center justify-between">
                  {insp.clientPhone && (
                    <a
                      href={`tel:${insp.clientPhone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E4DC] text-xs font-semibold text-[#0A6033] hover:bg-[#0A6033]/10 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Client</span>
                    </a>
                  )}

                  <div className="flex items-center gap-2">
                    {insp.status !== "COMPLETED" && (
                      <button
                        onClick={() => updateInspectionStatus(insp.id, "COMPLETED")}
                        className="px-3 py-1.5 rounded-lg bg-[#0A6033] hover:bg-[#147A43] text-white text-xs font-bold transition-colors"
                      >
                        Mark Completed
                      </button>
                    )}
                    {insp.status === "SCHEDULED" && (
                      <button
                        onClick={() => updateInspectionStatus(insp.id, "CONFIRMED")}
                        className="px-3 py-1.5 rounded-lg bg-[#C9A84C] hover:bg-[#d8b75b] text-[#1C1916] text-xs font-bold transition-colors"
                      >
                        Confirm Slot
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* TAB 3: COMMISSION LEDGER                                 */}
      {/* ======================================================== */}
      {(activeTab === "overview" || activeTab === "commissions") && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Commission Ledger & Escrow Settlement
              </h2>
              <p className="text-xs text-[#5A5651]">
                Institutional deal settlements deposited directly to your verified corporate broker bank account.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Deal / Property</th>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Sale Value</th>
                    <th className="py-3 px-4">Commission (5%)</th>
                    <th className="py-3 px-4">Settlement Status</th>
                    <th className="py-3 px-4">Date Closed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4DC]">
                  {commissions.map((deal) => (
                    <tr key={deal.id} className="hover:bg-[#FAF9F5]/60 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-[#1C1916]">
                        {deal.propertyTitle}
                      </td>
                      <td className="py-3.5 px-4 text-[#5A5651]">{deal.clientName}</td>
                      <td className="py-3.5 px-4 font-bold text-[#1C1916]">
                        {formatPrice(deal.transactionValueNgn)}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#0A6033]">
                        {formatPrice(deal.commissionNgn)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            deal.status === "PAID"
                              ? "bg-emerald-100 text-[#0A6033]"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {deal.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[11px] text-[#9B9490]">
                        {deal.closeDate}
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
      {/* 4. MODAL: SUBMIT NEW LAND LISTING                        */}
      {/* ======================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-[#E8E4DC] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A84C] block">
                  Broker Onboarding
                </span>
                <h3 className="font-serif-display text-xl text-[#1C1916]">
                  List Land Parcel for Title Audit
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-[#5A5651] hover:text-[#1C1916] hover:bg-[#FAF9F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#5A5651] mb-1">
                  Parcel Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kubwa Extension Residential Layout (Plot 80)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1916] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <CustomSelect
                    label="Corridor"
                    value={newCorridor}
                    onChange={setNewCorridor}
                    options={[
                      { value: "Abuja FCT", label: "Abuja FCT" },
                      { value: "Karu/Keffi Corridor", label: "Karu / Keffi Corridor" },
                      { value: "Lagos Corridor", label: "Lagos / Epe Corridor" },
                      { value: "Kogi/Lokoja Corridor", label: "Kogi / Lokoja Corridor" },
                    ]}
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#5A5651] mb-1">
                    Land Extent (sqm)
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="1000"
                    value={newSqm}
                    onChange={(e) => setNewSqm(e.target.value)}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1916] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#5A5651] mb-1">
                  Location Details
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Off Kubwa Expressway, adjacent FCDA Cadastral Zone"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1916] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#5A5651] mb-1">
                  Guide Price in Nigerian Naira (₦)
                </label>
                <input
                  type="number"
                  required
                  placeholder="50000000"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs text-[#1C1916] focus:outline-none"
                />
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  All submitted listings undergo independent title verification at the respective State Geographic Bureau before public discovery activation.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8E4DC] text-xs font-semibold text-[#5A5651] hover:bg-[#FAF9F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md transition-all active:scale-95"
                >
                  Submit for Verification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
