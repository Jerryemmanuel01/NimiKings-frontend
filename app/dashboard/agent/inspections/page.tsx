"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Mail,
  User,
  AlertCircle,
  FileText,
  Star,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import {
  useGetAgentInspectionsQuery,
  useConfirmAgentInspectionMutation,
  useSubmitAgentInspectionReportMutation,
} from "@/lib/features/agent/agentApi";
import { InspectionItem, InspectionStatus } from "@/types/agent";

export default function AgentInspectionsPage() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  // Modals state
  const [confirmModalItem, setConfirmModalItem] = useState<InspectionItem | null>(null);
  const [confirmLocation, setConfirmLocation] = useState("");
  const [confirmNotes, setConfirmNotes] = useState("");

  const [reportModalItem, setReportModalItem] = useState<InspectionItem | null>(null);
  const [reportOutcome, setReportOutcome] = useState("INTERESTED");
  const [reportNotes, setReportNotes] = useState("");
  const [markAsCompleted, setMarkAsCompleted] = useState(true);

  // Success / error banner
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // RTK Query Hooks
  const {
    data: inspectionsData,
    isLoading,
    isError,
    refetch,
  } = useGetAgentInspectionsQuery({
    page,
    limit: 10,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
    search: search.trim() || undefined,
  });

  const [confirmInspection, { isLoading: isConfirming }] =
    useConfirmAgentInspectionMutation();

  const [submitReport, { isLoading: isSubmittingReport }] =
    useSubmitAgentInspectionReportMutation();

  const formatDate = (isoString?: string | null) => {
    if (!isoString) return "N/A";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("en-NG", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return isoString;
    }
  };

  const formatTime = (isoString?: string | null) => {
    if (!isoString) return "";
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString("en-NG", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const openConfirmModal = (item: InspectionItem) => {
    setConfirmModalItem(item);
    setConfirmLocation(
      item.location ||
        `${item.property.address || item.property.title}, ${item.property.city}`
    );
    setConfirmNotes(
      "I will be on site with the cadastral survey plan and boundary coordinates. Look out for the NIMI KINGS advisory vehicle."
    );
    setActionError(null);
  };

  const handleConfirmSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmModalItem) return;

    try {
      await confirmInspection({
        id: confirmModalItem.id,
        data: {
          location: confirmLocation,
          notes: confirmNotes,
        },
      }).unwrap();

      setConfirmModalItem(null);
      setActionSuccess("Site inspection successfully confirmed! The client has been notified.");
      setTimeout(() => setActionSuccess(null), 5000);
    } catch (err: any) {
      setActionError(err?.data?.message || "Failed to confirm inspection. Please retry.");
    }
  };

  const openReportModal = (item: InspectionItem) => {
    setReportModalItem(item);
    setReportOutcome(item.outcome || "INTERESTED");
    setReportNotes(item.agentReport || "");
    setMarkAsCompleted(true);
    setActionError(null);
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportModalItem) return;

    if (!reportNotes.trim()) {
      setActionError("Please provide detailed field debrief notes for the compliance record.");
      return;
    }

    try {
      await submitReport({
        id: reportModalItem.id,
        data: {
          outcome: reportOutcome,
          agentReport: reportNotes.trim(),
          markAsCompleted,
        },
      }).unwrap();

      setReportModalItem(null);
      setActionSuccess(
        markAsCompleted
          ? "Inspection completed & debrief filed! The customer was prompted for feedback."
          : "Inspection report logged successfully."
      );
      setTimeout(() => setActionSuccess(null), 5000);
    } catch (err: any) {
      setActionError(err?.data?.message || "Failed to submit field report. Please retry.");
    }
  };

  const statusTabs = [
    { label: "All Visits", value: "ALL" },
    { label: "Requested", value: "REQUESTED" },
    { label: "Confirmed", value: "CONFIRMED" },
    { label: "Completed", value: "COMPLETED" },
    { label: "Rescheduled", value: "RESCHEDULED" },
    { label: "Cancelled", value: "CANCELLED" },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* ======================================================== */}
      {/* 1. HEADER                                                */}
      {/* ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A6033]/10 text-[#0A6033] text-xs font-bold uppercase tracking-wider mb-2">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Field Dispatch & Site Logistics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            Client Site Inspections & Field Reports
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Confirm parcel visit appointments, manage meeting coordinates, and file post-walkthrough client debriefs.
          </p>
        </div>
      </div>

      {/* Notifications / Banners */}
      {actionSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)}>
            <X className="w-4 h-4 text-emerald-600" />
          </button>
        </div>
      )}

      {actionError && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{actionError}</span>
          </div>
          <button onClick={() => setActionError(null)}>
            <X className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. FILTER TABS & SEARCH BAR                              */}
      {/* ======================================================== */}
      <div className="bg-white rounded-xl p-4 border border-[#E2D9CC] shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {statusTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setStatusFilter(tab.value);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  statusFilter === tab.value
                    ? "bg-[#0A6033] text-white shadow-sm"
                    : "bg-[#FAF8F5] text-[#5C554B] hover:bg-[#E2D9CC]/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8275]" />
            <input
              type="text"
              placeholder="Search client, parcel code, location..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. INSPECTIONS CARDS QUEUE                               */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 bg-[#E2D9CC]/40 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="text-sm font-semibold text-[#1C1916]">Failed to Load Inspection Queue</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition"
          >
            Retry Connection
          </button>
        </div>
      ) : inspectionsData?.data.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
          <CalendarCheck className="w-10 h-10 text-[#8C8275] mx-auto opacity-50" />
          <h3 className="text-base font-serif-display font-bold text-[#1C1916]">
            No Site Inspections Found
          </h3>
          <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
            {statusFilter !== "ALL"
              ? `There are no inspections currently marked as "${statusFilter}".`
              : "You have no upcoming or past site inspections assigned."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {inspectionsData?.data.map((insp: InspectionItem) => {
            const isCompleted = insp.status === "COMPLETED";
            const isConfirmed = insp.status === "CONFIRMED";
            const isRequested = insp.status === "REQUESTED";

            return (
              <div
                key={insp.id}
                className="bg-white rounded-xl border border-[#E2D9CC] p-5 shadow-sm hover:border-[#0A6033]/40 transition space-y-4"
              >
                {/* Header: Date, Status, Property */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0A6033]/10 text-[#0A6033] flex flex-col items-center justify-center shrink-0 border border-[#0A6033]/20">
                      <Clock className="w-4 h-4" />
                      <span className="text-[10px] font-bold mt-0.5">
                        {formatTime(insp.scheduledAt)}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#1C1916]">
                          {formatDate(insp.scheduledAt)}
                        </span>
                        <span className="text-[10px] font-mono text-[#8C8275]">
                          {insp.property.propertyCode}
                        </span>
                      </div>
                      <h3 className="font-serif-display font-bold text-sm text-[#1C1916]">
                        {insp.property.title}
                      </h3>
                      <p className="text-xs text-[#5C554B] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C9A84C] shrink-0" />
                        <span>
                          {insp.location || `${insp.property.address}, ${insp.property.city}`}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`self-start text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      isCompleted
                        ? "bg-emerald-100 text-emerald-800"
                        : isConfirmed
                        ? "bg-blue-100 text-blue-800"
                        : isRequested
                        ? "bg-amber-100 text-amber-800"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {insp.status}
                  </span>
                </div>

                {/* Client Contact & Notes Strip */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC]/60 text-xs">
                  {/* Client Info */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#8C8275] uppercase">
                      Client Contact
                    </span>
                    <p className="font-bold text-[#1C1916] flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#0A6033]" />
                      <span>{insp.customer.firstName} {insp.customer.lastName}</span>
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-[#5C554B]">
                      {insp.customer.phone && (
                        <a
                          href={`tel:${insp.customer.phone}`}
                          className="text-[#0A6033] hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{insp.customer.phone}</span>
                        </a>
                      )}
                      {insp.customer.email && (
                        <a
                          href={`mailto:${insp.customer.email}`}
                          className="hover:underline flex items-center gap-1"
                        >
                          <Mail className="w-3 h-3" />
                          <span>{insp.customer.email}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Client Notes */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-[#8C8275] uppercase">
                      Client Instructions / Requests
                    </span>
                    <p className="text-[#5C554B] italic">
                      &ldquo;{insp.notes || "Standard boundary inspection walk-through."}&rdquo;
                    </p>
                  </div>
                </div>

                {/* If completed: Post-walkthrough Agent Report & Feedback */}
                {isCompleted && (
                  <div className="space-y-2 p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/60 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span className="font-bold text-emerald-950 uppercase text-[11px]">
                          Post-Inspection Debrief Report
                        </span>
                      </div>
                      {insp.outcome && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-200 text-emerald-900 font-bold text-[10px]">
                          Outcome: {insp.outcome}
                        </span>
                      )}
                    </div>
                    {insp.agentReport && (
                      <p className="text-[#1C1916] bg-white/70 p-2.5 rounded-lg border border-emerald-200/40">
                        {insp.agentReport}
                      </p>
                    )}

                    {insp.customerRating && (
                      <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-1 text-[#C9A84C]">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < insp.customerRating!
                                  ? "fill-[#C9A84C] text-[#C9A84C]"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="font-bold ml-1 text-[#1C1916]">
                            Buyer Review: {insp.customerRating} / 5
                          </span>
                        </div>
                        {insp.customerFeedback && (
                          <span className="italic text-[#5C554B]">
                            &ldquo;{insp.customerFeedback}&rdquo;
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons Strip */}
                <div className="pt-2 border-t border-[#E2D9CC]/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-[#8C8275] text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                    <span>Meeting: {insp.location || "To be confirmed by broker"}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Confirm Button if REQUESTED */}
                    {isRequested && (
                      <button
                        onClick={() => openConfirmModal(insp)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-sm flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirm Appointment</span>
                      </button>
                    )}

                    {/* Report Button for CONFIRMED or update existing report */}
                    {(isConfirmed || isCompleted) && (
                      <button
                        onClick={() => openReportModal(insp)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition shadow-sm flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{isCompleted ? "Edit Debrief Report" : "Submit Visit Report"}</span>
                      </button>
                    )}

                    <Link
                      href={`/properties/${insp.property.id}`}
                      target="_blank"
                      className="p-1.5 rounded-lg text-[#8C8275] hover:text-[#1C1916] hover:bg-[#E2D9CC]/30 transition"
                      title="View Parcel Listing"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Pagination */}
          {inspectionsData?.meta && inspectionsData.meta.totalPages > 1 && (
            <div className="p-4 rounded-xl border border-[#E2D9CC] flex items-center justify-between text-xs text-[#5C554B] bg-white">
              <span>
                Page {inspectionsData.meta.page} of {inspectionsData.meta.totalPages} ({inspectionsData.meta.total} inspections)
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={!inspectionsData.meta.hasPreviousPage}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-[#FAF8F5] transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={!inspectionsData.meta.hasNextPage}
                  onClick={() => setPage((p) => p + 1)}
                  className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-[#FAF8F5] transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. CONFIRM INSPECTION MODAL                              */}
      {/* ======================================================== */}
      {confirmModalItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#E2D9CC] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-[#E2D9CC]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0A6033] uppercase">
                  Logistics Dispatch
                </span>
                <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                  Confirm Site Appointment
                </h2>
                <p className="text-xs text-[#8C8275]">
                  With {confirmModalItem.customer.firstName} {confirmModalItem.customer.lastName} on {formatDate(confirmModalItem.scheduledAt)} at {formatTime(confirmModalItem.scheduledAt)}
                </p>
              </div>
              <button
                onClick={() => setConfirmModalItem(null)}
                className="p-1 rounded-full hover:bg-[#FAF8F5] text-[#8C8275]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Confirmed Meeting Point Location
                </label>
                <input
                  type="text"
                  required
                  value={confirmLocation}
                  onChange={(e) => setConfirmLocation(e.target.value)}
                  placeholder="e.g. Main Security Gate, Admiralty Way, Lekki Phase 1"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Broker Arrival Instructions for Client
                </label>
                <textarea
                  rows={3}
                  value={confirmNotes}
                  onChange={(e) => setConfirmNotes(e.target.value)}
                  placeholder="Notes for client regarding vehicle, survey plan, boundary boots, etc."
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div className="pt-3 border-t border-[#E2D9CC] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmModalItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isConfirming}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md disabled:opacity-50"
                >
                  {isConfirming ? "Confirming..." : "Confirm & Notify Client"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. SUBMIT POST-INSPECTION FIELD REPORT MODAL             */}
      {/* ======================================================== */}
      {reportModalItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#E2D9CC] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-[#E2D9CC]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#C9A84C] uppercase">
                  Field Debriefing
                </span>
                <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                  File Inspection Debrief Report
                </h2>
                <p className="text-xs text-[#8C8275]">
                  Parcel: {reportModalItem.property.title} ({reportModalItem.property.propertyCode})
                </p>
              </div>
              <button
                onClick={() => setReportModalItem(null)}
                className="p-1 rounded-full hover:bg-[#FAF8F5] text-[#8C8275]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleReportSubmit} className="space-y-4 text-xs">
              {/* Inspection Outcome */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Physical Walkthrough Outcome
                </label>
                <select
                  value={reportOutcome}
                  onChange={(e) => setReportOutcome(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  <option value="INTERESTED">INTERESTED - Buyer expressed strong buying interest</option>
                  <option value="OFFER_MADE">OFFER_MADE - Buyer submitted or requested purchase offer</option>
                  <option value="FOLLOW_UP_REQUIRED">FOLLOW_UP_REQUIRED - Awaiting survey documentation / solicitor review</option>
                  <option value="NOT_INTERESTED">NOT_INTERESTED - Terrain / price / corridor unsuitable</option>
                  <option value="CLIENT_NO_SHOW">CLIENT_NO_SHOW - Buyer did not arrive for scheduled appointment</option>
                </select>
              </div>

              {/* Detailed Field Report */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Agent Debrief & Compliance Notes <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={reportNotes}
                  onChange={(e) => setReportNotes(e.target.value)}
                  placeholder="Record client feedback, boundary walk observations, surveyor pillar verification, price discussions, and next steps..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              {/* Mark as completed checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="markComplete"
                  checked={markAsCompleted}
                  onChange={(e) => setMarkAsCompleted(e.target.checked)}
                  className="w-4 h-4 rounded border-[#E2D9CC] text-[#0A6033] focus:ring-[#0A6033]"
                />
                <label htmlFor="markComplete" className="text-xs text-[#1C1916] font-medium">
                  Officially mark this site inspection as <span className="font-bold text-[#0A6033]">COMPLETED</span> and prompt the buyer for a verified service rating
                </label>
              </div>

              <div className="pt-3 border-t border-[#E2D9CC] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportModalItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingReport}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md disabled:opacity-50"
                >
                  {isSubmittingReport ? "Recording..." : "Submit Debrief Report"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

