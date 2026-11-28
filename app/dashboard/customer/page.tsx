"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  ShieldCheck,
  ShieldAlert,
  Bookmark,
  Building2,
  MapPin,
  Clock,
  Phone,
  Mail,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Search,
  MessageSquare,
  BellRing,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  UserCheck,
  BadgeCheck,
  X,
} from "lucide-react";
import { useCustomerDashboard } from "@/hooks/useCustomerDashboard";
import { AssignedConsultant } from "@/types/customer";

export default function CustomerDashboardPage() {
  const [selectedConsultant, setSelectedConsultant] =
    useState<AssignedConsultant | null>(null);

  const {
    user,
    stats,
    upcomingSiteVisits,
    recentEnquiries,
    savedPropertiesPreview,
    assignedConsultants,
    recentNotifications,
    isLoading,
    isFetching,
    refetch,
    startConsultantChat,
    isStartingChat,
    formatCurrency,
  } = useCustomerDashboard();

  return (
    <div className="space-y-7">
      {/* ======================================================== */}
      {/* 1. INSTITUTIONAL EXECUTIVE PORTFOLIO HEADER              */}
      {/* ======================================================== */}
      <div className="relative rounded-2xl bg-green text-white p-6 sm:p-8 border border-gold/30 shadow-xl overflow-hidden">
        {/* Subtle grid background texture */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#C9A84C 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-light text-[11px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Private Client Acquisition Suite</span>
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${user.kycStatus === "VERIFIED"
                    ? "bg-white/15 text-gold-light border-gold/40"
                    : user.kycStatus === "PENDING"
                      ? "bg-amber-500/20 text-amber-200 border-amber-400/30"
                      : "bg-white/10 text-white/85 border-white/20"
                  }`}
              >
                <span>KYC: {user.kycStatus.replace("_", " ")}</span>
              </span>
            </div>

            <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
              Welcome back, {user.firstName} {user.lastName}
            </h1>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
              Manage your real estate acquisition pipeline, coordinate physical site inspections with licensed field consultants, and oversee your verified portfolio across Nigeria&apos;s prime growth corridors.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-gold text-text-primary hover:bg-gold-light transition-all shadow-md"
              >
                <Search className="w-4 h-4" />
                <span>Acquire Verified Property</span>
              </Link>

              <Link
                href="/dashboard/customer/inspections"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
              >
                <CalendarCheck className="w-4 h-4 text-gold" />
                <span>Manage Site Visits</span>
              </Link>

              {user.kycStatus !== "VERIFIED" && (
                <Link
                  href="/dashboard/customer/kyc"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-green-mid hover:bg-green-light text-white border border-gold/35 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span>Complete KYC Compliance</span>
                </Link>
              )}

              <button
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs text-white/80 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                title="Refresh telemetry"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`}
                />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          {/* Right: Investor Readiness Card */}
          <div className="lg:w-80 rounded-2xl bg-green-mid/90 backdrop-blur-md border border-white/15 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold block">
                  Investor Readiness
                </span>
                <h3 className="font-serif-display text-lg text-white mt-0.5">
                  Profile & Compliance
                </h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center font-serif-display text-lg text-gold">
                {user.profileCompletionPercentage}%
              </div>
            </div>

            <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full transition-all duration-700"
                style={{ width: `${user.profileCompletionPercentage}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-white/80">
                {user.kycStatus === "VERIFIED"
                  ? "Institutional Tier Unlocked"
                  : "Verify ID to unlock priority escrow"}
              </span>
              <Link
                href={
                  user.kycStatus === "VERIFIED"
                    ? "/dashboard/customer/settings"
                    : "/dashboard/customer/kyc"
                }
                className="font-bold text-gold hover:underline flex items-center gap-1 shrink-0"
              >
                <span>Update</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. EXECUTIVE KPI TELEMETRY CARDS                         */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Link
          href="/dashboard/customer/inspections"
          className="group bg-white border border-border-light hover:border-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-text-secondary">
              Site Inspections
            </span>
            <div className="w-9 h-9 rounded-xl bg-green/10 text-green flex items-center justify-center group-hover:bg-green group-hover:text-white transition-colors">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="font-serif-display text-3xl text-text-primary">
              {isLoading ? "—" : stats.inspections.upcoming}
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-text-muted">
              <span>{stats.inspections.completed} completed visits</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-green" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/customer/enquiries"
          className="group bg-white border border-border-light hover:border-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-text-secondary">
              Active Enquiries
            </span>
            <div className="w-9 h-9 rounded-xl bg-gold/15 text-[#8A6D1F] flex items-center justify-center group-hover:bg-gold group-hover:text-text-primary transition-colors">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="font-serif-display text-3xl text-text-primary">
              {isLoading ? "—" : stats.enquiries.active}
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-text-muted">
              <span>{stats.enquiries.total} total submitted</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8A6D1F]" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/customer/favorites"
          className="group bg-white border border-border-light hover:border-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-text-secondary">
              Saved Portfolio
            </span>
            <div className="w-9 h-9 rounded-xl bg-green/10 text-green flex items-center justify-center group-hover:bg-green group-hover:text-white transition-colors">
              <Bookmark className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="font-serif-display text-3xl text-text-primary">
              {isLoading ? "—" : stats.savedPropertiesCount}
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-text-muted">
              <span>Bookmarked parcels</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-green" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/customer/messages"
          className="group bg-white border border-border-light hover:border-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-text-secondary">
              Consultant Chats
            </span>
            <div className="w-9 h-9 rounded-xl bg-green/10 text-green flex items-center justify-center group-hover:bg-green group-hover:text-gold transition-colors">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="font-serif-display text-3xl text-text-primary">
              {isLoading ? "—" : stats.activeConversationsCount}
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-text-muted">
              <span>Direct advisory channels</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-green" />
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/customer/notifications"
          className="group bg-white border border-border-light hover:border-green rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-text-secondary">
              Alerts & Bulletins
            </span>
            <div className="w-9 h-9 rounded-xl bg-gold/15 text-[#8A6D1F] flex items-center justify-center group-hover:bg-gold group-hover:text-text-primary transition-colors">
              <BellRing className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="font-serif-display text-3xl text-text-primary">
              {isLoading ? "—" : stats.unreadNotificationsCount}
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] text-text-muted">
              <span>Unread notifications</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8A6D1F]" />
            </div>
          </div>
        </Link>
      </div>

      {/* ======================================================== */}
      {/* 3. TWO-COLUMN INSTITUTIONAL WORKSPACE GRID               */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN (8 Cols): Inspections, Enquiries, Saved Watchlist */}
        <div className="lg:col-span-8 space-y-6">
          {/* 3A. UPCOMING SITE INSPECTIONS */}
          <section className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-bg-elevated flex items-center justify-between">
              <div>
                <h2 className="font-serif-display text-lg text-text-primary">
                  Upcoming Field Inspections
                </h2>
                <p className="text-xs text-text-secondary">
                  Scheduled physical site visits and boundary verifications
                </p>
              </div>
              <Link
                href="/dashboard/customer/inspections"
                className="text-xs font-bold text-green hover:underline flex items-center gap-1"
              >
                <span>View All ({stats.inspections.total})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {upcomingSiteVisits.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto mb-3 text-text-secondary">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-base text-text-primary">
                  No Upcoming Site Visits Scheduled
                </h3>
                <p className="text-xs text-text-secondary max-w-md mx-auto mt-1 mb-4">
                  Book an accompanied physical site inspection on any verified listing to inspect survey beacons and neighborhood infrastructure firsthand.
                </p>
                <Link
                  href="/properties"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light transition-colors"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Browse Properties to Inspect</span>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-bg-elevated">
                {upcomingSiteVisits.map((visit) => (
                  <div
                    key={visit.id}
                    className="p-5 hover:bg-surface transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-surface border border-border-light text-text-secondary">
                          {visit.property?.propertyCode || "NK-PROP"}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${visit.status === "CONFIRMED"
                              ? "bg-green/10 text-green"
                              : visit.status === "SCHEDULED"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                        >
                          {visit.status}
                        </span>
                      </div>

                      <h3 className="font-serif-display text-base text-text-primary truncate">
                        {visit.property?.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-secondary">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gold" />
                          {visit.location ||
                            `${visit.property?.address}, ${visit.property?.city}`}
                        </span>
                        <span className="flex items-center gap-1 font-medium text-text-primary">
                          <Clock className="w-3.5 h-3.5 text-green" />
                          {new Date(visit.scheduledAt).toLocaleDateString(
                            "en-GB",
                            {
                              weekday: "short",
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {visit.agent && (
                        <button
                          onClick={() => startConsultantChat(visit.agent!.id)}
                          disabled={isStartingChat}
                          className="px-3 py-2 rounded-xl text-xs font-semibold border border-border-light bg-white hover:bg-surface text-text-primary flex items-center gap-1.5 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-green" />
                          <span>Chat Agent</span>
                        </button>
                      )}
                      <Link
                        href="/dashboard/customer/inspections"
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-green/10 text-green hover:bg-green hover:text-white transition-colors"
                      >
                        Manage
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 3B. RECENT PROPERTY ENQUIRIES PIPELINE */}
          <section className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-bg-elevated flex items-center justify-between">
              <div>
                <h2 className="font-serif-display text-lg text-text-primary">
                  Recent Acquisition Enquiries
                </h2>
                <p className="text-xs text-text-secondary">
                  Status of your property dossiers, price negotiations, and title requests
                </p>
              </div>
              <Link
                href="/dashboard/customer/enquiries"
                className="text-xs font-bold text-green hover:underline flex items-center gap-1"
              >
                <span>Full Pipeline ({stats.enquiries.total})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {recentEnquiries.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto mb-3 text-text-secondary">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-base text-text-primary">
                  No Property Enquiries Submitted Yet
                </h3>
                <p className="text-xs text-text-secondary max-w-md mx-auto mt-1">
                  Submit an enquiry on any parcel to request survey plans, negotiate commercial terms, or initiate acquisition due diligence.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface border-b border-border-light text-text-secondary uppercase font-bold text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-5">Property</th>
                      <th className="py-3 px-4">Enquiry Type</th>
                      <th className="py-3 px-4">Assigned Consultant</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-5 text-right">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-bg-elevated">
                    {recentEnquiries.map((enq) => (
                      <tr
                        key={enq.id}
                        className="hover:bg-surface transition-colors"
                      >
                        <td className="py-3.5 px-5">
                          <div className="font-semibold text-text-primary line-clamp-1">
                            {enq.property?.title}
                          </div>
                          <div className="text-[10px] text-text-muted font-mono">
                            {enq.property?.propertyCode} • {enq.property?.city},{" "}
                            {enq.property?.state}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-surface border border-border-light text-text-secondary">
                            {enq.type.replace(/_/g, " ")}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          {enq.agent ? (
                            <span className="font-medium text-text-primary">
                              {enq.agent.firstName} {enq.agent.lastName}
                            </span>
                          ) : (
                            <span className="text-text-muted italic">
                              Routing to Desk...
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${enq.status === "RESOLVED" ||
                                enq.status === "CLOSED"
                                ? "bg-green/10 text-green"
                                : enq.status === "IN_PROGRESS" ||
                                  enq.status === "ASSIGNED"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                          >
                            {enq.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right text-text-secondary whitespace-nowrap">
                          {new Date(enq.createdAt).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* 3C. SAVED PORTFOLIO WATCHLIST PREVIEW */}
          <section className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-bg-elevated flex items-center justify-between">
              <div>
                <h2 className="font-serif-display text-lg text-text-primary">
                  Saved Portfolio Watchlist
                </h2>
                <p className="text-xs text-text-secondary">
                  Recently bookmarked properties under evaluation
                </p>
              </div>
              <Link
                href="/dashboard/customer/favorites"
                className="text-xs font-bold text-green hover:underline flex items-center gap-1"
              >
                <span>Open Watchlist ({stats.savedPropertiesCount})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {savedPropertiesPreview.length === 0 ? (
              <div className="p-8 text-center">
                <Bookmark className="w-6 h-6 text-text-muted mx-auto mb-2" />
                <p className="text-xs font-semibold text-text-primary">
                  Your Saved Watchlist is Empty
                </p>
                <p className="text-[11px] text-text-secondary mt-0.5 mb-4">
                  Save properties while browsing the marketplace to track pricing and availability.
                </p>
                <Link
                  href="/properties"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-green hover:underline"
                >
                  <span>Explore Verified Listings</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {savedPropertiesPreview.map((item) => (
                  <div
                    key={item.id}
                    className="group rounded-xl border border-border-light overflow-hidden bg-surface hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-32 bg-bg-elevated overflow-hidden">
                        {item.primaryMedia?.url ? (
                          <Image
                            src={item.primaryMedia.url}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-green text-gold">
                            <Building2 className="w-7 h-7 opacity-50" />
                          </div>
                        )}
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-green/90 text-gold text-[9px] font-bold uppercase tracking-wider">
                          {item.propertyType}
                        </span>
                      </div>
                      <div className="p-3.5">
                        <h4 className="font-serif-display text-sm text-text-primary line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-text-secondary truncate mt-0.5">
                          {item.city}, {item.state}
                        </p>
                        <div className="mt-2.5 pt-2 border-t border-border-light flex items-center justify-between">
                          <span className="text-xs font-bold text-green">
                            {formatCurrency(
                              item.listing?.price,
                              item.listing?.currency || "NGN"
                            )}
                          </span>
                          <span className="text-[10px] font-mono text-text-muted">
                            {item.propertyCode}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT COLUMN (4 Cols): Dedicated Consultants, Compliance & Telemetry */}
        <div className="lg:col-span-4 space-y-6">
          {/* 3D. DEDICATED FIELD CONSULTANTS */}
          <section className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
            <div className="px-5 py-4 bg-green text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 text-gold" />
                <div>
                  <h2 className="font-serif-display text-base text-white">
                    Assigned Advisory Desk
                  </h2>
                  <p className="text-[10px] text-white/75">
                    Licensed Nimi Kings Field Consultants
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {assignedConsultants.length === 0 ? (
                <div className="text-center py-4 space-y-2">
                  <p className="text-xs font-semibold text-text-primary">
                    No Consultant Assigned Yet
                  </p>
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    When you book a site inspection or submit an enquiry on a parcel, its dedicated field advisor is automatically linked to your desk.
                  </p>
                </div>
              ) : (
                assignedConsultants.map((agent) => (
                  <div
                    key={agent.id}
                    className="p-4 rounded-xl bg-surface border border-border-light space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-green text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {agent.firstName?.[0]}
                        {agent.lastName?.[0]}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-xs text-text-primary truncate">
                          {agent.firstName} {agent.lastName}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="inline-block text-[10px] font-mono text-green font-semibold">
                            {agent.agentProfile?.agentCode || "VERIFIED ADVISOR"}
                          </span>
                          <span className="text-[10px] text-text-muted">•</span>
                          <button
                            type="button"
                            onClick={() => setSelectedConsultant(agent)}
                            className="text-[10px] font-bold text-gold hover:underline flex items-center gap-0.5"
                          >
                            <span>Credentials</span>
                            <ArrowUpRight className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => startConsultantChat(agent.id)}
                        disabled={isStartingChat}
                        className="flex-1 py-2 px-3 rounded-lg bg-green hover:bg-green-light text-white font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-gold" />
                        <span>Direct Message</span>
                      </button>
                      {agent.phone && (
                        <a
                          href={`tel:${agent.phone}`}
                          className="p-2 rounded-lg border border-border-light bg-white hover:bg-bg-elevated text-green transition-colors"
                          title={`Call ${agent.phone}`}
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={`mailto:${agent.email}`}
                        className="p-2 rounded-lg border border-border-light bg-white hover:bg-bg-elevated text-text-secondary transition-colors"
                        title={`Email ${agent.email}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedConsultant(agent)}
                        className="p-2 rounded-lg border border-border-light bg-white hover:bg-gold/10 text-gold transition-colors"
                        title="View Accreditation & License Dossier"
                      >
                        <BadgeCheck className="w-3.5 h-3.5 text-gold" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* 3E. KYC & COMPLIANCE GOVERNANCE CARD */}
          <section className="bg-white border border-border-light rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {user.kycStatus === "VERIFIED" ? (
                  <ShieldCheck className="w-5 h-5 text-green" />
                ) : (
                  <ShieldAlert className="w-5 h-5 text-gold" />
                )}
                <h2 className="font-serif-display text-base text-text-primary">
                  KYC & Title Compliance
                </h2>
              </div>
              <span
                className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${user.kycStatus === "VERIFIED"
                    ? "bg-green/10 text-green"
                    : user.kycStatus === "PENDING"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-surface text-text-secondary border border-border-light"
                  }`}
              >
                {user.kycStatus.replace("_", " ")}
              </span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              {user.kycStatus === "VERIFIED"
                ? "Your government identity credentials have been verified by Nimi Kings Compliance. You are cleared for direct Deed of Assignment and FCDA C-of-O documentation."
                : user.kycStatus === "PENDING"
                  ? "Your identity documents are currently undergoing compliance verification. You will be notified immediately upon approval."
                  : "Institutional real estate transactions require verified client KYC (NIN, International Passport, Driver's License, or Voter's Card)."}
            </p>

            <Link
              href="/dashboard/customer/kyc"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold border border-green/30 bg-green/5 hover:bg-green text-green hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {user.kycStatus === "VERIFIED"
                  ? "View KYC Certificate"
                  : "Manage Identity Verification"}
              </span>
            </Link>
          </section>

          {/* 3F. LATEST CLIENT NOTIFICATIONS */}
          <section className="bg-white border border-[#E6E2D8] rounded-2xl overflow-hidden shadow-xs">
            <div className="px-5 py-4 border-b border-[#F0EDE6] flex items-center justify-between">
              <h2 className="font-serif-display text-base text-[#141311]">
                Recent Activity Feed
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C867E]">
                Live Log
              </span>
            </div>

            {recentNotifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#8C867E]">
                No recent activity alerts recorded.
              </div>
            ) : (
              <div>
                <div className="divide-y divide-[#F0EDE6]">
                  {recentNotifications.slice(0, 4).map((item) => (
                    <div key={item.id} className="p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#141311] truncate">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-[#8C867E] shrink-0">
                          {new Date(item.createdAt).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6E6961] line-clamp-2 leading-relaxed">
                        {item.message}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-surface border-t border-border-light text-center">
                  <Link
                    href="/dashboard/customer/notifications"
                    className="text-xs font-bold text-green hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>View All Activity & Bulletins</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. CONSULTANT ACCREDITATION & CREDENTIALS MODAL          */}
      {/* ======================================================== */}
      {selectedConsultant && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif-display text-base md:text-lg leading-tight text-white">
                    Advisory Credentials & Regulatory Dossier
                  </h3>
                  <p className="text-[11px] text-white/75 truncate mt-0.5">
                    Licensed Nimi Kings Corridor Representative
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedConsultant(null)}
                className="p-1.5 shrink-0 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto">
              {/* Profile Card */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 rounded-xl bg-surface border border-border-light">
                <div className="w-16 h-16 rounded-2xl bg-green text-gold text-xl font-bold flex items-center justify-center shrink-0 border-2 border-gold/40 shadow-sm">
                  {selectedConsultant.firstName?.[0]}
                  {selectedConsultant.lastName?.[0]}
                </div>
                <div className="text-center sm:text-left flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h4 className="font-serif-display text-lg text-text-primary">
                      {selectedConsultant.firstName} {selectedConsultant.lastName}
                    </h4>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green/10 text-green font-bold text-[10px] uppercase tracking-wider">
                      <CheckCircle2 className="w-3 h-3" />
                      Bonded & Verified
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-text-secondary mt-0.5">
                    Senior Field Consultant & Corridor Due Diligence Officer
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px]">
                    <span className="px-2 py-1 rounded-md bg-white border border-border-light font-mono font-bold text-text-primary">
                      Code: {selectedConsultant.agentProfile?.agentCode || "NK-AGT-CORRIDOR"}
                    </span>
                    <span className="px-2 py-1 rounded-md bg-gold/15 text-[#8A6D1F] border border-gold/30 font-mono font-bold">
                      Reg: {selectedConsultant.agentProfile?.licenseNumber || "NIESV/VAL/2026/0488"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Statutory Standing & Authorities */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-green block">
                  Statutory Standing & Authorities
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-surface border border-border-light space-y-1">
                    <span className="font-bold text-text-primary flex items-center gap-1.5">
                      <BadgeCheck className="w-4 h-4 text-green" />
                      Title Verification
                    </span>
                    <p className="text-[11px] text-text-secondary leading-relaxed">
                      Authorized for FCDA, AGIS, and Lagos State Lands Bureau cadastral searches.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-surface border border-border-light space-y-1">
                    <span className="font-bold text-text-primary flex items-center gap-1.5">
                      <CalendarCheck className="w-4 h-4 text-green" />
                      Escorted Inspections
                    </span>
                    <p className="text-[11px] text-text-secondary leading-relaxed">
                      Licensed for private client site tours, beacon verification, and boundary demarcation.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-surface border border-border-light space-y-1">
                    <span className="font-bold text-text-primary flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-green" />
                      Regulatory Governance
                    </span>
                    <p className="text-[11px] text-text-secondary leading-relaxed">
                      Compliant with ESVARBON real estate practice codes and statutory standards.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-surface border border-border-light space-y-1">
                    <span className="font-bold text-text-primary flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-gold" />
                      Escrow Supervision
                    </span>
                    <p className="text-[11px] text-text-secondary leading-relaxed">
                      Witnesses and certifies Deed of Assignment and handover documentation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Professional Bio */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-text-secondary block">
                  Professional Profile & Corridors
                </span>
                <div className="p-3.5 rounded-xl bg-surface border border-border-light text-xs text-text-secondary leading-relaxed space-y-2">
                  <p>
                    {selectedConsultant.agentProfile?.bio ||
                      `${selectedConsultant.firstName} ${selectedConsultant.lastName} is an accredited property advisor at Nimi Kings, specializing in high-value acquisition corridors across Abuja (Maitama, Guzape, Katampe Extension, Asokoro) and Lagos (Ikoyi, Victoria Island, Eko Atlantic).`}
                  </p>
                  <div className="pt-2 border-t border-bg-elevated flex items-center gap-1 text-[11px] text-text-primary font-medium">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>Primary Desks: Abuja Central Business District & Lagos Island</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
                <button
                  onClick={() => {
                    const id = selectedConsultant.id;
                    setSelectedConsultant(null);
                    startConsultantChat(id);
                  }}
                  disabled={isStartingChat}
                  className="w-full sm:flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-gold" />
                  <span>Launch Direct Consultation</span>
                </button>

                <Link
                  href="/dashboard/customer/inspections"
                  onClick={() => setSelectedConsultant(null)}
                  className="w-full sm:w-auto py-2.5 px-4 rounded-xl text-xs font-bold bg-gold text-text-primary hover:bg-gold-light flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Schedule Site Visit</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
