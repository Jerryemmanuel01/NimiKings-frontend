"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ClipboardList,
  ShieldCheck,
  Search,
  Filter,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  Calendar,
  Clock,
  Layers,
  ArrowRight,
  Eye,
  X,
  Copy,
  Check,
  ShieldAlert,
  Activity,
  Terminal,
  Globe,
  User,
  Shield,
} from "lucide-react";
import {
  useGetAdminAuditLogsQuery,
  useGetAdminAuditStatsQuery,
} from "@/lib/features/admin/adminApi";
import { AdminAuditLogDetail } from "@/types/admin";
import { CustomSelect } from "@/components/ui/CustomSelect";

const ACTION_OPTIONS = [
  { value: "ALL", label: "All Governance Actions" },
  { value: "USER_STATUS_UPDATE", label: "User Account Status Change" },
  { value: "USER_ROLES_UPDATE", label: "RBAC Role Reassignment" },
  { value: "STAFF_CREATED", label: "Staff / Broker Account Provisioned" },
  { value: "PROPERTY_STATUS_UPDATE", label: "Property Listing Status Change" },
  { value: "AGENT_ASSIGNED", label: "Field Broker Assigned to Parcel" },
  { value: "AGENT_REMOVED", label: "Field Broker Unassigned from Parcel" },
  { value: "KYC_REVIEWED", label: "Customer KYC Dossier Reviewed" },
  { value: "USER_LOGIN", label: "User Session Authenticated" },
];

const ENTITY_OPTIONS = [
  { value: "ALL", label: "All Entity Categories" },
  { value: "User", label: "Enterprise User Accounts" },
  { value: "Property", label: "Property Catalog" },
  { value: "PropertyListing", label: "Commercial Listings" },
  { value: "CustomerProfile", label: "KYC Compliance Profiles" },
  { value: "PropertyInspection", label: "Site Inspection Appointments" },
  { value: "Payment", label: "Financial Transactions" },
  { value: "SavedSearch", label: "Saved Searches" },
];

