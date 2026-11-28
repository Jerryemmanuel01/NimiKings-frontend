"use client";

import React from "react";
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
  Search,
  ExternalLink,
  ClipboardList,
  RefreshCw,
  ArrowRight,
  TrendingUp,
  Landmark,
  UserCheck,
  Clock,
  Layers,
  Award,
  ChevronRight,
  DollarSign,
  AlertOctagon,
} from "lucide-react";
import { useGetAdminDashboardQuery } from "@/lib/features/admin/adminApi";
import { useAuthSession } from "@/hooks/useAuthSession";

export default function AdminDashboardPage() {
  const { user } = useAuthSession();
  const { data, isLoading, isFetching, isError, refetch } =
    useGetAdminDashboardQuery();

  const formatCurrency = (amount: number | string, currency = "NGN") => {
    const val = typeof amount === "string" ? parseFloat(amount) : amount;
    if (isNaN(val)) return `₦0.00`;
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: currency || "NGN",
      maximumFractionDigits: 0,
    }).format(val);
  };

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
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-44 bg-gradient-to-r from-[#071F11] to-[#0A6033] rounded-2xl p-6 sm:p-8" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-white border border-[#E8E4DC] rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64 bg-white border border-[#E8E4DC] rounded-xl" />
          <div className="h-64 bg-white border border-[#E8E4DC] rounded-xl" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-red-600 mx-auto" />
        <h2 className="font-serif-display text-xl text-red-900 font-bold">
          Unable to Load Executive Command Center
        </h2>
        <p className="text-sm text-red-700 max-w-md mx-auto">
          We encountered an authorization or network error while fetching real-time administrative telemetry.
        </p>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#147A43] transition-all shadow-md"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry Connection</span>
        </button>
      </div>
    );
  }

  const {
    summary,
    users,
    properties,
    verifications,
    inspections,
    kyc,
    urgentActionItems,
    recentActivityFeed,
  } = data;

  const pendingKycCount = urgentActionItems?.pendingKyc?.count || 0;
  const pendingListingCount = urgentActionItems?.pendingListingApprovals?.count || 0;
  const pendingKycItems = urgentActionItems?.pendingKyc?.items || [];
  const pendingListingItems = urgentActionItems?.pendingListingApprovals?.items || [];

  return (
    <div className="space-y-8">
      {/* ======================================================== */}
      {/* 1. HERO EXECUTIVE BANNER                                 */}
      {/* ======================================================== */}
      <div className="bg-gradient-to-r from-[#071F11] via-[#0A6033] to-[#0A6033] rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-[#C9A84C]/30">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Executive Command & Statutory Directorate</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-white mb-2 leading-tight">
            Institutional Governance Console
          </h1>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans mb-6">
            Real-time administrative telemetry, client KYC compliance verification, property listing governance, and enterprise transaction oversight across Nigeria&apos;s prime growth corridors.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/admin/kyc"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition-all shadow-md active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Review KYC Queue ({pendingKycCount})</span>
            </Link>

            <Link
              href="/dashboard/admin/properties"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all active:scale-95"
            >
              <Building2 className="w-4 h-4 text-[#C9A84C]" />
              <span>Listing Catalog ({pendingListingCount} Pending)</span>
            </Link>

            <Link
              href="/dashboard/admin/users"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all active:scale-95"
            >
              <Users className="w-4 h-4 text-[#C9A84C]" />
              <span>User Directory</span>
            </Link>

            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-black/20 hover:bg-black/30 text-white/80 border border-white/10 transition-all ml-auto"
              title="Refresh live metrics"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isFetching ? "animate-spin text-[#C9A84C]" : ""}`}
              />
              <span className="hidden sm:inline">Sync Live</span>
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
        {/* Total Users */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm hover:border-[#0A6033]/50 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#5A5651]">
              Enterprise Users
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916] mb-1">
            {summary?.totalUsers?.toLocaleString() || 0}
          </div>
          <div className="text-[11px] text-[#9B9490] flex items-center gap-1">
            <span className="text-[#0A6033] font-semibold">
              {users?.byStatus?.ACTIVE || 0} Active
            </span>
            <span>•</span>
            <span>{users?.byRole?.AGENT || 0} Brokers</span>
          </div>
        </div>

        {/* Active Properties */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm hover:border-[#0A6033]/50 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#5A5651]">
              Property Catalog
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/15 text-[#C9A84C] flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916] mb-1">
            {summary?.totalProperties?.toLocaleString() || 0}
          </div>
          <div className="text-[11px] text-[#9B9490] flex items-center gap-1">
            <span className="text-[#0A6033] font-semibold">
              {properties?.byListingStatus?.PUBLISHED || 0} Published
            </span>
            <span>•</span>
            <span className="text-amber-600 font-semibold">
              {properties?.byListingStatus?.PENDING_APPROVAL || 0} Review
            </span>
          </div>
        </div>

        {/* Gross Capital Volume */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm hover:border-[#0A6033]/50 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#5A5651]">
              Settled Capital Volume
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916] mb-1 truncate">
            {formatCurrency(summary?.totalRevenue || 0, summary?.currency)}
          </div>
          <div className="text-[11px] text-[#9B9490] flex items-center gap-1">
            <span className="text-[#0A6033] font-semibold">
              {summary?.totalTransactions || 0} Settlements
            </span>
          </div>
        </div>

        {/* KYC Compliance Rate */}
        <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm hover:border-[#0A6033]/50 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-[#5A5651]">
              Compliance & KYC
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif-display text-2xl text-[#1C1916] mb-1">
            {kyc?.byStatus?.VERIFIED || 0} Verified
          </div>
          <div className="text-[11px] text-[#9B9490] flex items-center gap-1">
            <span className="text-amber-600 font-semibold">
              {kyc?.pendingReviewCount || 0} Pending Review
            </span>
            <span>•</span>
            <span className="text-red-600">{kyc?.byStatus?.REJECTED || 0} Rejected</span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. URGENT ACTION ATTENTION CENTER                        */}
      {/* ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-amber-600" />
              <h2 className="font-serif-display text-xl text-[#1C1916]">
                Urgent Attention Center
              </h2>
            </div>
            <p className="text-xs text-[#5A5651]">
              Items requiring immediate compliance clearance, administrative authorization, or safety audits.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Pending KYC Reviews */}
          <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                  {pendingKycCount}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#1C1916] uppercase tracking-wider">
                    Customer KYC Verifications
                  </h3>
                  <span className="text-[10px] text-[#9B9490]">Awaiting statutory review</span>
                </div>
              </div>
              <Link
                href="/dashboard/admin/kyc"
                className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {pendingKycItems.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#9B9490] flex flex-col items-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-[#0A6033]/50" />
                <span>All customer KYC submissions have been verified.</span>
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingKycItems.slice(0, 3).map((item) => (
                  <div
                    key={item.customerId}
                    className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="font-bold text-[#1C1916] truncate">
                        {item.fullName}
                      </div>
                      <div className="text-[11px] text-[#5A5651] flex items-center gap-2">
                        <span className="font-mono uppercase text-[#0A6033]">
                          {item.idType}
                        </span>
                        <span>•</span>
                        <span className="text-[#9B9490]">{formatDate(item.submittedAt)}</span>
                      </div>
                    </div>
                    <Link
                      href="/dashboard/admin/kyc"
                      className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] transition-all shadow-sm"
                    >
                      Review
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Card 2: Pending Listing Approvals */}
          <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                  {pendingListingCount}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#1C1916] uppercase tracking-wider">
                    Property Listing Approvals
                  </h3>
                  <span className="text-[10px] text-[#9B9490]">Awaiting publication clearance</span>
                </div>
              </div>
              <Link
                href="/dashboard/admin/properties"
                className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {pendingListingItems.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#9B9490] flex flex-col items-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-[#0A6033]/50" />
                <span>No property listings currently awaiting publication clearance.</span>
              </div>
            ) : (
              <div className="space-y-2.5">
                {pendingListingItems.slice(0, 3).map((item) => (
                  <div
                    key={item.propertyId}
                    className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="font-bold text-[#1C1916] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#5A5651] flex items-center gap-2">
                        <span className="font-mono text-[#0A6033]">
                          {item.propertyCode}
                        </span>
                        <span>•</span>
                        <span className="text-[#9B9490]">
                          {item.city}, {item.state}
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-[#1C1916]">
                          {formatCurrency(item.price, item.currency)}
                        </span>
                      </div>
                    </div>
                    <Link
                      href="/dashboard/admin/properties"
                      className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition-all shadow-sm"
                    >
                      Authorize
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. EXECUTIVE MODULE DIRECTORY (SUBPAGE JUMP)              */}
      {/* ======================================================== */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif-display text-xl text-[#1C1916]">
            Governance & Administrative Directorates
          </h2>
          <p className="text-xs text-[#5A5651]">
            Direct access to specialized institutional management consoles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Module 1: KYC */}
          <Link
            href="/dashboard/admin/kyc"
            className="group bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-xl p-5 shadow-sm transition-all hover:shadow-md flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0A6033]/10 text-[#0A6033] group-hover:bg-[#0A6033] group-hover:text-white transition-colors flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition-colors">
                  Compliance & KYC Queue
                </h3>
                <p className="text-xs text-[#5A5651] mt-1 leading-relaxed">
                  Review customer passports, NINs, proof of address, and dispatch formal clearances.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs font-bold text-[#0A6033]">
              <span>Open Queue</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Module 2: Property Catalog */}
          <Link
            href="/dashboard/admin/properties"
            className="group bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-xl p-5 shadow-sm transition-all hover:shadow-md flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/15 text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-[#1C1916] transition-colors flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition-colors">
                  Property Catalog Governance
                </h3>
                <p className="text-xs text-[#5A5651] mt-1 leading-relaxed">
                  Listing status approvals, field broker assignment, and cadastral title verification.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs font-bold text-[#0A6033]">
              <span>Manage Catalog</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Module 3: Users & Staff */}
          <Link
            href="/dashboard/admin/users"
            className="group bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-xl p-5 shadow-sm transition-all hover:shadow-md flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0A6033]/10 text-[#0A6033] group-hover:bg-[#0A6033] group-hover:text-white transition-colors flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition-colors">
                  Enterprise User Directory
                </h3>
                <p className="text-xs text-[#5A5651] mt-1 leading-relaxed">
                  Provision institutional staff, onboard verified brokers, and control RBAC permissions.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs font-bold text-[#0A6033]">
              <span>Manage Directory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Module 4: Audit Trail */}
          <Link
            href="/dashboard/admin/audit-logs"
            className="group bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-xl p-5 shadow-sm transition-all hover:shadow-md flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0A6033]/10 text-[#0A6033] group-hover:bg-[#0A6033] group-hover:text-white transition-colors flex items-center justify-center">
                <ClipboardList className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition-colors">
                  System Audit Trail
                </h3>
                <p className="text-xs text-[#5A5651] mt-1 leading-relaxed">
                  Immutable forensic audit log, user privilege changes, IP records, and JSON diffs.
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex items-center justify-between text-xs font-bold text-[#0A6033]">
              <span>View Audit Trail</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. LIVE ACTIVITY & AUDIT TELEMETRY STREAM                */}
      {/* ======================================================== */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif-display text-xl text-[#1C1916]">
              Real-Time Platform Telemetry
            </h2>
            <p className="text-xs text-[#5A5651]">
              Live stream of recent security audits, governance actions, and financial settlements.
            </p>
          </div>
          <Link
            href="/dashboard/admin/audit-logs"
            className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
          >
            <span>Full Audit Trail</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Audit Feed */}
          <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-[#0A6033]" />
                <h3 className="text-xs font-bold text-[#1C1916] uppercase tracking-wider">
                  Governance & Security Audits
                </h3>
              </div>
              <span className="text-[10px] text-[#9B9490] font-mono">
                {recentActivityFeed?.recentAuditLogs?.length || 0} events
              </span>
            </div>

            {(!recentActivityFeed?.recentAuditLogs ||
              recentActivityFeed.recentAuditLogs.length === 0) ? (
              <div className="py-8 text-center text-xs text-[#9B9490]">
                No recent security audit events recorded.
              </div>
            ) : (
              <div className="divide-y divide-[#E8E4DC]">
                {recentActivityFeed.recentAuditLogs.slice(0, 5).map((log) => (
                  <div key={log.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#1C1916] text-[11px] font-mono">
                          {log.action}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#FAF9F5] border border-[#E8E4DC] text-[#5A5651] uppercase font-bold">
                          {log.entityType}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#9B9490] font-mono shrink-0">
                        {formatDate(log.createdAt)}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#5A5651] flex items-center justify-between">
                      <span>
                        Actor:{" "}
                        <strong className="text-[#1C1916]">
                          {log.actor ? `${log.actor.firstName} ${log.actor.lastName}` : "System"}
                        </strong>
                      </span>
                      {log.ipAddress && (
                        <span className="font-mono text-[10px] text-[#9B9490]">
                          IP: {log.ipAddress}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Capital Transactions Feed */}
          <div className="bg-white border border-[#E8E4DC] rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
              <div className="flex items-center gap-2">
                <Landmark className="w-4 h-4 text-[#0A6033]" />
                <h3 className="text-xs font-bold text-[#1C1916] uppercase tracking-wider">
                  Recent Capital Settlements
                </h3>
              </div>
              <span className="text-[10px] text-[#9B9490] font-mono">
                {recentActivityFeed?.recentTransactions?.length || 0} settlements
              </span>
            </div>

            {(!recentActivityFeed?.recentTransactions ||
              recentActivityFeed.recentTransactions.length === 0) ? (
              <div className="py-8 text-center text-xs text-[#9B9490]">
                No recent capital transactions recorded.
              </div>
            ) : (
              <div className="divide-y divide-[#E8E4DC]">
                {recentActivityFeed.recentTransactions.slice(0, 5).map((tx) => (
                  <div key={tx.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#0A6033]">
                          {tx.reference}
                        </span>
                        <span
                          className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                            tx.status === "COMPLETED"
                              ? "bg-emerald-100 text-[#0A6033]"
                              : tx.status === "PENDING"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </div>
                      <span className="font-bold text-[#1C1916]">
                        {formatCurrency(tx.amount, tx.currency)}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#5A5651] flex items-center justify-between">
                      <span>Customer: {tx.customerName}</span>
                      <span className="text-[10px] text-[#9B9490] font-mono">
                        {formatDate(tx.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
