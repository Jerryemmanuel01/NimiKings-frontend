"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Eye,
  CalendarCheck,
  Users,
  Bookmark,
  Star,
  X,
  FileText,
  BadgeCheck,
  Maximize2,
  Sparkles,
  PlusCircle,
} from "lucide-react";
import {
  useGetAgentPropertiesQuery,
  useGetAgentPropertyStatsQuery,
} from "@/lib/features/agent/agentApi";
import { AgentPropertyItem } from "@/types/agent";

export default function AgentListingsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("ALL");
  const [status, setStatus] = useState("ALL");

  // Selected property for Deep Stats Modal
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  const {
    data: propertiesData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetAgentPropertiesQuery({
    page,
    limit: 10,
    search: search.trim() || undefined,
    propertyType: propertyType !== "ALL" ? propertyType : undefined,
    status: status !== "ALL" ? status : undefined,
  });

  const {
    data: propertyStats,
    isLoading: isStatsLoading,
  } = useGetAgentPropertyStatsQuery(selectedPropertyId!, {
    skip: !selectedPropertyId,
  });

  const formatPrice = (price: number | string | null | undefined) => {
    if (!price) return "Price on Application";
    const numeric = typeof price === "string" ? parseFloat(price) : price;
    if (isNaN(numeric)) return "Price on Application";
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(numeric);
  };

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

  return (
    <div className="space-y-6 pb-12">
      {/* ======================================================== */}
      {/* 1. HEADER & HERO                                         */}
      {/* ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A6033]/10 text-[#0A6033] text-xs font-bold uppercase tracking-wider mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Cadastral Inventory Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            Assigned Land Parcels & Inventory
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Review all corridor parcels assigned to your broker desk, monitor cadastral verification, and evaluate client engagement.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Link
            href="/dashboard/agent/listings/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-[#C9A84C]" />
            <span>Onboard New Parcel</span>
          </Link>

          <Link
            href="/properties"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-white border border-[#E2D9CC] text-[#1C1916] hover:bg-[#FAF8F5] transition shadow-sm"
          >
            <ExternalLink className="w-4 h-4 text-[#8C8275]" />
            <span>Browse Catalog</span>
          </Link>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. SEARCH & FILTER TOOLBAR                               */}
      {/* ======================================================== */}
      <div className="bg-white rounded-xl p-4 border border-[#E2D9CC] shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8275]" />
          <input
            type="text"
            placeholder="Search title, parcel code, city..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033] focus:ring-1 focus:ring-[#0A6033] transition"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Property Type */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[#8C8275] font-semibold text-[11px] uppercase">Type:</span>
            <select
              value={propertyType}
              onChange={(e) => {
                setPropertyType(e.target.value);
                setPage(1);
              }}
              className="py-2 px-3 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
            >
              <option value="ALL">All Types</option>
              <option value="LAND">Land Parcels</option>
              <option value="RESIDENTIAL">Residential</option>
              <option value="COMMERCIAL">Commercial</option>
              <option value="AGRICULTURAL">Agricultural</option>
              <option value="INDUSTRIAL">Industrial</option>
            </select>
          </div>

          {/* Listing Status */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[#8C8275] font-semibold text-[11px] uppercase">Status:</span>
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="py-2 px-3 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
            >
              <option value="ALL">All Statuses</option>
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
              <option value="SOLD">Sold</option>
              <option value="RENTED">Rented</option>
            </select>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. PARCEL LISTINGS TABLE & CARDS                         */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-[#E2D9CC]/40 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="text-sm font-semibold text-[#1C1916]">Failed to Load Assigned Inventory</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition"
          >
            Retry
          </button>
        </div>
      ) : propertiesData?.data.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
          <Building2 className="w-10 h-10 text-[#8C8275] mx-auto opacity-50" />
          <h3 className="text-base font-serif-display font-bold text-[#1C1916]">
            No Land Parcels Match Your Filter
          </h3>
          <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
            Try adjusting your search query, or clear your filters to view all assigned parcels.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setPropertyType("ALL");
              setStatus("ALL");
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-[#E2D9CC] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F5] border-b border-[#E2D9CC] text-[#8C8275] uppercase text-[10px] font-bold tracking-wider">
                    <th className="py-3.5 px-4">Parcel / Property</th>
                    <th className="py-3.5 px-4">Cadastral Status</th>
                    <th className="py-3.5 px-4">Listing Valuation</th>
                    <th className="py-3.5 px-4">Size (SQM)</th>
                    <th className="py-3.5 px-4">Engagement (CRM)</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2D9CC]/60 text-[#1C1916]">
                  {propertiesData?.data.map((prop: AgentPropertyItem) => (
                    <tr
                      key={prop.id}
                      className="hover:bg-[#FAF8F5]/80 transition group"
                    >
                      {/* Parcel info */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-[#E2D9CC]/30 shrink-0 border border-[#E2D9CC]/60">
                            {prop.primaryMedia?.url ? (
                              <Image
                                src={prop.primaryMedia.url}
                                alt={prop.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#8C8275]">
                                <Building2 className="w-5 h-5 opacity-40" />
                              </div>
                            )}
                          </div>
                          <div className="space-y-0.5 max-w-xs">
                            <span className="text-[10px] font-mono text-[#8C8275] block">
                              {prop.propertyCode}
                            </span>
                            <span className="font-serif-display font-bold text-xs text-[#1C1916] line-clamp-1 group-hover:text-[#0A6033] transition">
                              {prop.title}
                            </span>
                            <p className="text-[11px] text-[#5C554B] flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#C9A84C] shrink-0" />
                              <span className="truncate">{prop.city}, {prop.state}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Cadastral Verification */}
                      <td className="py-3.5 px-4">
                        <div className="space-y-1">
                          {prop.verification?.status === "VERIFIED" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              Verified
                            </span>
                          ) : prop.verification?.status === "IN_REVIEW" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                              In Review
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[10px] font-bold">
                              Not Submitted
                            </span>
                          )}

                          <span className="block text-[10px] text-[#8C8275] uppercase">
                            {prop.assignmentType === "CREATOR"
                              ? "Self Listed"
                              : "Assigned Broker"}
                          </span>
                        </div>
                      </td>

                      {/* Valuation */}
                      <td className="py-3.5 px-4">
                        <div>
                          <span className="font-serif-display font-bold text-xs text-[#0A6033]">
                            {formatPrice(prop.primaryListing?.price)}
                          </span>
                          <span className="block text-[10px] text-[#8C8275]">
                            {prop.primaryListing?.status || "UNLISTED"}
                          </span>
                        </div>
                      </td>

                      {/* Land Size */}
                      <td className="py-3.5 px-4 font-mono text-xs text-[#5C554B]">
                        {prop.landSize ? (
                          <span>
                            {prop.landSize.toLocaleString()} {prop.landSizeUnit || "SQM"}
                          </span>
                        ) : (
                          <span className="text-[#8C8275]">N/A</span>
                        )}
                      </td>

                      {/* Engagement Metrics */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3 text-xs">
                          <span
                            title="Active Enquiries"
                            className="flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded"
                          >
                            <Users className="w-3 h-3" />
                            <span className="font-bold">{prop.metrics.totalEnquiries}</span>
                          </span>
                          <span
                            title="Total Site Inspections"
                            className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded"
                          >
                            <CalendarCheck className="w-3 h-3" />
                            <span className="font-bold">{prop.metrics.totalInspections}</span>
                          </span>
                          <span
                            title="Wishlist Saves"
                            className="flex items-center gap-1 text-[#8C8275]"
                          >
                            <Bookmark className="w-3 h-3" />
                            <span>{prop.metrics.wishlistSaves}</span>
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => setSelectedPropertyId(prop.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033]/10 text-[#0A6033] hover:bg-[#0A6033] hover:text-white transition flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Deep Stats</span>
                          </button>
                          <Link
                            href={`/properties/${prop.id}`}
                            target="_blank"
                            className="p-1.5 rounded-lg text-[#8C8275] hover:text-[#1C1916] hover:bg-[#E2D9CC]/30 transition"
                            title="View Public Page"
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

            {/* Pagination footer */}
            {propertiesData?.meta && propertiesData.meta.totalPages > 1 && (
              <div className="p-4 border-t border-[#E2D9CC] flex items-center justify-between text-xs text-[#5C554B] bg-[#FAF8F5]">
                <span>
                  Showing page {propertiesData.meta.page} of {propertiesData.meta.totalPages} ({propertiesData.meta.total} parcels)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    disabled={!propertiesData.meta.hasPreviousPage}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-white transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled={!propertiesData.meta.hasNextPage}
                    onClick={() => setPage((p) => p + 1)}
                    className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-white transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. DEEP STATS & LEADS DRAWER / MODAL                     */}
      {/* ======================================================== */}
      {selectedPropertyId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E2D9CC] space-y-6 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#E2D9CC]">
              <div>
                <span className="text-xs font-mono text-[#0A6033] font-bold">
                  {propertyStats?.property?.propertyCode || "PARCEL DOSSIER"}
                </span>
                <h2 className="text-xl font-serif-display font-bold text-[#1C1916]">
                  {propertyStats?.property?.title || "Loading Parcel Telemetry..."}
                </h2>
                <p className="text-xs text-[#5C554B] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>
                    {propertyStats?.property?.address}, {propertyStats?.property?.city}, {propertyStats?.property?.state}
                  </span>
                </p>
              </div>

              <button
                onClick={() => setSelectedPropertyId(null)}
                className="p-2 rounded-full hover:bg-[#FAF8F5] text-[#8C8275] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isStatsLoading ? (
              <div className="space-y-4 py-8 animate-pulse">
                <div className="h-20 bg-[#E2D9CC]/40 rounded-xl" />
                <div className="h-40 bg-[#E2D9CC]/30 rounded-xl" />
              </div>
            ) : propertyStats ? (
              <div className="space-y-6">
                {/* 1. KPIs Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E2D9CC] text-center">
                    <p className="text-[10px] text-[#8C8275] uppercase font-bold">Total Enquiries</p>
                    <p className="text-xl font-serif-display font-bold text-[#1C1916]">
                      {propertyStats.metrics.totalEnquiries}
                    </p>
                  </div>
                  <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E2D9CC] text-center">
                    <p className="text-[10px] text-[#8C8275] uppercase font-bold">Site Visits</p>
                    <p className="text-xl font-serif-display font-bold text-emerald-700">
                      {propertyStats.metrics.totalInspections}
                    </p>
                  </div>
                  <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E2D9CC] text-center">
                    <p className="text-[10px] text-[#8C8275] uppercase font-bold">Wishlist Saves</p>
                    <p className="text-xl font-serif-display font-bold text-[#1C1916]">
                      {propertyStats.metrics.wishlistSaves}
                    </p>
                  </div>
                  <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#E2D9CC] text-center">
                    <p className="text-[10px] text-[#8C8275] uppercase font-bold">Customer Rating</p>
                    <p className="text-xl font-serif-display font-bold text-[#C9A84C] flex items-center justify-center gap-1">
                      <Star className="w-4 h-4 fill-[#C9A84C]" />
                      <span>{propertyStats.metrics.averageCustomerRating?.toFixed(1) || "5.0"}</span>
                    </p>
                  </div>
                </div>

                {/* 2. Recent Enquiries for this Property */}
                <div className="space-y-3">
                  <h3 className="text-sm font-serif-display font-bold text-[#1C1916] flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-600" />
                    <span>Recent Buyer Enquiries for this Parcel</span>
                  </h3>
                  {propertyStats.leads.length === 0 ? (
                    <p className="text-xs text-[#8C8275] italic bg-[#FAF8F5] p-3 rounded-lg">
                      No customer enquiries logged for this property yet.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {propertyStats.leads.map((l) => (
                        <div
                          key={l.id}
                          className="p-3 rounded-xl border border-[#E2D9CC] bg-white flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-[#1C1916]">{l.customer.name}</span>
                              <span className="text-[10px] font-mono text-[#8C8275]">
                                {formatDate(l.createdAt)}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-bold uppercase">
                                {l.status}
                              </span>
                            </div>
                            <p className="text-[#5C554B] italic">&ldquo;{l.message}&rdquo;</p>
                            {l.agentNotes && (
                              <p className="text-[11px] text-[#0A6033] font-medium">
                                Follow-up Note: {l.agentNotes}
                              </p>
                            )}
                          </div>
                          {l.customer.phone && (
                            <a
                              href={`tel:${l.customer.phone}`}
                              className="px-2.5 py-1 rounded bg-[#0A6033]/10 text-[#0A6033] hover:bg-[#0A6033] hover:text-white transition font-semibold text-[11px] shrink-0"
                            >
                              Call Buyer
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Upcoming Scheduled Site Visits */}
                <div className="space-y-3">
                  <h3 className="text-sm font-serif-display font-bold text-[#1C1916] flex items-center gap-2">
                    <CalendarCheck className="w-4 h-4 text-emerald-700" />
                    <span>Upcoming Scheduled Site Inspections</span>
                  </h3>
                  {propertyStats.upcomingVisits.length === 0 ? (
                    <p className="text-xs text-[#8C8275] italic bg-[#FAF8F5] p-3 rounded-lg">
                      No upcoming site inspections booked for this parcel.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {propertyStats.upcomingVisits.map((v) => (
                        <div
                          key={v.id}
                          className="p-3 rounded-xl border border-[#E2D9CC] bg-emerald-50/40 flex items-center justify-between text-xs"
                        >
                          <div>
                            <p className="font-bold text-[#1C1916]">{v.customer.name}</p>
                            <p className="text-[11px] text-[#5C554B]">
                              Scheduled: {formatDate(v.scheduledAt)} • Status: {v.status}
                            </p>
                          </div>
                          <Link
                            href="/dashboard/agent/inspections"
                            className="text-xs font-bold text-[#0A6033] hover:underline"
                          >
                            View Queue →
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : null}

            {/* Modal Footer */}
            <div className="pt-4 border-t border-[#E2D9CC] flex justify-end">
              <button
                onClick={() => setSelectedPropertyId(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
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

