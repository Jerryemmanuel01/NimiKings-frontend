"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BellRing,
  Plus,
  Trash2,
  Mail,
  Bell,
  MapPin,
  ShieldCheck,
  Building2,
  CheckCircle2,
  AlertCircle,
  X,
  RefreshCw,
  Sparkles,
  Calendar,
  MessageSquare,
  FileCheck,
  BedDouble,
  Bath,
} from "lucide-react";
import { useCustomerSavedSearches } from "@/hooks/useCustomerSavedSearches";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { CadastralVerificationModal } from "@/components/ui/CadastralVerificationModal";

const PROPERTY_TYPE_OPTIONS = [
  { value: "", label: "Any Asset Type" },
  { value: "LAND", label: "Land Parcel", badge: "Land" },
  { value: "HOUSE", label: "House / Villa", badge: "Residential" },
  { value: "APARTMENT", label: "Apartment", badge: "Residential" },
  { value: "COMMERCIAL", label: "Commercial", badge: "Commercial" },
  { value: "MIXED_USE", label: "Mixed Use", badge: "Mixed" },
];

const LISTING_TYPE_OPTIONS = [
  { value: "SALE", label: "For Outright Sale" },
  { value: "LEASE", label: "Commercial Lease" },
  { value: "RENT", label: "Rent" },
];

