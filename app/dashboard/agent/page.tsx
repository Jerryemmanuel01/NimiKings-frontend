"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  CalendarCheck,
  Users,
  ShieldCheck,
  Award,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  Star,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  FileText,
  DollarSign,
  Sparkles,
} from "lucide-react";
import { useGetAgentDashboardQuery } from "@/lib/features/agent/agentApi";

export default function AgentDashboardOverviewPage() {
  const { data: dashboard, isLoading, isError, refetch } = useGetAgentDashboardQuery();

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

  if (isLoading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-48 bg-[#E2D9CC]/50 rounded-2xl border border-[#E2D9CC]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-[#E2D9CC]/40 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-72 bg-[#E2D9CC]/30 rounded-2xl" />
          <div className="h-72 bg-[#E2D9CC]/30 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (isError || !dashboard) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-4 max-w-xl mx-auto my-12 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
          Unable to Load Broker Telemetry
        </h2>
        <p className="text-xs text-[#5C554B]">
          There was a problem communicating with the broker services. Please verify your credentials or retry.
        </p>
        <button
          onClick={() => refetch()}
          className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  const {
    agent,
    stats,
    todayVisits = [],
    upcomingVisits = [],
    urgentLeads = [],
    myPropertiesPreview = [],
    recentClientFeedback = [],
  } = dashboard;

  const totalClosedVolumeFormatted = formatPrice(stats.performance.totalClosedVolume);

  return (
    <div className="space-y-8 pb-12">
      {/* ======================================================== */}
      {/* 1. BROKER HERO COMMAND BANNER                            */}
      {/* ======================================================== */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#071F11] via-[#0A6033] to-[#0D3B22] p-6 sm:p-8 text-white shadow-xl border border-[#C9A84C]/30">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-[#C9A84C]/10 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] text-[11px] font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                Licensed Corridor Broker
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-[11px] font-mono font-semibold tracking-wider">
                {agent.agentCode}
              </span>
              {agent.licenseNumber && (
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-[10px] font-mono">
                  LIC: {agent.licenseNumber}
                </span>
              )}
            </div>

            <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-white font-normal tracking-tight">
              Broker Console: {agent.firstName} {agent.lastName}
            </h1>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
              {agent.agencyName || "NIMI KINGS LTD Prime Advisory"} • Direct client dispatch, cadastral verification pipelines, site inspection logistics, and escrow deal tracking.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2.5">
            <Link
              href="/dashboard/agent/inspections"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition shadow-md active:scale-95"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Inspection Queue ({stats.inspections.today + stats.inspections.upcoming})</span>
            </Link>
            <Link
              href="/dashboard/agent/leads"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition active:scale-95"
            >
              <Users className="w-4 h-4 text-[#C9A84C]" />
              <span>Leads Pipeline ({stats.leads.new} new)</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. TELEMETRY STATS GRID                                  */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Assigned Properties */}
        <Link
          href="/dashboard/agent/listings"
          className="bg-white rounded-xl p-5 border border-[#E2D9CC] shadow-sm hover:border-[#0A6033]/40 transition group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-[#8C8275] uppercase tracking-wider">
              Assigned Parcels
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#0A6033]/10 text-[#0A6033] flex items-center justify-center group-hover:scale-110 transition">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-serif-display font-bold text-[#1C1916]">
              {stats.properties.active}
            </span>
            <span className="text-xs text-[#8C8275]">
              / {stats.properties.total} total
            </span>
          </div>
          <p className="text-[11px] text-[#0A6033] font-semibold mt-1 flex items-center gap-1">
            <span>Verified inventory</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition" />
          </p>
        </Link>

        {/* Stat 2: Today's & Upcoming Visits */}
        <Link
          href="/dashboard/agent/inspections"
          className="bg-white rounded-xl p-5 border border-[#E2D9CC] shadow-sm hover:border-[#0A6033]/40 transition group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-[#8C8275] uppercase tracking-wider">
              Site Visits Today
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-serif-display font-bold text-[#1C1916]">
              {stats.inspections.today}
            </span>
            <span className="text-xs text-[#8C8275]">
              ({stats.inspections.upcoming} upcoming)
            </span>
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1 flex items-center gap-1">
            <span>{stats.inspections.completed} completed to date</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition" />
          </p>
        </Link>

        {/* Stat 3: Pipeline Leads */}
        <Link
          href="/dashboard/agent/leads"
          className="bg-white rounded-xl p-5 border border-[#E2D9CC] shadow-sm hover:border-[#0A6033]/40 transition group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-[#8C8275] uppercase tracking-wider">
              Active CRM Leads
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-110 transition">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-serif-display font-bold text-[#1C1916]">
              {stats.leads.new + stats.leads.inProgress}
            </span>
            <span className="text-xs text-amber-600 font-bold">
              {stats.leads.new > 0 ? `(${stats.leads.new} new)` : ""}
            </span>
          </div>
          <p className="text-[11px] text-[#8C8275] mt-1 flex items-center gap-1">
            <span>{stats.clients.totalAssigned} institutional buyers</span>
            <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition" />
          </p>
        </Link>

        {/* Stat 4: Rating & Closed Volume */}
        <Link
          href="/dashboard/agent/profile"
          className="bg-white rounded-xl p-5 border border-[#E2D9CC] shadow-sm hover:border-[#0A6033]/40 transition group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-[#8C8275] uppercase tracking-wider">
              Broker Rating
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#C9A84C]/15 text-[#8A6F27] flex items-center justify-center group-hover:scale-110 transition">
              <Star className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-serif-display font-bold text-[#1C1916]">
              {stats.performance.averageRating.toFixed(1)}
            </span>
            <div className="flex items-center text-[#C9A84C]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.round(stats.performance.averageRating)
                      ? "fill-[#C9A84C] text-[#C9A84C]"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-[#8C8275]">
              ({stats.performance.totalReviews})
            </span>
          </div>
          <p className="text-[11px] text-[#5C554B] font-semibold mt-1 truncate">
            {stats.performance.closedDealsCount} deals • {totalClosedVolumeFormatted}
          </p>
        </Link>
      </div>

      {/* ======================================================== */}
      {/* 3. SPLIT VIEW: TODAY'S VISITS + URGENT LEADS             */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 cols): Today's Field Visits */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-[#0A6033]" />
              <h2 className="text-base font-serif-display font-bold text-[#1C1916]">
                Today&apos;s Site Inspections
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                {todayVisits.length}
              </span>
            </div>
            <Link
              href="/dashboard/agent/inspections"
              className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
            >
              <span>Full Schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {todayVisits.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#E2D9CC]/30 text-[#8C8275] flex items-center justify-center mx-auto">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-[#1C1916]">
                No Inspections Dispatched for Today
              </p>
              <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
                You have {upcomingVisits.length} upcoming scheduled visit(s) this week. Check the inspection queue to confirm meeting logistics.
              </p>
              <Link
                href="/dashboard/agent/inspections"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0A6033]/10 text-[#0A6033] hover:bg-[#0A6033]/20 transition"
              >
                <span>View Upcoming Calendar</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {todayVisits.map((visit) => (
                <div
                  key={visit.id}
                  className="bg-white rounded-xl p-5 border border-[#E2D9CC] shadow-sm hover:border-[#0A6033]/40 transition space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0A6033] bg-[#0A6033]/10 px-2.5 py-0.5 rounded-full">
                          <Clock className="w-3 h-3" />
                          {formatTime(visit.scheduledAt)}
                        </span>
                        <span className="text-xs font-mono text-[#8C8275]">
                          {visit.property.propertyCode}
                        </span>
                      </div>
                      <h3 className="font-serif-display font-bold text-sm text-[#1C1916]">
                        {visit.property.title}
                      </h3>
                      <p className="text-xs text-[#5C554B] flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#C9A84C] shrink-0" />
                        <span>
                          {visit.location || `${visit.property.address}, ${visit.property.city}`}
                        </span>
                      </p>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        visit.status === "CONFIRMED"
                          ? "bg-emerald-100 text-emerald-800"
                          : visit.status === "SCHEDULED"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {visit.status}
                    </span>
                  </div>

                  {visit.notes && (
                    <div className="bg-[#F8F6F1] rounded-lg p-2.5 text-xs text-[#5C554B] italic border-l-2 border-[#C9A84C]">
                      &ldquo;{visit.notes}&rdquo;
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#E2D9CC]/60 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-[#1C1916]">
                      <span className="font-semibold">{visit.customer.name}</span>
                      {visit.customer.phone && (
                        <a
                          href={`tel:${visit.customer.phone}`}
                          className="text-[#0A6033] hover:underline flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{visit.customer.phone}</span>
                        </a>
                      )}
                    </div>

                    <Link
                      href="/dashboard/agent/inspections"
                      className="font-bold text-[#0A6033] hover:underline flex items-center gap-1"
                    >
                      <span>Debrief / Report</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column (5 cols): Urgent Enquiries / Leads */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-600" />
              <h2 className="text-base font-serif-display font-bold text-[#1C1916]">
                Incoming Buyer Leads
              </h2>
              {stats.leads.new > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  {stats.leads.new} New
                </span>
              )}
            </div>
            <Link
              href="/dashboard/agent/leads"
              className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
            >
              <span>Lead CRM</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {urgentLeads.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-[#1C1916]">Pipeline is Clear</p>
              <p className="text-xs text-[#8C8275] max-w-xs mx-auto">
                All buyer enquiries have been answered or moved to active engagement.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {urgentLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-white rounded-xl p-4 border border-[#E2D9CC] shadow-sm hover:border-amber-300 transition space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#1C1916]">
                          {lead.customer.name}
                        </span>
                        <span
                          className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            lead.status === "NEW"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8C8275]">
                        Interested in{" "}
                        <span className="font-medium text-[#1C1916]">
                          {lead.property.title}
                        </span>
                      </p>
                    </div>
                    <span className="text-[10px] text-[#8C8275] shrink-0">
                      {formatDate(lead.createdAt)}
                    </span>
                  </div>

                  <p className="text-xs text-[#5C554B] line-clamp-2 bg-[#F8F6F1] p-2 rounded-lg">
                    &ldquo;{lead.message}&rdquo;
                  </p>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <div className="flex items-center gap-2">
                      {lead.customer.phone && (
                        <a
                          href={`tel:${lead.customer.phone}`}
                          className="text-[#0A6033] hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Phone className="w-3 h-3" />
                          <span>Call</span>
                        </a>
                      )}
                      {lead.customer.email && (
                        <a
                          href={`mailto:${lead.customer.email}`}
                          className="text-[#8C8275] hover:underline flex items-center gap-1"
                        >
                          <Mail className="w-3 h-3" />
                          <span>Email</span>
                        </a>
                      )}
                    </div>
                    <Link
                      href={`/dashboard/agent/leads?leadId=${lead.id}`}
                      className="font-bold text-[#0A6033] hover:underline"
                    >
                      Update Status →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. ASSIGNED PORTFOLIO PREVIEW CARDS                      */}
      {/* ======================================================== */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#0A6033]" />
            <h2 className="text-base font-serif-display font-bold text-[#1C1916]">
              My Assigned Land Parcels & Inventory
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#E2D9CC] text-[#5C554B] text-xs font-bold">
              {stats.properties.total}
            </span>
          </div>
          <Link
            href="/dashboard/agent/listings"
            className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
          >
            <span>Manage All Inventory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {myPropertiesPreview.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-[#E2D9CC] text-center space-y-3">
            <Building2 className="w-8 h-8 text-[#8C8275] mx-auto" />
            <p className="text-sm font-semibold text-[#1C1916]">No Parcels Currently Assigned</p>
            <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
              You haven&apos;t been designated as the broker for any live land parcels yet. Reach out to property governance or browse available inventory.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {myPropertiesPreview.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-xl border border-[#E2D9CC] overflow-hidden shadow-sm hover:shadow-md hover:border-[#0A6033]/40 transition group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-40 bg-[#E2D9CC]/30 overflow-hidden">
                  {prop.primaryMedia?.url ? (
                    <Image
                      src={prop.primaryMedia.url}
                      alt={prop.title}
                      fill
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#8C8275]">
                      <Building2 className="w-8 h-8 opacity-40" />
                    </div>
                  )}

                  {/* Verification Badge */}
                  <div className="absolute top-2.5 left-2.5">
                    {prop.verification?.status === "VERIFIED" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Cadastral Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1C1916]/80 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                        {prop.verification?.status || "IN_REVIEW"}
                      </span>
                    )}
                  </div>

                  {/* Property Code */}
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-mono">
                    {prop.propertyCode}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif-display font-bold text-sm text-[#1C1916] line-clamp-1 group-hover:text-[#0A6033] transition">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-[#8C8275] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#C9A84C] shrink-0" />
                      <span>{prop.city}, {prop.state}</span>
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E2D9CC]/60 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-[#8C8275] uppercase">Listing Price</p>
                      <p className="text-xs font-serif-display font-bold text-[#0A6033]">
                        {formatPrice(prop.listing?.price)}
                      </p>
                    </div>

                    <Link
                      href={`/properties/${prop.id}`}
                      target="_blank"
                      className="p-1.5 rounded-lg bg-[#E2D9CC]/30 hover:bg-[#0A6033] hover:text-white transition text-[#5C554B]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 5. VERIFIED CLIENT REVIEWS & BROKER REPUTATION           */}
      {/* ======================================================== */}
      {recentClientFeedback.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-[#C9A84C] text-[#C9A84C]" />
              <h2 className="text-base font-serif-display font-bold text-[#1C1916]">
                Verified Buyer Feedback & Ratings
              </h2>
            </div>
            <Link
              href="/dashboard/agent/profile"
              className="text-xs font-bold text-[#0A6033] hover:underline"
            >
              Public Broker Profile →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentClientFeedback.slice(0, 3).map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-xl p-4 border border-[#E2D9CC] shadow-sm space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C9A84C]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < review.rating
                            ? "fill-[#C9A84C] text-[#C9A84C]"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-[#8C8275]">
                    {formatDate(review.submittedAt)}
                  </span>
                </div>

                <p className="text-xs text-[#5C554B] italic line-clamp-3">
                  &ldquo;{review.feedback || "Exceptional boundary guidance and professional parcel walk-through."}&rdquo;
                </p>

                <div className="pt-2 border-t border-[#E2D9CC]/60 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#1C1916]">{review.customerName}</span>
                  <span className="text-[#8C8275] truncate max-w-[120px]">
                    {review.propertyCode}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. QUICK WORKSPACE NAVIGATOR                             */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        <Link
          href="/dashboard/agent/listings"
          className="p-5 rounded-xl bg-gradient-to-br from-[#FAF8F5] to-white border border-[#E2D9CC] hover:border-[#0A6033] transition shadow-sm space-y-2 group"
        >
          <Building2 className="w-5 h-5 text-[#0A6033]" />
          <h3 className="font-serif-display font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition">
            Parcels & Inventory →
          </h3>
          <p className="text-xs text-[#8C8275]">
            Inspect boundary documentation, survey plans, and leads attached to your properties.
          </p>
        </Link>

        <Link
          href="/dashboard/agent/inspections"
          className="p-5 rounded-xl bg-gradient-to-br from-[#FAF8F5] to-white border border-[#E2D9CC] hover:border-[#0A6033] transition shadow-sm space-y-2 group"
        >
          <CalendarCheck className="w-5 h-5 text-[#0A6033]" />
          <h3 className="font-serif-display font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition">
            Site Inspections Queue →
          </h3>
          <p className="text-xs text-[#8C8275]">
            Confirm site meeting coordinates and submit post-inspection debrief reports.
          </p>
        </Link>

        <Link
          href="/dashboard/agent/profile"
          className="p-5 rounded-xl bg-gradient-to-br from-[#FAF8F5] to-white border border-[#E2D9CC] hover:border-[#0A6033] transition shadow-sm space-y-2 group"
        >
          <Award className="w-5 h-5 text-[#C9A84C]" />
          <h3 className="font-serif-display font-bold text-sm text-[#1C1916] group-hover:text-[#0A6033] transition">
            Broker Accreditation Profile →
          </h3>
          <p className="text-xs text-[#8C8275]">
            Manage your REDAN credentials, agency details, specialties, and digital showcase card.
          </p>
        </Link>
      </div>
    </div>
  );
}