export default function AdminAuditLogsPage() {
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(15);
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [actionFilter, setActionFilter] = useState<string>("ALL");
  const [entityFilter, setEntityFilter] = useState<string>("ALL");

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(handler);
  }, [search]);

  const {
    data: logsData,
    isLoading: isLogsLoading,
    isFetching: isLogsFetching,
    isError: isLogsError,
    refetch: refetchLogs,
  } = useGetAdminAuditLogsQuery({
    page,
    limit,
    search: debouncedSearch || undefined,
    action: actionFilter !== "ALL" ? actionFilter : undefined,
    entityType: entityFilter !== "ALL" ? entityFilter : undefined,
  });

  const { data: statsData, refetch: refetchStats } =
    useGetAdminAuditStatsQuery();

  // Diff Modal state
  const [selectedLog, setSelectedLog] = useState<AdminAuditLogDetail | null>(null);
  const [copiedDiff, setCopiedDiff] = useState<boolean>(false);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLog(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const getActionBadge = (action: string) => {
    if (action.includes("CREATE") || action.includes("ASSIGN")) {
      return (
        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-[#0A6033]">
          {action}
        </span>
      );
    }
    if (action.includes("DELETE") || action.includes("REJECT") || action.includes("SUSPEND")) {
      return (
        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-800">
          {action}
        </span>
      );
    }
    if (action.includes("UPDATE") || action.includes("REVIEW")) {
      return (
        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
          {action}
        </span>
      );
    }
    return (
      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
        {action}
      </span>
    );
  };

  const handleCopyJson = (content: any) => {
    navigator.clipboard.writeText(JSON.stringify(content, null, 2));
    setCopiedDiff(true);
    setTimeout(() => setCopiedDiff(false), 2000);
  };

  const totalPages = logsData?.meta?.totalPages || logsData?.totalPages || 1;
  const currentPage = logsData?.meta?.page || logsData?.page || 1;
  const totalCount = logsData?.meta?.total ?? logsData?.count ?? 0;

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
            <span className="text-[#0A6033] font-semibold">Security & Audit</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916]">
            System Audit Trail & Security Telemetry
          </h1>
          <p className="text-xs text-[#5A5651] mt-0.5">
            Immutable forensic record of administrative operations, statutory clearances, role elevations, and platform access logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              refetchLogs();
              refetchStats();
            }}
            disabled={isLogsFetching}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] transition-all shadow-sm"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#0A6033] ${isLogsFetching ? "animate-spin" : ""}`}
            />
            <span>Sync Audit Logs</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. TELEMETRY STATS GRID                                  */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Logs */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-[#5A5651]">
              Total Recorded Events
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center">
              <ClipboardList className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916]">
            {statsData?.totalLogs?.toLocaleString() || totalCount || 0}
          </div>
          <div className="text-[10px] text-[#9B9490] mt-1">
            Forensic compliance trail
          </div>
        </div>

        {/* Events Today */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-[#5A5651]">
              Recorded Today
            </span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916]">
            {statsData?.eventsToday?.toLocaleString() || 0}
          </div>
          <div className="text-[10px] text-[#0A6033] mt-1 font-semibold">
            Active session activity
          </div>
        </div>

        {/* Events This Week */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-[#5A5651]">
              Events This Week
            </span>
            <div className="w-7 h-7 rounded-lg bg-[#C9A84C]/15 text-[#C9A84C] flex items-center justify-center">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916]">
            {statsData?.eventsThisWeek?.toLocaleString() || 0}
          </div>
          <div className="text-[10px] text-[#9B9490] mt-1">
            Rolling 7-day volume
          </div>
        </div>

        {/* Critical Security Events */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold text-[#5A5651]">
              Critical Security Audits
            </span>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <ShieldAlert className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916]">
            {statsData?.criticalEventsCount?.toLocaleString() || 0}
          </div>
          <div className="text-[10px] text-amber-700 mt-1 font-semibold">
            Privilege & access actions
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. FILTER & SEARCH BAR                                   */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {/* Keyword Search */}
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by actor name, email, IP address, or entity ID..."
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

          {/* Action Filter */}
          <div>
            <CustomSelect
              compact
              value={actionFilter}
              onChange={(val) => {
                setActionFilter(val);
                setPage(1);
              }}
              options={ACTION_OPTIONS}
              className="w-full"
            />
          </div>

          {/* Entity Filter */}
          <div>
            <CustomSelect
              compact
              value={entityFilter}
              onChange={(val) => {
                setEntityFilter(val);
                setPage(1);
              }}
              options={ENTITY_OPTIONS}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. AUDIT LOG TABLE                                       */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
        {isLogsLoading ? (
          <div className="p-12 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#0A6033] animate-spin mx-auto" />
            <p className="text-xs text-[#5A5651]">Loading audit telemetry log...</p>
          </div>
        ) : isLogsError ? (
          <div className="p-12 text-center space-y-3">
            <AlertTriangle className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-sm font-semibold text-red-700">
              Error fetching audit trail records
            </p>
            <button
              onClick={() => refetchLogs()}
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white"
            >
              Retry
            </button>
          </div>
        ) : (!logsData?.data || logsData.data.length === 0) ? (
          <div className="p-12 text-center space-y-3">
            <ClipboardList className="w-12 h-12 text-[#9B9490] mx-auto opacity-50" />
            <h3 className="font-serif-display text-lg text-[#1C1916]">
              No Audit Records Found
            </h3>
            <p className="text-xs text-[#5A5651] max-w-sm mx-auto">
              No recorded system events matched your search query or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Timestamp</th>
                  <th className="py-3.5 px-4">Actor</th>
                  <th className="py-3.5 px-4">Action</th>
                  <th className="py-3.5 px-4">Target Entity</th>
                  <th className="py-3.5 px-4">Origin IP</th>
                  <th className="py-3.5 px-4 text-right">Payload Diff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC]">
                {logsData.data.map((log) => {
                  const actorName =
                    log.actor?.name ||
                    (log.user ? `${log.user.firstName} ${log.user.lastName}` : "System / Automated");
                  const actorEmail = log.actor?.email || log.user?.email || "";

                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-[#FAF9F5]/70 transition-colors"
                    >
                      {/* Timestamp */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#5A5651] whitespace-nowrap">
                        {formatDate(log.createdAt)}
                      </td>

                      {/* Actor */}
                      <td className="py-3.5 px-4">
                        <div>
                          <div className="font-bold text-[#1C1916]">{actorName}</div>
                          {actorEmail && (
                            <div className="text-[10px] text-[#9B9490] font-mono truncate max-w-[180px]">
                              {actorEmail}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4">{getActionBadge(log.action)}</td>

                      {/* Target Entity */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FAF9F5] border border-[#E8E4DC] text-[#1C1916]">
                            {log.entityType}
                          </span>
                          {log.entityId && (
                            <span className="font-mono text-[10px] text-[#9B9490] truncate max-w-[100px]">
                              {log.entityId}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Origin IP */}
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#5A5651]">
                        {log.ipAddress || "127.0.0.1"}
                      </td>

                      {/* Diff button */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => setSelectedLog(log)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] hover:bg-white transition-all"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#0A6033]" />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Bar */}
        {logsData && totalPages > 1 && (
          <div className="p-4 bg-[#FAF9F5] border-t border-[#E8E4DC] flex items-center justify-between text-xs">
            <span className="text-[#5A5651]">
              Showing page <strong className="text-[#1C1916]">{currentPage}</strong> of{" "}
              <strong className="text-[#1C1916]">{totalPages}</strong> (
              {totalCount} audit events)
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage <= 1}
                className="px-3 py-1 rounded-lg border border-[#E8E4DC] bg-white font-semibold disabled:opacity-50 hover:bg-[#FAF9F5] transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage >= totalPages}
                className="px-3 py-1 rounded-lg border border-[#E8E4DC] bg-white font-semibold disabled:opacity-50 hover:bg-[#FAF9F5] transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 5. AUDIT PAYLOAD DIFF MODAL                              */}
      {/* ======================================================== */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#C9A84C]/30 my-8 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#071F11] to-[#0A6033] p-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
                  Forensic Telemetry Inspector
                </span>
                <h2 className="font-serif-display text-lg text-white">
                  Audit Event Payload Details
                </h2>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 text-xs flex-1">
              {/* Event Metadata Banner */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC]">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#9B9490] block">
                    Action
                  </span>
                  <div className="mt-0.5">{getActionBadge(selectedLog.action)}</div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[#9B9490] block">
                    Target Entity
                  </span>
                  <div className="font-bold text-[#1C1916] mt-0.5">
                    {selectedLog.entityType}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[#9B9490] block">
                    Actor
                  </span>
                  <div className="font-bold text-[#1C1916] truncate mt-0.5">
                    {selectedLog.actor?.name ||
                      (selectedLog.user
                        ? `${selectedLog.user.firstName} ${selectedLog.user.lastName}`
                        : "System")}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[#9B9490] block">
                    Origin IP
                  </span>
                  <div className="font-mono text-[#5A5651] mt-0.5">
                    {selectedLog.ipAddress || "127.0.0.1"}
                  </div>
                </div>
              </div>

              {/* JSON Diff Viewers */}
              <div className="space-y-3">
                {/* Previous Values */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1C1916] uppercase text-[10px] tracking-wider text-[#5A5651]">
                      Previous State (Before Action)
                    </span>
                    {(selectedLog.oldValues || selectedLog.previousValues) && (
                      <button
                        onClick={() =>
                          handleCopyJson(selectedLog.oldValues || selectedLog.previousValues)
                        }
                        className="text-[11px] font-semibold text-[#0A6033] hover:underline flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>Copy JSON</span>
                      </button>
                    )}
                  </div>
                  <pre className="p-3.5 rounded-xl bg-[#071F11] text-[#C9A84C] font-mono text-[11px] overflow-x-auto max-h-48 border border-black/30">
                    {selectedLog.oldValues || selectedLog.previousValues
                      ? JSON.stringify(
                          selectedLog.oldValues || selectedLog.previousValues,
                          null,
                          2
                        )
                      : "// No prior record (Initial entity creation or session event)"}
                  </pre>
                </div>

                {/* New Values */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#1C1916] uppercase text-[10px] tracking-wider text-[#5A5651]">
                      New State / Payload (After Action)
                    </span>
                    {selectedLog.newValues && (
                      <button
                        onClick={() => handleCopyJson(selectedLog.newValues)}
                        className="text-[11px] font-semibold text-[#0A6033] hover:underline flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>Copy JSON</span>
                      </button>
                    )}
                  </div>
                  <pre className="p-3.5 rounded-xl bg-[#071F11] text-emerald-400 font-mono text-[11px] overflow-x-auto max-h-48 border border-black/30">
                    {selectedLog.newValues
                      ? JSON.stringify(selectedLog.newValues, null, 2)
                      : "// No mutated payload recorded"}
                  </pre>
                </div>
              </div>

              {selectedLog.userAgent && (
                <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-[10px] text-[#9B9490] font-mono break-all">
                  Client Agent: {selectedLog.userAgent}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#FAF9F5] border-t border-[#E8E4DC] flex justify-end">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#0A6033] text-white hover:bg-[#147A43]"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
