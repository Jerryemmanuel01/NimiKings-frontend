"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Search,
  Filter,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Users,
  MapPin,
  Tag,
  DollarSign,
  UserPlus,
  Trash2,
  X,
  FileText,
  AlertCircle,
  Layers,
  Award,
  PlusCircle,
} from "lucide-react";
import {
  useGetAdminPropertiesQuery,
  useUpdatePropertyListingStatusMutation,
  useAssignAgentToPropertyMutation,
  useRemoveAgentFromPropertyMutation,
  useGetAdminUsersQuery,
} from "@/lib/features/admin/adminApi";
import { AdminPropertyItem, ListingStatusType } from "@/types/admin";
import { CustomSelect } from "@/components/ui/CustomSelect";

const LISTING_STATUS_OPTIONS = [
  { value: "PUBLISHED", label: "Published (Live on Marketplace)" },
  { value: "PENDING_APPROVAL", label: "Pending Publication Approval" },
  { value: "DRAFT", label: "Draft Listing" },
  { value: "SUSPENDED", label: "Suspended / Off-Market" },
  { value: "SOLD", label: "Sold / Settled" },
  { value: "RENTED", label: "Rented / Leased" },
  { value: "ARCHIVED", label: "Archived" },
];

export default function AdminPropertiesPage() {
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(handler);
  }, [search]);

  const { data, isLoading, isFetching, isError, refetch } =
    useGetAdminPropertiesQuery({
      page,
      limit,
      search: debouncedSearch || undefined,
      listingStatus: statusFilter !== "ALL" ? statusFilter : undefined,
      propertyType: typeFilter !== "ALL" ? typeFilter : undefined,
    });

  // Query active agents for the assignment modal
  const { data: agentsData } = useGetAdminUsersQuery({
    role: "AGENT",
    status: "ACTIVE",
    limit: 100,
  });

  // Modals state
  const [statusModalProperty, setStatusModalProperty] =
    useState<AdminPropertyItem | null>(null);
  const [targetStatus, setTargetStatus] = useState<ListingStatusType>("PUBLISHED");
  const [statusReason, setStatusReason] = useState<string>("");

  const [agentModalProperty, setAgentModalProperty] =
    useState<AdminPropertyItem | null>(null);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("");
  const [assignmentNotes, setAssignmentNotes] = useState<string>("");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Mutations
  const [updateListingStatus, { isLoading: isUpdatingStatus }] =
    useUpdatePropertyListingStatusMutation();
  const [assignAgent, { isLoading: isAssigningAgent }] =
    useAssignAgentToPropertyMutation();
  const [removeAgent, { isLoading: isRemovingAgent }] =
    useRemoveAgentFromPropertyMutation();

  const formatCurrency = (amount: number | string, currency = "NGN") => {
    const val = typeof amount === "string" ? parseFloat(amount) : amount;
    if (isNaN(val)) return `₦0.00`;
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: currency || "NGN",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const getStatusBadge = (status?: ListingStatusType) => {
    switch (status) {
      case "PUBLISHED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-[#0A6033]">
            <CheckCircle2 className="w-3 h-3" />
            <span>Published</span>
          </span>
        );
      case "PENDING_APPROVAL":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
            <AlertTriangle className="w-3 h-3" />
            <span>Pending Approval</span>
          </span>
        );
      case "SUSPENDED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-800">
            <XCircle className="w-3 h-3" />
            <span>Suspended</span>
          </span>
        );
      case "SOLD":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-800">
            <span>Sold</span>
          </span>
        );
      case "DRAFT":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-700">
            <span>Draft</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-700">
            <span>{status || "Unlisted"}</span>
          </span>
        );
    }
  };

  const handleOpenStatusModal = (property: AdminPropertyItem) => {
    setStatusModalProperty(property);
    setTargetStatus(
      property.listing?.status || property.activeListing?.status || "PUBLISHED"
    );
    setStatusReason("");
    setFeedback(null);
  };

  const handleUpdateStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusModalProperty) return;
    try {
      setFeedback(null);
      await updateListingStatus({
        id: statusModalProperty.id,
        body: {
          status: targetStatus,
          rejectionReason: statusReason.trim() || undefined,
        },
      }).unwrap();
      setFeedback({
        type: "success",
        text: `Property status updated to ${targetStatus} successfully.`,
      });
      setTimeout(() => {
        setStatusModalProperty(null);
      }, 1400);
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to update property status.",
      });
    }
  };

  const handleOpenAgentModal = (property: AdminPropertyItem) => {
    setAgentModalProperty(property);
    setSelectedAgentId("");
    setAssignmentNotes("");
    setFeedback(null);
  };

  const handleAssignAgentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentModalProperty || !selectedAgentId) return;
    try {
      setFeedback(null);
      await assignAgent({
        propertyId: agentModalProperty.id,
        body: {
          agentId: selectedAgentId,
          notes: assignmentNotes.trim() || undefined,
        },
      }).unwrap();
      setFeedback({
        type: "success",
        text: "Agent assigned to property successfully.",
      });
      setSelectedAgentId("");
      setAssignmentNotes("");
      refetch();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to assign agent.",
      });
    }
  };

  const handleRemoveAgent = async (agentId: string) => {
    if (!agentModalProperty) return;
    try {
      setFeedback(null);
      await removeAgent({
        propertyId: agentModalProperty.id,
        agentId,
      }).unwrap();
      setFeedback({
        type: "success",
        text: "Agent unassigned from property.",
      });
      refetch();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to remove agent.",
      });
    }
  };

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStatusModalProperty(null);
        setAgentModalProperty(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. HEADER & BREADCRUMBS                                  */}
      {/* ======================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#5A5651] mb-1">
            <Link href="/dashboard/admin" className="hover:underline">
              Command Console
            </Link>
            <span>/</span>
            <span className="text-[#0A6033] font-semibold">Governance</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916]">
            Property Catalog & Listing Governance
          </h1>
          <p className="text-xs text-[#5A5651] mt-0.5">
            Oversee listed real estate parcels, publication approvals, legal cadastral clearances, and dedicated field broker assignments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard/admin/properties/create"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#0A6033] hover:bg-[#074726] text-white transition-all shadow-md active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-[#C9A84C]" />
            <span>Onboard New Property</span>
          </Link>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] transition-all shadow-sm"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#0A6033] ${isFetching ? "animate-spin" : ""}`}
            />
            <span>Refresh Catalog</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. FILTERS & SEARCH BAR                                  */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm space-y-4">
        {/* Status Tab Filter */}
        <div className="flex items-center gap-2 border-b border-[#E8E4DC] pb-3 overflow-x-auto">
          {[
            { value: "ALL", label: "All Properties" },
            { value: "PUBLISHED", label: "Published & Active" },
            { value: "PENDING_APPROVAL", label: "Awaiting Approval" },
            { value: "DRAFT", label: "Draft Listings" },
            { value: "SUSPENDED", label: "Suspended" },
            { value: "SOLD", label: "Sold / Settled" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setStatusFilter(tab.value);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                statusFilter === tab.value
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : "bg-[#FAF9F5] text-[#5A5651] hover:text-[#1C1916] border border-[#E8E4DC]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Property Type */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by property title, cadastral code, or city/state..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] focus:ring-1 focus:ring-[#0A6033] bg-[#FAF9F5]"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B9490] hover:text-[#1C1916]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div>
            <CustomSelect
              compact
              value={typeFilter}
              onChange={(val) => {
                setTypeFilter(val);
                setPage(1);
              }}
              options={[
                { value: "ALL", label: "All Property Types" },
                { value: "LAND", label: "Land Parcels" },
                { value: "RESIDENTIAL", label: "Residential Real Estate" },
                { value: "COMMERCIAL", label: "Commercial Assets" },
                { value: "INDUSTRIAL", label: "Industrial Corridors" },
              ]}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. PROPERTY CATALOG TABLE                                */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#0A6033] animate-spin mx-auto" />
            <p className="text-xs text-[#5A5651]">Loading catalog properties...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center space-y-3">
            <AlertTriangle className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-sm font-semibold text-red-700">
              Error fetching property catalog
            </p>
            <button
              onClick={() => refetch()}
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white"
            >
              Retry
            </button>
          </div>
        ) : (!data?.data || data.data.length === 0) ? (
          <div className="p-12 text-center space-y-3">
            <Building2 className="w-12 h-12 text-[#9B9490] mx-auto opacity-50" />
            <h3 className="font-serif-display text-lg text-[#1C1916]">
              No Properties Found
            </h3>
            <p className="text-xs text-[#5A5651] max-w-sm mx-auto">
              No catalog entries matched your search query or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Property & Code</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Listed Valuation</th>
                  <th className="py-3.5 px-4">Listing Status</th>
                  <th className="py-3.5 px-4">Assigned Broker</th>
                  <th className="py-3.5 px-4 text-right">Administrative Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC]">
                {data.data.map((property) => (
                  <tr
                    key={property.id}
                    className="hover:bg-[#FAF9F5]/70 transition-colors"
                  >
                    {/* Property info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-[#E8E4DC] relative">
                          {property.primaryMediaUrl || property.primaryMedia?.url ? (
                            <img
                              src={property.primaryMediaUrl || property.primaryMedia?.url}
                              alt={property.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#9B9490]">
                              <Building2 className="w-5 h-5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold text-[#0A6033] bg-[#0A6033]/5 px-1.5 py-0.5 rounded">
                              {property.propertyCode}
                            </span>
                            <span className="text-[10px] text-[#9B9490] uppercase font-bold">
                              {property.propertyType}
                            </span>
                          </div>
                          <div className="font-bold text-[#1C1916] truncate max-w-xs mt-0.5">
                            {property.title}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-3.5 px-4 text-[#5A5651]">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#9B9490]" />
                        <span>
                          {property.city}, {property.state}
                        </span>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4 font-bold text-[#1C1916]">
                      {formatCurrency(
                        property.listing?.price ?? property.activeListing?.price ?? 0,
                        property.listing?.currency ?? property.activeListing?.currency ?? "NGN"
                      )}
                    </td>

                    {/* Listing Status */}
                    <td className="py-3.5 px-4">
                      {getStatusBadge(
                        property.listing?.status ?? property.activeListing?.status
                      )}
                    </td>

                    {/* Assigned Agents */}
                    <td className="py-3.5 px-4">
                      {property.assignedAgents && property.assignedAgents.length > 0 ? (
                        <div className="space-y-0.5">
                          {property.assignedAgents.map((ag) => {
                            const agentName =
                              ag.name ||
                              (ag.agent
                                ? `${ag.agent.firstName} ${ag.agent.lastName}`
                                : "Field Broker");
                            return (
                              <div
                                key={ag.agentId || ag.id || agentName}
                                className="text-[11px] font-semibold text-[#1C1916] flex items-center gap-1"
                              >
                                <UserCheck className="w-3 h-3 text-[#0A6033]" />
                                <span>{agentName}</span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#9B9490] italic">
                          Unassigned
                        </span>
                      )}
                    </td>

                    {/* Action buttons */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenStatusModal(property)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] transition-all"
                          title="Change Listing Status"
                        >
                          Status
                        </button>
                        <button
                          onClick={() => handleOpenAgentModal(property)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] transition-all shadow-sm"
                          title="Assign Dedicated Broker"
                        >
                          Broker
                        </button>
                        <Link
                          href={`/properties/${property.id}`}
                          target="_blank"
                          className="p-1.5 text-[#5A5651] hover:text-[#0A6033] transition-colors"
                          title="View Public Listing"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Bar */}
        {data && (data.meta?.totalPages || data.totalPages || 1) > 1 && (
          <div className="p-4 bg-[#FAF9F5] border-t border-[#E8E4DC] flex items-center justify-between text-xs">
            <span className="text-[#5A5651]">
              Showing page{" "}
              <strong className="text-[#1C1916]">
                {data.meta?.page || data.page || 1}
              </strong>{" "}
              of{" "}
              <strong className="text-[#1C1916]">
                {data.meta?.totalPages || data.totalPages || 1}
              </strong>{" "}
              ({data.meta?.total ?? data.count ?? 0} properties)
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={(data.meta?.page || data.page || 1) <= 1}
                className="px-3 py-1 rounded-lg border border-[#E8E4DC] bg-white font-semibold disabled:opacity-50 hover:bg-[#FAF9F5] transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() =>
                  setPage((p) =>
                    Math.min(p + 1, data.meta?.totalPages || data.totalPages || 1)
                  )
                }
                disabled={
                  (data.meta?.page || data.page || 1) >=
                  (data.meta?.totalPages || data.totalPages || 1)
                }
                className="px-3 py-1 rounded-lg border border-[#E8E4DC] bg-white font-semibold disabled:opacity-50 hover:bg-[#FAF9F5] transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 4. UPDATE LISTING STATUS MODAL                           */}
      {/* ======================================================== */}
      {statusModalProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#C9A84C]/30 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#071F11] to-[#0A6033] p-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
                  Listing Governance
                </span>
                <h2 className="font-serif-display text-lg text-white">
                  Update Listing Status
                </h2>
              </div>
              <button
                onClick={() => setStatusModalProperty(null)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateStatusSubmit} className="p-5 space-y-4 text-xs">
              {feedback && (
                <div
                  className={`p-3 rounded-lg flex items-center gap-2 ${
                    feedback.type === "success"
                      ? "bg-emerald-50 text-[#0A6033] border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] space-y-0.5">
                <div className="font-bold text-[#1C1916]">
                  {statusModalProperty.title}
                </div>
                <div className="text-[11px] text-[#5A5651] font-mono">
                  {statusModalProperty.propertyCode} • {statusModalProperty.city},{" "}
                  {statusModalProperty.state}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1C1916]">
                  Commercial Listing Status
                </label>
                <CustomSelect
                  value={targetStatus}
                  onChange={(val) => setTargetStatus(val as ListingStatusType)}
                  options={LISTING_STATUS_OPTIONS}
                  className="w-full"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#1C1916]">
                  Governance Notes / Rejection Reason (Optional)
                </label>
                <textarea
                  rows={2}
                  value={statusReason}
                  onChange={(e) => setStatusReason(e.target.value)}
                  placeholder="Record reason for publication clearance or suspension..."
                  className="w-full p-2.5 rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] bg-[#FAF9F5]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#E8E4DC]">
                <button
                  type="button"
                  onClick={() => setStatusModalProperty(null)}
                  className="px-3.5 py-2 rounded-xl font-semibold text-[#5A5651] hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingStatus}
                  className="px-4 py-2 rounded-xl font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md disabled:opacity-50"
                >
                  {isUpdatingStatus ? "Updating..." : "Confirm Status"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. ASSIGN DEDICATED FIELD BROKER MODAL                   */}
      {/* ======================================================== */}
      {agentModalProperty && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#C9A84C]/30 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#071F11] to-[#0A6033] p-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
                  Broker Delegation Desk
                </span>
                <h2 className="font-serif-display text-lg text-white">
                  Field Broker Assignment
                </h2>
              </div>
              <button
                onClick={() => setAgentModalProperty(null)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              {feedback && (
                <div
                  className={`p-3 rounded-lg flex items-center gap-2 ${
                    feedback.type === "success"
                      ? "bg-emerald-50 text-[#0A6033] border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* Property Details */}
              <div className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC]">
                <div className="font-bold text-[#1C1916]">
                  {agentModalProperty.title}
                </div>
                <div className="text-[11px] text-[#5A5651] font-mono">
                  Code: {agentModalProperty.propertyCode} • Corridor:{" "}
                  {agentModalProperty.city}, {agentModalProperty.state}
                </div>
              </div>

              {/* Current Brokers */}
              <div className="space-y-2">
                <label className="font-bold text-[#1C1916] block uppercase text-[10px] tracking-wider text-[#5A5651]">
                  Currently Assigned Field Brokers
                </label>
                {(!agentModalProperty.assignedAgents ||
                  agentModalProperty.assignedAgents.length === 0) ? (
                  <p className="text-[#9B9490] italic p-3 rounded-lg bg-gray-50 border border-dashed border-gray-200 text-center">
                    No field brokers currently assigned to this property.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {agentModalProperty.assignedAgents.map((ag) => {
                      const agentName =
                        ag.name ||
                        (ag.agent
                          ? `${ag.agent.firstName} ${ag.agent.lastName}`
                          : "Field Broker");
                      const agentEmail = ag.email || ag.agent?.email || "";
                      const agentCode =
                        ag.agentCode ||
                        ag.agent?.agentProfile?.agentCode ||
                        "Verified Broker";
                      const agentIdToRemove =
                        ag.agentId || ag.agent?.id || ag.id || "";

                      return (
                        <div
                          key={ag.agentId || ag.id || agentName}
                          className="p-2.5 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-between"
                        >
                          <div>
                            <div className="font-bold text-[#1C1916]">
                              {agentName}
                            </div>
                            <div className="text-[10px] text-[#9B9490]">
                              {agentEmail ? `${agentEmail} • ` : ""}Code:{" "}
                              {agentCode}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveAgent(agentIdToRemove)}
                            disabled={isRemovingAgent || !agentIdToRemove}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Unassign Broker"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Assign New Broker Form */}
              <form onSubmit={handleAssignAgentSubmit} className="space-y-3 pt-3 border-t border-[#E8E4DC]">
                <label className="font-bold text-[#1C1916] block uppercase text-[10px] tracking-wider text-[#5A5651]">
                  Assign Additional Licensed Broker
                </label>
                <div className="space-y-2">
                  <CustomSelect
                    value={selectedAgentId}
                    onChange={(val) => setSelectedAgentId(val)}
                    placeholder="Select licensed broker from directory..."
                    options={
                      agentsData?.data?.map((ag) => ({
                        value: ag.id,
                        label: `${ag.firstName} ${ag.lastName} (${ag.agentProfile?.agencyName || ag.email})`,
                      })) || []
                    }
                    className="w-full"
                  />

                  <div className="space-y-1">
                    <span className="text-[#5A5651] font-medium block">
                      Assignment Notes / Corridor Instructions:
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. Lead broker for physical client inspections"
                      value={assignmentNotes}
                      onChange={(e) => setAssignmentNotes(e.target.value)}
                      className="w-full p-2 rounded-lg border border-[#E8E4DC] bg-white focus:outline-none focus:border-[#0A6033]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={isAssigningAgent || !selectedAgentId}
                    className="px-4 py-2 rounded-xl font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md disabled:opacity-50 flex items-center gap-1.5"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{isAssigningAgent ? "Assigning..." : "Assign to Property"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
