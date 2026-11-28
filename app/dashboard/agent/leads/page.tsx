"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  User,
  AlertCircle,
  FileText,
  CalendarCheck,
  Building2,
  Bookmark,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Edit3,
  ExternalLink,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import {
  useGetAgentLeadsQuery,
  useGetAgentLeadByIdQuery,
  useUpdateAgentLeadMutation,
  useGetAgentClientsQuery,
} from "@/lib/features/agent/agentApi";
import {
  AgentLeadItem,
  AgentEnquiryStatus,
  AgentClientItem,
} from "@/types/agent";

export default function AgentLeadsCRMPage() {
  const [activeView, setActiveView] = useState<"pipeline" | "clients">("pipeline");
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  // Edit Lead Modal State
  const [editingLead, setEditingLead] = useState<AgentLeadItem | null>(null);
  const [editStatus, setEditStatus] = useState<AgentEnquiryStatus>("IN_PROGRESS");
  const [editNotes, setEditNotes] = useState("");

  // Lead Detail Dossier Drawer
  const [dossierLeadId, setDossierLeadId] = useState<string | null>(null);

  // Success / error banners
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // RTK Query Hooks
  const {
    data: leadsData,
    isLoading: isLeadsLoading,
    isError: isLeadsError,
    refetch: refetchLeads,
  } = useGetAgentLeadsQuery(
    {
      page,
      limit: 10,
      status: statusFilter !== "ALL" ? statusFilter : undefined,
      search: search.trim() || undefined,
    },
    { skip: activeView !== "pipeline" }
  );

  const {
    data: clientsData,
    isLoading: isClientsLoading,
    isError: isClientsError,
    refetch: refetchClients,
  } = useGetAgentClientsQuery(
    {
      page,
      limit: 10,
      search: search.trim() || undefined,
    },
    { skip: activeView !== "clients" }
  );

  const { data: dossierData, isLoading: isDossierLoading } =
    useGetAgentLeadByIdQuery(dossierLeadId!, {
      skip: !dossierLeadId,
    });

  const [updateLead, { isLoading: isUpdatingLead }] =
    useUpdateAgentLeadMutation();

  const formatDate = (isoString?: string | null) => {
    if (!isoString) return "N/A";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return isoString;
    }
  };

  const openEditModal = (lead: AgentLeadItem) => {
    setEditingLead(lead);
    setEditStatus(lead.status);
    setEditNotes(lead.agentNotes || "");
    setActionError(null);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLead) return;

    try {
      await updateLead({
        leadId: editingLead.id,
        data: {
          status: editStatus,
          agentNotes: editNotes.trim(),
        },
      }).unwrap();

      setEditingLead(null);
      setActionSuccess("Lead status and follow-up notes updated successfully!");
      setTimeout(() => setActionSuccess(null), 5000);
    } catch (err: any) {
      setActionError(err?.data?.message || "Failed to update lead. Please retry.");
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* ======================================================== */}
      {/* 1. HEADER                                                */}
      {/* ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A6033]/10 text-[#0A6033] text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Buyer Relations & Deal Flow</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            Customer Leads Pipeline & CRM
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Track buyer enquiries across your corridor parcels, record internal broker negotiation notes, and manage customer portfolios.
          </p>
        </div>

        {/* View Switcher */}
        <div className="inline-flex p-1 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC] self-start sm:self-auto text-xs font-bold">
          <button
            onClick={() => {
              setActiveView("pipeline");
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg transition ${
              activeView === "pipeline"
                ? "bg-[#0A6033] text-white shadow-sm"
                : "text-[#5C554B] hover:text-[#1C1916]"
            }`}
          >
            Leads Pipeline
          </button>
          <button
            onClick={() => {
              setActiveView("clients");
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg transition ${
              activeView === "clients"
                ? "bg-[#0A6033] text-white shadow-sm"
                : "text-[#5C554B] hover:text-[#1C1916]"
            }`}
          >
            Client Directory
          </button>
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
      {/* 2. PIPELINE VIEW                                         */}
      {/* ======================================================== */}
      {activeView === "pipeline" && (
        <div className="space-y-6">
          {/* Pipeline Summary Counters */}
          {leadsData?.summary && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <button
                onClick={() => {
                  setStatusFilter("ALL");
                  setPage(1);
                }}
                className={`p-3.5 rounded-xl border text-left transition ${
                  statusFilter === "ALL"
                    ? "border-[#0A6033] bg-[#0A6033]/5 ring-1 ring-[#0A6033]"
                    : "border-[#E2D9CC] bg-white hover:border-[#0A6033]/40"
                }`}
              >
                <p className="text-[10px] font-bold text-[#8C8275] uppercase">Total Leads</p>
                <p className="text-xl font-serif-display font-bold text-[#1C1916]">
                  {leadsData.summary.total}
                </p>
              </button>

              <button
                onClick={() => {
                  setStatusFilter("NEW");
                  setPage(1);
                }}
                className={`p-3.5 rounded-xl border text-left transition ${
                  statusFilter === "NEW"
                    ? "border-amber-600 bg-amber-50 ring-1 ring-amber-600"
                    : "border-[#E2D9CC] bg-white hover:border-amber-300"
                }`}
              >
                <p className="text-[10px] font-bold text-amber-700 uppercase">New Inquiries</p>
                <p className="text-xl font-serif-display font-bold text-amber-700">
                  {leadsData.summary.new}
                </p>
              </button>

              <button
                onClick={() => {
                  setStatusFilter("IN_PROGRESS");
                  setPage(1);
                }}
                className={`p-3.5 rounded-xl border text-left transition ${
                  statusFilter === "IN_PROGRESS"
                    ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                    : "border-[#E2D9CC] bg-white hover:border-blue-300"
                }`}
              >
                <p className="text-[10px] font-bold text-blue-700 uppercase">In Progress</p>
                <p className="text-xl font-serif-display font-bold text-blue-700">
                  {leadsData.summary.inProgress}
                </p>
              </button>

              <button
                onClick={() => {
                  setStatusFilter("RESOLVED");
                  setPage(1);
                }}
                className={`p-3.5 rounded-xl border text-left transition ${
                  statusFilter === "RESOLVED"
                    ? "border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600"
                    : "border-[#E2D9CC] bg-white hover:border-emerald-300"
                }`}
              >
                <p className="text-[10px] font-bold text-emerald-700 uppercase">Resolved</p>
                <p className="text-xl font-serif-display font-bold text-emerald-700">
                  {leadsData.summary.resolved}
                </p>
              </button>

              <button
                onClick={() => {
                  setStatusFilter("CLOSED");
                  setPage(1);
                }}
                className={`p-3.5 rounded-xl border text-left transition ${
                  statusFilter === "CLOSED"
                    ? "border-gray-500 bg-gray-50 ring-1 ring-gray-500"
                    : "border-[#E2D9CC] bg-white hover:border-gray-300"
                }`}
              >
                <p className="text-[10px] font-bold text-[#8C8275] uppercase">Closed / Lost</p>
                <p className="text-xl font-serif-display font-bold text-[#5C554B]">
                  {leadsData.summary.closed}
                </p>
              </button>
            </div>
          )}

          {/* Search bar */}
          <div className="bg-white rounded-xl p-3 border border-[#E2D9CC] shadow-sm flex items-center justify-between">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8275]" />
              <input
                type="text"
                placeholder="Search buyer name, email, phone, parcel code..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
              />
            </div>
          </div>

          {/* Leads List */}
          {isLeadsLoading ? (
            <div className="space-y-3 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-[#E2D9CC]/40 rounded-xl" />
              ))}
            </div>
          ) : isLeadsError ? (
            <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-3">
              <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
              <p className="text-sm font-semibold text-[#1C1916]">Failed to Load Leads Pipeline</p>
              <button
                onClick={() => refetchLeads()}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition"
              >
                Retry
              </button>
            </div>
          ) : leadsData?.data.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
              <Users className="w-10 h-10 text-[#8C8275] mx-auto opacity-50" />
              <h3 className="text-base font-serif-display font-bold text-[#1C1916]">
                No Leads Match Your Filter
              </h3>
              <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
                No customer enquiries found matching the selected pipeline criteria.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {leadsData?.data.map((lead: AgentLeadItem) => (
                <div
                  key={lead.id}
                  className="bg-white rounded-xl border border-[#E2D9CC] p-4 sm:p-5 shadow-sm hover:border-[#0A6033]/40 transition space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#1C1916]">
                          {lead.customer.name}
                        </span>
                        {lead.customer.kycStatus === "VERIFIED" && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            KYC Verified
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            lead.status === "NEW"
                              ? "bg-amber-100 text-amber-800"
                              : lead.status === "IN_PROGRESS"
                              ? "bg-blue-100 text-blue-800"
                              : lead.status === "RESOLVED"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </div>

                      <p className="text-xs text-[#5C554B]">
                        Parcel: <span className="font-semibold text-[#1C1916]">{lead.property.title}</span>{" "}
                        <span className="font-mono text-[10px] text-[#8C8275]">
                          ({lead.property.propertyCode})
                        </span>
                      </p>
                    </div>

                    <span className="text-[11px] text-[#8C8275] self-start font-mono">
                      Received: {formatDate(lead.createdAt)}
                    </span>
                  </div>

                  {/* Customer Message Strip */}
                  <div className="bg-[#FAF8F5] p-3 rounded-lg text-xs text-[#5C554B] italic border-l-2 border-[#C9A84C]">
                    &ldquo;{lead.message}&rdquo;
                  </div>

                  {/* Follow-up Notes (if any) */}
                  {lead.agentNotes && (
                    <div className="bg-emerald-50/50 p-2.5 rounded-lg text-xs text-emerald-950 border border-emerald-200/50 flex items-start gap-2">
                      <FileText className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Broker Follow-up Note: </span>
                        <span>{lead.agentNotes}</span>
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="pt-2 border-t border-[#E2D9CC]/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      {lead.customer.phone && (
                        <a
                          href={`tel:${lead.customer.phone}`}
                          className="text-[#0A6033] hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{lead.customer.phone}</span>
                        </a>
                      )}
                      {lead.customer.email && (
                        <a
                          href={`mailto:${lead.customer.email}`}
                          className="text-[#8C8275] hover:underline flex items-center gap-1"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>{lead.customer.email}</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setDossierLeadId(lead.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
                      >
                        Client History
                      </button>

                      <button
                        onClick={() => openEditModal(lead)}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-sm flex items-center gap-1.5"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Update Status & Notes</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Pagination */}
              {leadsData?.meta && leadsData.meta.totalPages > 1 && (
                <div className="p-4 rounded-xl border border-[#E2D9CC] flex items-center justify-between text-xs text-[#5C554B] bg-white">
                  <span>
                    Page {leadsData.meta.page} of {leadsData.meta.totalPages} ({leadsData.meta.total} total leads)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      disabled={!leadsData.meta.hasPreviousPage}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-[#FAF8F5] transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      disabled={!leadsData.meta.hasNextPage}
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
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. CLIENT DIRECTORY VIEW                                 */}
      {/* ======================================================== */}
      {activeView === "clients" && (
        <div className="space-y-4">
          {/* Search bar */}
          <div className="bg-white rounded-xl p-3 border border-[#E2D9CC] shadow-sm">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8275]" />
              <input
                type="text"
                placeholder="Search clients by name, email, phone..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
              />
            </div>
          </div>

          {isClientsLoading ? (
            <div className="space-y-3 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-28 bg-[#E2D9CC]/40 rounded-xl" />
              ))}
            </div>
          ) : isClientsError ? (
            <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-3">
              <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
              <p className="text-sm font-semibold text-[#1C1916]">Failed to Load Client Directory</p>
              <button
                onClick={() => refetchClients()}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition"
              >
                Retry
              </button>
            </div>
          ) : clientsData?.data.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
              <Users className="w-10 h-10 text-[#8C8275] mx-auto opacity-50" />
              <h3 className="text-base font-serif-display font-bold text-[#1C1916]">
                No Clients Found
              </h3>
              <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
                No institutional buyers or private clients are currently assigned to your broker desk.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {clientsData?.data.map((client: AgentClientItem) => (
                <div
                  key={client.id}
                  className="bg-white rounded-xl border border-[#E2D9CC] p-5 shadow-sm space-y-3 hover:border-[#0A6033]/40 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center font-bold text-sm">
                        {client.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-serif-display font-bold text-sm text-[#1C1916]">
                          {client.name}
                        </h3>
                        <p className="text-xs text-[#8C8275]">
                          Member since {formatDate(client.joinedAt)}
                        </p>
                      </div>
                    </div>

                    {client.profile?.kycStatus === "VERIFIED" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        Verified
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[10px] font-bold">
                        Unverified
                      </span>
                    )}
                  </div>

                  {/* Contact info */}
                  <div className="space-y-1 text-xs text-[#5C554B]">
                    {client.phone && (
                      <p className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#0A6033]" />
                        <a href={`tel:${client.phone}`} className="hover:underline font-semibold">
                          {client.phone}
                        </a>
                      </p>
                    )}
                    <p className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#8C8275]" />
                      <a href={`mailto:${client.email}`} className="hover:underline">
                        {client.email}
                      </a>
                    </p>
                  </div>

                  {/* Engagement badges */}
                  <div className="pt-2 border-t border-[#E2D9CC]/60 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-[11px] text-[#5C554B]">
                      <span>{client.metrics.totalEnquiries} Enquiries</span>
                      <span>•</span>
                      <span>{client.metrics.totalInspections} Visits</span>
                      <span>•</span>
                      <span>{client.metrics.wishlistSaves} Saves</span>
                    </div>

                    {client.latestInteraction && (
                      <span className="text-[10px] text-[#8C8275] truncate max-w-[140px]">
                        Last: {client.latestInteraction.property.propertyCode}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. UPDATE STATUS & NOTES MODAL                           */}
      {/* ======================================================== */}
      {editingLead && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#E2D9CC] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-[#E2D9CC]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0A6033] uppercase">
                  CRM Pipeline Update
                </span>
                <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                  Update Lead Status & Follow-up
                </h2>
                <p className="text-xs text-[#8C8275]">
                  Client: {editingLead.customer.name} • Parcel: {editingLead.property.title}
                </p>
              </div>
              <button
                onClick={() => setEditingLead(null)}
                className="p-1 rounded-full hover:bg-[#FAF8F5] text-[#8C8275]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
              {/* Pipeline Status */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Pipeline Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as AgentEnquiryStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  <option value="NEW">NEW - Newly received lead, awaiting initial outreach</option>
                  <option value="IN_PROGRESS">IN_PROGRESS - Contact made, inspection or negotiation underway</option>
                  <option value="RESOLVED">RESOLVED - Transaction closed or client enquiry answered</option>
                  <option value="CLOSED">CLOSED - Deal completed or client declined</option>
                </select>
              </div>

              {/* Internal Notes */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Internal Follow-up Notes & Negotiation Log
                </label>
                <textarea
                  rows={4}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Record call summary, buyer budget, proposed inspection dates, surveyor reviews, or payment milestones..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div className="pt-3 border-t border-[#E2D9CC] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingLead(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingLead}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md disabled:opacity-50"
                >
                  {isUpdatingLead ? "Updating..." : "Save Pipeline Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. CLIENT DOSSIER & HISTORY DRAWER                       */}
      {/* ======================================================== */}
      {dossierLeadId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#E2D9CC] p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 border-b border-[#E2D9CC]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0A6033] uppercase">
                  Buyer Dossier & Touchpoint History
                </span>
                <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                  {dossierData?.customer?.name || "Loading History..."}
                </h2>
                <p className="text-xs text-[#8C8275]">
                  {dossierData?.customer?.email} • {dossierData?.customer?.phone}
                </p>
              </div>
              <button
                onClick={() => setDossierLeadId(null)}
                className="p-1 rounded-full hover:bg-[#FAF8F5] text-[#8C8275]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isDossierLoading ? (
              <div className="space-y-4 py-8 animate-pulse">
                <div className="h-24 bg-[#E2D9CC]/30 rounded-xl" />
                <div className="h-24 bg-[#E2D9CC]/30 rounded-xl" />
              </div>
            ) : dossierData ? (
              <div className="space-y-4 text-xs">
                {/* Current Enquiry */}
                <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1C1916]">Current Parcel Enquiry</span>
                    <span className="font-mono text-[#8C8275]">{formatDate(dossierData.lead.createdAt)}</span>
                  </div>
                  <p className="text-[#5C554B] italic">&ldquo;{dossierData.lead.message}&rdquo;</p>
                  {dossierData.lead.agentNotes && (
                    <p className="text-[11px] text-[#0A6033] font-semibold">
                      Follow-up: {dossierData.lead.agentNotes}
                    </p>
                  )}
                </div>

                {/* Other Enquiries by this Customer */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#1C1916] flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-amber-600" />
                    <span>Other Parcel Enquiries by this Client</span>
                  </h4>
                  {dossierData.customerHistory.otherEnquiries.length === 0 ? (
                    <p className="text-[#8C8275] italic bg-[#FAF8F5] p-2.5 rounded-lg">
                      No other historical enquiries logged.
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {dossierData.customerHistory.otherEnquiries.map((e) => (
                        <div
                          key={e.id}
                          className="p-2.5 rounded-lg border border-[#E2D9CC] flex items-center justify-between"
                        >
                          <div>
                            <span className="font-semibold text-[#1C1916]">{e.property.title}</span>
                            <span className="text-[10px] text-[#8C8275] ml-2">
                              {formatDate(e.createdAt)}
                            </span>
                          </div>
                          <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-gray-100">
                            {e.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Scheduled Site Visits by this Customer */}
                <div className="space-y-2">
                  <h4 className="font-bold text-[#1C1916] flex items-center gap-1.5">
                    <CalendarCheck className="w-4 h-4 text-emerald-700" />
                    <span>Inspection Appointments by this Client</span>
                  </h4>
                  {dossierData.customerHistory.inspections.length === 0 ? (
                    <p className="text-[#8C8275] italic bg-[#FAF8F5] p-2.5 rounded-lg">
                      No inspections booked by this customer yet.
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {dossierData.customerHistory.inspections.map((i) => (
                        <div
                          key={i.id}
                          className="p-2.5 rounded-lg border border-[#E2D9CC] flex items-center justify-between"
                        >
                          <div>
                            <span className="font-semibold text-[#1C1916]">{i.property.title}</span>
                            <span className="text-[10px] text-[#8C8275] ml-2">
                              {formatDate(i.scheduledAt)}
                            </span>
                          </div>
                          <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            {i.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            <div className="pt-3 border-t border-[#E2D9CC] flex justify-end">
              <button
                onClick={() => setDossierLeadId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

