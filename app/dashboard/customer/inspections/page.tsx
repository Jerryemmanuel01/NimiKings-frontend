"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  Mail,
  Search,
  Plus,
  CalendarClock,
  XCircle,
  Star,
  CheckCircle2,
  AlertCircle,
  X,
  Building2,
  RefreshCw,
  Bookmark,
  FileCheck,
  Eye,
  Award,
} from "lucide-react";
import {
  useCustomerInspections,
  InspectionFilterTab,
  MEETING_LOCATION_PRESETS,
} from "@/hooks/useCustomerInspections";
import { DateTimeScheduler } from "@/components/ui/DateTimeScheduler";
import { CustomSelect } from "@/components/ui/CustomSelect";

export default function CustomerInspectionsPage() {
  const {
    inspections,
    savedProperties,
    selectableProperties,
    counts,
    filterTab,
    setFilterTab,
    searchTerm,
    setSearchTerm,
    isLoading,
    isFetching,
    refetch,
    actionMessage,
    clearActionMessage,
    modalError,
    clearModalError,
    handleCancelInspection,
    isCancelling,
    viewReportTarget,
    openReportModal,
    closeReportModal,
    rescheduleTarget,
    rescheduleDate,
    setRescheduleDate,
    rescheduleReason,
    setRescheduleReason,
    openRescheduleModal,
    closeRescheduleModal,
    handleRescheduleSubmit,
    isRescheduling,
    feedbackTarget,
    rating,
    setRating,
    feedbackText,
    setFeedbackText,
    openFeedbackModal,
    closeFeedbackModal,
    handleFeedbackSubmit,
    isSubmittingFeedback,
    isNewBookingOpen,
    openNewBookingModal,
    closeNewBookingModal,
    newBookingPropertyId,
    setNewBookingPropertyId,
    newBookingDate,
    setNewBookingDate,
    newBookingLocation,
    setNewBookingLocation,
    newBookingNotes,
    setNewBookingNotes,
    handleCreateInspectionSubmit,
    isCreating,
  } = useCustomerInspections();

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. PAGE HEADER & PRIMARY ACTIONS                         */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <CalendarCheck className="w-4 h-4 text-gold" />
            <span>Field Operations & Due Diligence</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-text-primary mt-1">
            Site Inspections & Boundary Visits
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Schedule accompanied physical site inspections, reschedule appointments, and review post-inspection field debriefs from your assigned Nimi Kings consultant.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2.5 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary transition-colors"
            title="Refresh inspections"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>

          <button
            onClick={openNewBookingModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>Schedule Site Visit</span>
          </button>
        </div>
      </div>

      {/* Action Feedback Banner (Page-Level) */}
      {actionMessage && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs font-medium ${
            actionMessage.type === "success"
              ? "bg-green/10 border-green/25 text-green"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <div className="flex items-center gap-2">
            {actionMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{actionMessage.text}</span>
          </div>
          <button
            onClick={clearActionMessage}
            className="text-current opacity-70 hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. FILTER TABS & SEARCH BAR                              */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {(
            [
              { key: "ALL", label: `All Visits (${counts.all})` },
              { key: "UPCOMING", label: `Upcoming (${counts.upcoming})` },
              { key: "COMPLETED", label: `Completed (${counts.completed})` },
              { key: "CANCELLED", label: `Cancelled (${counts.cancelled})` },
            ] as { key: InspectionFilterTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterTab(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filterTab === tab.key
                  ? "bg-green text-white shadow-xs"
                  : "bg-surface text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by property code or city..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border-light text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-green"
          />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. INSPECTIONS LIST                                      */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-52 rounded-2xl bg-white border border-border-light p-6 animate-pulse"
            />
          ))}
        </div>
      ) : inspections.length === 0 ? (
        <div className="bg-white border border-border-light rounded-2xl p-12 text-center shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto mb-4 text-green">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h3 className="font-serif-display text-xl text-text-primary">
            No Site Inspections Found
          </h3>
          <p className="text-xs text-text-secondary max-w-md mx-auto mt-1.5 mb-6">
            You don&apos;t have any site inspections matching the current filter. Schedule a physical visit from any property listing or click below.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={openNewBookingModal}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light transition-colors"
            >
              Schedule by Property Code
            </button>
            <Link
              href="/properties"
              className="px-4 py-2.5 rounded-xl text-xs font-bold border border-border-light bg-surface text-text-primary hover:bg-bg-elevated transition-colors"
            >
              Browse Marketplace
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {inspections.map((item) => {
            const canModify =
              item.status !== "CANCELLED" && item.status !== "COMPLETED";
            const canRate =
              item.status === "COMPLETED" && !item.customerRating;

            return (
              <div
                key={item.id}
                className="bg-white border border-border-light rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Top Badges */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-surface border border-border-light text-text-secondary">
                          {item.property?.propertyCode || "NK-PARCEL"}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gold/15 text-[#8A6D1F]">
                          {item.property?.propertyType || "PROPERTY"}
                        </span>
                      </div>
                      <h3 className="font-serif-display text-lg text-text-primary leading-snug">
                        {item.property?.title}
                      </h3>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shrink-0 ${
                        item.status === "CONFIRMED"
                          ? "bg-green/10 text-green"
                          : item.status === "COMPLETED"
                          ? "bg-blue-100 text-blue-800"
                          : item.status === "CANCELLED"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  {/* Schedule & Location Telemetry */}
                  <div className="p-3.5 rounded-xl bg-surface border border-border-light space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-text-primary font-semibold">
                      <Clock className="w-4 h-4 text-green shrink-0" />
                      <span>
                        {new Date(item.scheduledAt).toLocaleDateString("en-GB", {
                          weekday: "long",
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}{" "}
                        at{" "}
                        {new Date(item.scheduledAt).toLocaleTimeString("en-GB", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-text-secondary">
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      <span>
                        {item.location ||
                          `${item.property?.address}, ${item.property?.city}, ${item.property?.state}`}
                      </span>
                    </div>
                  </div>

                  {item.notes && (
                    <div className="text-xs text-text-secondary bg-surface px-3.5 py-2.5 rounded-xl border border-bg-elevated">
                      <span className="font-bold text-text-primary">
                        Briefing Note:{" "}
                      </span>
                      {item.notes}
                    </div>
                  )}

                  {(item.agentReport || item.outcome) && (
                    <div className="text-xs text-green bg-green/10 px-3.5 py-2.5 rounded-xl border border-green/25 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold block">
                          Field Consultant Debrief & Site Report:
                        </span>
                        <button
                          type="button"
                          onClick={() => openReportModal(item)}
                          className="text-[10px] font-bold text-green hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>Full Report</span>
                          <Eye className="w-3 h-3" />
                        </button>
                      </div>
                      {item.outcome && (
                        <div className="flex items-center gap-1.5 text-text-primary text-[11px] font-semibold">
                          <span>Visit Outcome:</span>
                          <span className="bg-white px-2 py-0.5 rounded text-green border border-green/20 font-bold">
                            {item.outcome}
                          </span>
                        </div>
                      )}
                      {item.agentReport && (
                        <p className="text-text-secondary leading-relaxed line-clamp-2">
                          {item.agentReport}
                        </p>
                      )}
                    </div>
                  )}

                  {item.customerRating && (
                    <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-gold-pale border border-gold/30 text-xs">
                      <div className="flex items-center gap-1 text-gold">
                        {Array.from({ length: item.customerRating }).map(
                          (_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-gold"
                            />
                          )
                        )}
                        <span className="ml-1.5 font-bold text-text-primary">
                          {item.customerRating}/5 Rated
                        </span>
                      </div>
                      <span className="text-[11px] text-text-secondary truncate max-w-[220px]">
                        &ldquo;{item.customerFeedback}&rdquo;
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom Agent Bar & Action Buttons */}
                <div className="pt-4 border-t border-bg-elevated flex flex-wrap items-center justify-between gap-3">
                  {item.agent ? (
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-green text-gold font-bold text-xs flex items-center justify-center">
                        {item.agent.firstName?.[0]}
                        {item.agent.lastName?.[0]}
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-text-primary">
                          {item.agent.firstName} {item.agent.lastName}
                        </span>
                        <span className="block text-[10px] text-text-secondary">
                          Assigned Field Consultant
                        </span>
                      </div>
                      {item.agent.phone && (
                        <a
                          href={`tel:${item.agent.phone}`}
                          className="p-1.5 rounded-lg border border-border-light text-green hover:bg-surface"
                          title="Call Agent"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={`mailto:${item.agent.email}`}
                        className="p-1.5 rounded-lg border border-border-light text-text-secondary hover:bg-surface"
                        title="Email Agent"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <span className="text-xs text-text-muted italic">
                      Assigning corridor field officer...
                    </span>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {(item.status === "COMPLETED" || item.agentReport || item.outcome) && (
                      <button
                        type="button"
                        onClick={() => openReportModal(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-green/10 hover:bg-green text-green hover:text-white border border-green/25 transition-all shadow-xs cursor-pointer"
                      >
                        <FileCheck className="w-3.5 h-3.5 text-gold" />
                        <span>View Field Report</span>
                      </button>
                    )}

                    {canModify && (
                      <>
                        <button
                          onClick={() => openRescheduleModal(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-surface hover:bg-bg-elevated text-text-primary border border-border-light transition-colors"
                        >
                          <CalendarClock className="w-3.5 h-3.5 text-green" />
                          <span>Reschedule</span>
                        </button>
                        <button
                          onClick={() => handleCancelInspection(item.id)}
                          disabled={isCancelling}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      </>
                    )}

                    {canRate && (
                      <button
                        onClick={() => openFeedbackModal(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gold text-text-primary hover:bg-gold-light transition-colors"
                      >
                        <Star className="w-3.5 h-3.5" />
                        <span>Rate Visit</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 1: RESCHEDULE SITE VISIT                           */}
      {/* ======================================================== */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-md w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold">
                  <CalendarClock className="w-4 h-4 shrink-0" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif-display text-lg leading-tight text-white">
                    Reschedule Site Inspection
                  </h3>
                  <p className="text-[11px] text-white/75 truncate">
                    {rescheduleTarget.property?.title} ({rescheduleTarget.property?.propertyCode})
                  </p>
                </div>
              </div>
              <button
                onClick={closeRescheduleModal}
                className="p-1.5 shrink-0 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleRescheduleSubmit}
              className="p-6 space-y-5 overflow-y-auto"
            >
              {/* In-Modal Error Alert */}
              {modalError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start justify-between gap-2.5 text-xs font-medium">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{modalError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearModalError}
                    className="text-red-500 hover:text-red-700 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Current Schedule Reference Bar */}
              <div className="p-3.5 rounded-xl bg-surface border border-border-light flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-text-secondary font-medium">
                  Current Appointment:
                </span>
                <span className="font-bold text-text-primary flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold" />
                  {new Date(rescheduleTarget.scheduledAt).toLocaleDateString(
                    "en-GB",
                    {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )}{" "}
                  at{" "}
                  {new Date(rescheduleTarget.scheduledAt).toLocaleTimeString(
                    "en-US",
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </span>
              </div>

              {/* Interactive Date & Field Window Scheduler */}
              <DateTimeScheduler
                label="Select New Preferred Date & Time *"
                value={rescheduleDate}
                onChange={setRescheduleDate}
              />

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Reason for Rescheduling (Optional)
                </label>
                <textarea
                  rows={2}
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                  placeholder="Let your field consultant know why you are moving the date..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div className="pt-2 border-t border-bg-elevated flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeRescheduleModal}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isRescheduling || !rescheduleDate}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light disabled:opacity-50 shadow-xs transition-colors"
                >
                  {isRescheduling ? "Updating Schedule..." : "Confirm New Schedule"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: SUBMIT INSPECTION RATING & FEEDBACK             */}
      {/* ======================================================== */}
      {feedbackTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-serif-display text-lg text-white">
                  Rate Field Inspection Experience
                </h3>
                <p className="text-[11px] text-white/75 truncate">
                  {feedbackTarget.property?.title}
                </p>
              </div>
              <button
                onClick={closeFeedbackModal}
                className="p-1.5 shrink-0 rounded-lg text-white/75 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFeedbackSubmit} className="p-6 space-y-4">
              {/* In-Modal Error Alert */}
              {modalError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start justify-between gap-2.5 text-xs font-medium">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{modalError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearModalError}
                    className="text-red-500 hover:text-red-700 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-text-primary mb-2">
                  Overall Site Visit & Consultant Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`p-2.5 rounded-xl border transition-all ${
                        star <= rating
                          ? "bg-gold-pale border-gold text-gold"
                          : "bg-surface border-border-light text-text-muted"
                      }`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating ? "fill-gold" : ""
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Written Review & Observations *
                </label>
                <textarea
                  rows={4}
                  required
                  minLength={5}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share your feedback on the consultant's professionalism, boundary clarity, and site access..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeFeedbackModal}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingFeedback}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-gold text-text-primary hover:bg-gold-light disabled:opacity-50"
                >
                  {isSubmittingFeedback ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: SCHEDULE NEW SITE INSPECTION                    */}
      {/* ======================================================== */}
      {isNewBookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-md w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold">
                  <Building2 className="w-4 h-4 shrink-0" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif-display text-base md:text-lg leading-tight text-white">
                    Request Physical Site Inspection
                  </h3>
                  <p className="text-[11px] text-white/75 mt-1">
                    Book an escorted boundary & title verification visit with our corridor officers
                  </p>
                </div>
              </div>
              <button
                onClick={closeNewBookingModal}
                className="p-1.5 shrink-0 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateInspectionSubmit}
              className="p-6 space-y-5 overflow-y-auto"
            >
              {/* In-Modal Error Alert */}
              {modalError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start justify-between gap-2.5 text-xs font-medium">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{modalError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearModalError}
                    className="text-red-500 hover:text-red-700 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Target Property Selection */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-text-primary">
                  Select Target Property or Enter Property ID *
                </label>

                {selectableProperties.length > 0 && (
                  <CustomSelect
                    value={
                      selectableProperties.some(
                        (p) => p.id === newBookingPropertyId
                      )
                        ? newBookingPropertyId
                        : ""
                    }
                    onChange={(val) => {
                      if (val) {
                        setNewBookingPropertyId(val);
                      }
                    }}
                    placeholder="-- Choose from Saved or Verified Properties --"
                    options={selectableProperties.map((prop) => ({
                      value: prop.id,
                      label: `${prop.isSaved ? "★ " : ""}${prop.title} (${prop.location})`,
                      badge: prop.code,
                    }))}
                  />
                )}

                {savedProperties.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] text-text-secondary flex items-center gap-1">
                      <Bookmark className="w-3 h-3 text-gold" />
                      Saved Portfolio Quick-Select:
                    </span>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {savedProperties.map((prop) => {
                        const isSelected =
                          newBookingPropertyId === prop.id ||
                          newBookingPropertyId === prop.propertyCode;
                        return (
                          <button
                            key={prop.id}
                            type="button"
                            onClick={() => setNewBookingPropertyId(prop.id)}
                            className={`px-3 py-1.5 rounded-xl border text-left text-xs transition-all shrink-0 ${
                              isSelected
                                ? "bg-green text-white border-green shadow-xs"
                                : "bg-surface text-text-primary border-border-light hover:border-green/40"
                            }`}
                          >
                            <span className="block font-bold leading-tight truncate max-w-[180px]">
                              {prop.title}
                            </span>
                            <span
                              className={`block text-[10px] font-mono ${
                                isSelected ? "text-gold-light" : "text-text-muted"
                              }`}
                            >
                              {prop.propertyCode} • {prop.city}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  required
                  value={newBookingPropertyId}
                  onChange={(e) => setNewBookingPropertyId(e.target.value)}
                  placeholder="Or paste Property UUID / Code directly"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              {/* Industry-Standard Date & Field Window Scheduler */}
              <DateTimeScheduler
                label="Preferred Inspection Date & Time *"
                value={newBookingDate}
                onChange={setNewBookingDate}
              />

              {/* Meeting Point with Quick Presets */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-text-primary">
                  Preferred Meeting / Pickup Point (Optional)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MEETING_LOCATION_PRESETS.map((preset) => {
                    const active = newBookingLocation === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setNewBookingLocation(preset)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                          active
                            ? "bg-green/10 border-green text-green font-bold"
                            : "bg-surface border-border-light text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={newBookingLocation}
                  onChange={(e) => setNewBookingLocation(e.target.value)}
                  placeholder="Or type a custom pickup address or landmark..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Special Instructions / Survey Demarcation Notes
                </label>
                <textarea
                  rows={2}
                  value={newBookingNotes}
                  onChange={(e) => setNewBookingNotes(e.target.value)}
                  placeholder="Mention if your surveyor or legal counsel will accompany you..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div className="pt-2 border-t border-bg-elevated flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeNewBookingModal}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating || !newBookingPropertyId.trim() || !newBookingDate}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light disabled:opacity-50 shadow-xs transition-colors"
                >
                  {isCreating ? "Booking Inspection..." : "Request Site Visit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: CONSULTANT FIELD INSPECTION REPORT & DEBRIEF    */}
      {/* ======================================================== */}
      {viewReportTarget && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-border-light max-w-xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3 shrink-0 border-b border-gold/30">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shadow-xs">
                  <FileCheck className="w-5 h-5 shrink-0" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light">
                      Field Engineering & Survey Debrief
                    </span>
                    <span className="text-[10px] text-white/50">•</span>
                    <span className="text-[10px] font-mono text-white/80">
                      {viewReportTarget.property?.propertyCode || "NK-PROP"}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-base sm:text-lg text-white leading-tight truncate">
                    {viewReportTarget.property?.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={closeReportModal}
                className="p-1.5 shrink-0 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                title="Close report"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5 overflow-y-auto">
              {/* Telemetry Status Bar */}
              <div className="p-4 rounded-xl bg-surface border border-border-light space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-green/10 text-green border border-green/20">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green" />
                      <span>{viewReportTarget.status}</span>
                    </span>

                    {viewReportTarget.outcome && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-[#8A6D1F] border border-gold/30">
                        Outcome: {viewReportTarget.outcome}
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-text-muted flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    {new Date(viewReportTarget.scheduledAt).toLocaleDateString("en-GB", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-text-secondary pt-1">
                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>
                    {viewReportTarget.location ||
                      `${viewReportTarget.property?.address}, ${viewReportTarget.property?.city}, ${viewReportTarget.property?.state}`}
                  </span>
                </div>
              </div>

              {/* Assigned Field Consultant Card */}
              {viewReportTarget.agent && (
                <div className="p-4 rounded-xl border border-border-light bg-surface/60 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-green text-gold font-bold text-xs flex items-center justify-center shrink-0 border border-gold/30 shadow-xs">
                      {viewReportTarget.agent.firstName?.[0]}
                      {viewReportTarget.agent.lastName?.[0]}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-text-primary truncate">
                        {viewReportTarget.agent.firstName} {viewReportTarget.agent.lastName}
                      </span>
                      <span className="block text-[10px] text-text-secondary">
                        Assigned Corridor Due Diligence Consultant
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {viewReportTarget.agent.phone && (
                      <a
                        href={`tel:${viewReportTarget.agent.phone}`}
                        className="p-2 rounded-lg border border-border-light bg-white hover:bg-bg-elevated text-green transition-colors"
                        title="Call Consultant"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={`mailto:${viewReportTarget.agent.email}`}
                      className="p-2 rounded-lg border border-border-light bg-white hover:bg-bg-elevated text-text-secondary transition-colors"
                      title="Email Consultant"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* Technical Field Report (agentReport) */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-green flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-gold" />
                  <span>Consultant Technical Site Report & Observations</span>
                </span>

                <div className="p-4 rounded-xl bg-green/5 border border-green/20 space-y-2">
                  <p className="text-xs text-text-primary leading-relaxed whitespace-pre-line font-sans">
                    {viewReportTarget.agentReport ||
                      "Field inspection successfully executed. The assigned consultant conducted physical boundary identification, beacon checks, and access road evaluation. Terrain and statutory coordinates were recorded on file."}
                  </p>

                  {viewReportTarget.notes && (
                    <div className="pt-2 border-t border-green/15 text-[11px] text-text-secondary">
                      <span className="font-bold text-text-primary">
                        Client Briefing Memo:{" "}
                      </span>
                      {viewReportTarget.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* Customer Rating & Experience Review */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-text-secondary block">
                  Client Verification Rating & Review
                </span>

                {viewReportTarget.customerRating ? (
                  <div className="p-4 rounded-xl bg-gold-pale/50 border border-gold/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-gold">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-4 h-4 ${
                              idx < (viewReportTarget.customerRating || 0)
                                ? "fill-gold text-gold"
                                : "text-border-light fill-transparent"
                            }`}
                          />
                        ))}
                        <span className="ml-2 font-bold text-xs text-text-primary">
                          {viewReportTarget.customerRating}/5 Verified Client Rating
                        </span>
                      </div>
                      <span className="text-[10px] text-green font-bold uppercase px-2 py-0.5 rounded bg-white border border-green/20">
                        Signed Off
                      </span>
                    </div>

                    {viewReportTarget.customerFeedback && (
                      <p className="text-xs text-text-secondary italic leading-relaxed">
                        &ldquo;{viewReportTarget.customerFeedback}&rdquo;
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-surface border border-border-light flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-semibold text-text-primary">
                        No Client Review Submitted Yet
                      </p>
                      <p className="text-[11px] text-text-secondary">
                        Help us maintain advisory standards by rating your field consultant&apos;s conduct.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const target = viewReportTarget;
                        closeReportModal();
                        openFeedbackModal(target);
                      }}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-gold text-text-primary hover:bg-gold-light shrink-0 transition-colors shadow-xs"
                    >
                      Rate This Visit
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-surface border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const propId = viewReportTarget.property?.id || "";
                  closeReportModal();
                  openNewBookingModal();
                  if (propId) {
                    setNewBookingPropertyId(propId);
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-border-light bg-white hover:bg-bg-elevated text-text-primary transition-colors"
              >
                <CalendarClock className="w-3.5 h-3.5 text-green" />
                <span>Schedule Follow-Up Inspection</span>
              </button>

              <button
                type="button"
                onClick={closeReportModal}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light transition-colors"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