export default function CustomerSavedSearchesPage() {
  const {
    savedSearches,
    isLoading,
    isFetching,
    refetch,
    isCreateOpen,
    setIsCreateOpen,
    title,
    setTitle,
    propertyType,
    setPropertyType,
    listingType,
    setListingType,
    city,
    setCity,
    state,
    setState,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    bedrooms,
    setBedrooms,
    notifyEmail,
    setNotifyEmail,
    notifyPush,
    setNotifyPush,
    handleCreateSearch,
    isCreating,
    handleDeleteSearch,
    isDeleting,
    activeSearchId,
    setActiveSearchId,
    activePreset,
    handleRunSearchMatches,
    matchesData,
    isFetchingMatches,
    actionMessage,
    clearActionMessage,
    modalError,
    clearModalError,
    formatCurrency,
  } = useCustomerSavedSearches();

  // State for inspecting legal title dossier for any matched property
  const [selectedVerificationProperty, setSelectedVerificationProperty] =
    useState<{
      id: string;
      title: string;
      code?: string;
      location?: string;
    } | null>(null);

  // Keyboard accessibility: dismiss modals / drawers on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedVerificationProperty) {
          setSelectedVerificationProperty(null);
        } else if (activeSearchId) {
          setActiveSearchId(null);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSearchId, selectedVerificationProperty, setActiveSearchId]);

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. PAGE HEADER                                           */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <BellRing className="w-4 h-4 text-gold" />
            <span>Automated Market Intelligence</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-text-primary mt-1">
            Saved Searches & Acquisition Alerts
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Configure custom acquisition criteria across Nigerian corridors and execute instant live market scans or receive automated email/push alerts.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2.5 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary transition-colors cursor-pointer"
            title="Refresh saved presets"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>

          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>Create Alert Preset</span>
          </button>
        </div>
      </div>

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
          <button onClick={clearActionMessage} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. SAVED SEARCHES GRID                                   */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-56 rounded-2xl bg-white border border-border-light animate-pulse"
            />
          ))}
        </div>
      ) : savedSearches.length === 0 ? (
        <div className="bg-white border border-border-light rounded-2xl p-12 text-center shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto mb-4 text-green">
            <BellRing className="w-6 h-6" />
          </div>
          <h3 className="font-serif-display text-xl text-text-primary">
            No Saved Search Alerts Configured
          </h3>
          <p className="text-xs text-text-secondary max-w-md mx-auto mt-1.5 mb-6">
            Create a saved search preset for your target locations, asset classes, and price brackets so you never miss newly verified parcels.
          </p>
          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>Create Your First Search Alert</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedSearches.map((preset) => {
            const isSelected = activeSearchId === preset.id;
            const isScanningThis =
              isFetchingMatches && activeSearchId === preset.id;

            return (
              <div
                key={preset.id}
                className={`rounded-2xl p-5 border transition-all flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? "bg-gold/10 border-green shadow-md ring-1 ring-green/20"
                    : "bg-white border-border-light shadow-xs hover:shadow-md"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif-display text-lg text-text-primary">
                      {preset.title}
                    </h3>
                    <button
                      onClick={() => handleDeleteSearch(preset.id)}
                      disabled={isDeleting}
                      className="p-1.5 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete preset"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Criteria Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {preset.propertyType && (
                      <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-lg bg-green text-gold">
                        {preset.propertyType}
                      </span>
                    )}
                    {preset.listingType && (
                      <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-lg bg-green/10 text-green">
                        FOR {preset.listingType}
                      </span>
                    )}
                    {(preset.city || preset.state) && (
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-lg bg-surface border border-border-light text-text-secondary">
                        {[preset.city, preset.state].filter(Boolean).join(", ")}
                      </span>
                    )}
                    {preset.bedrooms && (
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-lg bg-surface border border-border-light text-text-secondary">
                        {preset.bedrooms}+ Beds
                      </span>
                    )}
                  </div>

                  {/* Price Bracket */}
                  <div className="p-3 rounded-xl bg-surface border border-border-light flex items-center justify-between text-xs">
                    <span className="text-text-secondary">Price Range:</span>
                    <strong className="text-text-primary">
                      {formatCurrency(preset.minPrice)} –{" "}
                      {formatCurrency(preset.maxPrice)}
                    </strong>
                  </div>

                  {/* Alert Channels */}
                  <div className="flex items-center gap-3 text-[11px] text-text-secondary">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        preset.notifyEmail
                          ? "text-green font-semibold"
                          : "opacity-50"
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email Digest {preset.notifyEmail ? "On" : "Off"}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        preset.notifyPush
                          ? "text-green font-semibold"
                          : "opacity-50"
                      }`}
                    >
                      <Bell className="w-3.5 h-3.5" />
                      In-App Push {preset.notifyPush ? "On" : "Off"}
                    </span>
                  </div>
                </div>

                {/* Primary Action Button: View Matched Properties */}
                <button
                  type="button"
                  onClick={() => handleRunSearchMatches(preset.id)}
                  disabled={isScanningThis}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white transition-colors flex items-center justify-center gap-2 group cursor-pointer shadow-xs"
                >
                  {isScanningThis ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 text-gold animate-spin" />
                      <span>Scanning Corridors...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-gold group-hover:scale-110 transition-transform" />
                      <span>View Matched Properties</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. SLIDE-OVER DRAWER: LIVE MATCHED PROPERTIES            */}
      {/* ======================================================== */}
      <AnimatePresence>
        {activeSearchId && (
          <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
            {/* Animated Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => setActiveSearchId(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Slide-Over Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="relative z-10 bg-[#F9FAFB] w-full max-w-2xl h-full shadow-2xl border-l border-border-light flex flex-col justify-between overflow-hidden"
            >
              {/* Drawer Top Bar */}
              <div className="p-6 bg-green text-white shrink-0 shadow-md border-b border-gold/20">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gold">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      <span>Live Real-Time Market Scan</span>
                    </div>
                    <h2 className="font-serif-display text-xl sm:text-2xl mt-1 text-white truncate">
                      {matchesData?.savedSearch?.title ||
                        activePreset?.title ||
                        "Matching Properties"}
                    </h2>
                    <p className="text-xs text-white/70 mt-0.5">
                      Verified marketplace inventory matching this acquisition preset
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() =>
                        activeSearchId && handleRunSearchMatches(activeSearchId)
                      }
                      disabled={isFetchingMatches}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                      title="Re-run criteria scan"
                    >
                      <RefreshCw
                        className={`w-4 h-4 text-gold ${
                          isFetchingMatches ? "animate-spin" : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => setActiveSearchId(null)}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                      title="Close drawer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Criteria Filter Summary Chips */}
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-full bg-gold text-green font-bold text-xs">
                    {matchesData?.totalMatches ?? 0} Matched Assets
                  </span>
                  {activePreset?.propertyType && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-gold font-medium">
                      {activePreset.propertyType}
                    </span>
                  )}
                  {activePreset?.listingType && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-white/90 font-medium">
                      For {activePreset.listingType}
                    </span>
                  )}
                  {(activePreset?.city || activePreset?.state) && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-white/80 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gold" />
                      {[activePreset.city, activePreset.state]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  )}
                  {(activePreset?.minPrice || activePreset?.maxPrice) && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-white/80">
                      {formatCurrency(activePreset.minPrice)} –{" "}
                      {formatCurrency(activePreset.maxPrice)}
                    </span>
                  )}
                  {activePreset?.bedrooms && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-white/80">
                      {activePreset.bedrooms}+ Beds
                    </span>
                  )}
                </div>
              </div>

              {/* Drawer Body (Scrollable) */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {isFetchingMatches ? (
                  <div className="py-20 text-center space-y-4">
                    <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-gold/30 animate-ping" />
                      <div className="w-12 h-12 rounded-full bg-green text-gold flex items-center justify-center shadow-lg">
                        <RefreshCw className="w-6 h-6 animate-spin" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-serif-display text-base text-text-primary">
                        Scanning Institutional Marketplace
                      </h4>
                      <p className="text-xs text-text-secondary mt-1">
                        Cross-referencing verified title ledgers against acquisition criteria...
                      </p>
                    </div>
                  </div>
                ) : !matchesData?.data?.length ? (
                  <div className="bg-white border border-border-light rounded-2xl p-8 text-center space-y-4 shadow-xs">
                    <div className="w-14 h-14 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto text-green">
                      <BellRing className="w-6 h-6 text-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif-display text-lg text-text-primary">
                        No Active Listings Currently Match
                      </h4>
                      <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
                        There are no published properties matching this exact combination in the live marketplace today. Our acquisition surveyors verify new corridors weekly.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-gold/10 border border-gold/25 max-w-md mx-auto text-left flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-green shrink-0 mt-0.5" />
                      <div className="text-xs text-text-primary">
                        <strong className="block font-semibold text-green">
                          Automated Alerts Armed
                        </strong>
                        <span>
                          As soon as a property matching this criteria is vetted and published, you will receive an instant notification via {activePreset?.notifyEmail ? "Email Digest" : ""}{activePreset?.notifyEmail && activePreset?.notifyPush ? " and " : ""}{activePreset?.notifyPush ? "In-App Push Alert" : ""}.
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-text-secondary px-1">
                      <span>
                        Showing <strong>{matchesData.data.length}</strong> verified properties
                      </span>
                      <span className="text-[10px] uppercase font-bold text-green tracking-wider">
                        Real-Time Verification Live
                      </span>
                    </div>

                    <div className="space-y-4">
                      {matchesData.data.map((prop) => (
                        <div
                          key={prop.id}
                          className="bg-white rounded-2xl border border-border-light shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                        >
                          <div>
                            {/* Card Media Header */}
                            <div className="relative h-44 bg-green">
                              {prop.primaryMedia?.url ? (
                                <Image
                                  src={prop.primaryMedia.url}
                                  alt={prop.title}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gold/40">
                                  <Building2 className="w-10 h-10" />
                                </div>
                              )}

                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                              {/* Asset Class & Listing Type Chips */}
                              <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                                <span className="px-2.5 py-1 rounded-md bg-green/95 text-gold text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs shadow-xs">
                                  {prop.propertyType}
                                </span>
                                {prop.activeListing?.listingType && (
                                  <span className="px-2 py-1 rounded-md bg-black/60 text-white text-[10px] font-semibold uppercase tracking-wider backdrop-blur-xs">
                                    FOR {prop.activeListing.listingType}
                                  </span>
                                )}
                              </div>

                              {/* Verification Pill / Risk Pill */}
                              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                                {prop.verification?.status === "VERIFIED" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSelectedVerificationProperty({
                                        id: prop.id,
                                        title: prop.title,
                                        code: prop.propertyCode,
                                        location: `${prop.city}, ${prop.state}`,
                                      })
                                    }
                                    className="px-2.5 py-1 rounded-md bg-green/95 text-gold-light border border-gold/40 text-[10px] font-bold uppercase flex items-center gap-1 shadow-xs hover:scale-105 transition-transform cursor-pointer"
                                    title="Click to view full Cadastral Title & Legal Ledger"
                                  >
                                    <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                                    <span>Verified Title</span>
                                  </button>
                                )}
                                {prop.verification?.riskLevel && (
                                  <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[9px] font-semibold uppercase">
                                    {prop.verification.riskLevel} Risk
                                  </span>
                                )}
                              </div>

                              {/* Bottom Overlay Info */}
                              <div className="absolute bottom-3 left-3 right-3 flex items-baseline justify-between text-white">
                                <span className="text-[10px] font-mono font-medium tracking-wider text-gold-light bg-black/50 px-2 py-0.5 rounded backdrop-blur-xs">
                                  {prop.propertyCode}
                                </span>
                                <strong className="text-base font-serif-display text-white drop-shadow-md">
                                  {formatCurrency(prop.activeListing?.price)}
                                </strong>
                              </div>
                            </div>

                            {/* Card Content Details */}
                            <div className="p-4 space-y-2.5">
                              <div>
                                <h4 className="font-serif-display text-base text-text-primary line-clamp-1">
                                  {prop.title}
                                </h4>
                                <p className="text-xs text-text-secondary flex items-center gap-1 mt-0.5">
                                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                                  <span className="truncate">
                                    {prop.address ? `${prop.address}, ` : ""}
                                    {prop.city}, {prop.state}
                                  </span>
                                </p>
                              </div>

                              {/* Attributes */}
                              {(prop.bedrooms || prop.bathrooms) && (
                                <div className="flex items-center gap-3 text-xs text-text-secondary pt-1">
                                  {prop.bedrooms && (
                                    <span className="inline-flex items-center gap-1">
                                      <BedDouble className="w-3.5 h-3.5 text-green" />
                                      {prop.bedrooms} Bedrooms
                                    </span>
                                  )}
                                  {prop.bathrooms && (
                                    <span className="inline-flex items-center gap-1">
                                      <Bath className="w-3.5 h-3.5 text-green" />
                                      {prop.bathrooms} Baths
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Direct Actions Bar */}
                          <div className="p-3 bg-surface border-t border-border-light flex flex-wrap sm:flex-nowrap items-center gap-2">
                            {/* Action 1: Schedule Visit */}
                            <Link
                              href={`/dashboard/customer/inspections?propertyId=${prop.id}&code=${prop.propertyCode}&title=${encodeURIComponent(
                                prop.title
                              )}`}
                              className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                              title="Schedule an in-person or virtual site inspection"
                            >
                              <Calendar className="w-3.5 h-3.5 text-gold" />
                              <span>Schedule Visit</span>
                            </Link>

                            {/* Action 2: Enquire */}
                            <Link
                              href={`/dashboard/customer/enquiries?propertyId=${prop.id}&code=${prop.propertyCode}&title=${encodeURIComponent(
                                prop.title
                              )}`}
                              className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-white border border-border-light hover:border-gold hover:text-green text-text-primary transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                              title="Submit an advisory inquiry to your assigned consultant"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-gold" />
                              <span>Enquire</span>
                            </Link>

                            {/* Action 3: View Cadastral Title Dossier */}
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedVerificationProperty({
                                  id: prop.id,
                                  title: prop.title,
                                  code: prop.propertyCode,
                                  location: `${prop.city}, ${prop.state}`,
                                })
                              }
                              className="py-2 px-3 rounded-xl text-xs font-bold bg-surface border border-border-light hover:border-gold/50 text-text-secondary hover:text-green hover:bg-gold/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                              title="Inspect Cadastral Title & Legal Ledger"
                            >
                              <FileCheck className="w-3.5 h-3.5 text-green" />
                              <span className="hidden sm:inline">Title Dossier</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="p-4 bg-white border-t border-border-light flex items-center justify-between text-xs text-text-secondary shrink-0">
                <span className="flex items-center gap-1.5 text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-green shrink-0" />
                  <span>Vetted under Nimi Kings Regulatory Land Protocol</span>
                </span>
                <button
                  onClick={() => setActiveSearchId(null)}
                  className="px-4 py-1.5 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface border border-border-light cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* 4. CADASTRAL TITLE & LEGAL VERIFICATION DOSSIER MODAL    */}
      {/* ======================================================== */}
      <CadastralVerificationModal
        propertyId={selectedVerificationProperty?.id || null}
        propertyTitle={selectedVerificationProperty?.title}
        propertyCode={selectedVerificationProperty?.code}
        propertyLocation={selectedVerificationProperty?.location}
        onClose={() => setSelectedVerificationProperty(null)}
        onBookInspection={(propId) => {
          window.location.href = `/dashboard/customer/inspections?propertyId=${propId}`;
        }}
      />

      {/* ======================================================== */}
      {/* MODAL: CREATE SAVED SEARCH ALERT                         */}
      {/* ======================================================== */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BellRing className="w-4 h-4 text-gold" />
                <h3 className="font-serif-display text-lg">
                  New Saved Search & Market Alert
                </h3>
              </div>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="text-white/75 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSearch} className="p-6 space-y-4">
              {modalError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start justify-between gap-2.5 text-xs font-medium">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{modalError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearModalError}
                    className="text-red-500 hover:text-red-700 shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Alert Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Maitama Commercial Land or Lekki 4-Bed Villas"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <CustomSelect
                  label="Property Type"
                  value={propertyType}
                  onChange={setPropertyType}
                  placeholder="Any Asset Type"
                  options={PROPERTY_TYPE_OPTIONS}
                />

                <CustomSelect
                  label="Listing Type"
                  value={listingType}
                  onChange={setListingType}
                  options={LISTING_TYPE_OPTIONS}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    City / District
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Maitama, Guzape, Lekki"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    State
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. FCT, Lagos, Rivers"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    Min Price (NGN)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="50000000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    Max Price (NGN)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="250000000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    Min Bedrooms
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    placeholder="e.g. 4"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-6">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-text-primary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.checked)}
                    className="rounded border-border-light text-green"
                  />
                  <span>Email Alert Digests</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-text-primary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyPush}
                    onChange={(e) => setNotifyPush(e.target.checked)}
                    className="rounded border-border-light text-green"
                  />
                  <span>In-App Notifications</span>
                </label>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light disabled:opacity-50 cursor-pointer shadow-xs"
                >
                  {isCreating ? "Saving..." : "Save Search Preset"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
