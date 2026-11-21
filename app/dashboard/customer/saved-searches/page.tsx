"use client";

import React from "react";
import Image from "next/image";
import {
  BellRing,
  Plus,
  Trash2,
  Play,
  Mail,
  Bell,
  MapPin,
  ShieldCheck,
  Building2,
  CheckCircle2,
  AlertCircle,
  X,
  RefreshCw,
} from "lucide-react";
import { useCustomerSavedSearches } from "@/hooks/useCustomerSavedSearches";
import { CustomSelect } from "@/components/ui/CustomSelect";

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
    handleRunSearchMatches,
    matchesData,
    isFetchingMatches,
    actionMessage,
    clearActionMessage,
    modalError,
    clearModalError,
    formatCurrency,
  } = useCustomerSavedSearches();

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
            className="p-2.5 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>

          <button
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors"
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
          <button onClick={clearActionMessage}>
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
              className="h-52 rounded-2xl bg-white border border-border-light animate-pulse"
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
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>Create Your First Search Alert</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedSearches.map((preset) => {
            const isSelected = activeSearchId === preset.id;
            return (
              <div
                key={preset.id}
                className={`rounded-2xl p-5 border transition-all flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? "bg-gold-pale border-green shadow-md"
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
                      className="p-1.5 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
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

                <button
                  onClick={() => handleRunSearchMatches(preset.id)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 text-gold" />
                  <span>Run Live Market Scan</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. LIVE MATCHING PROPERTIES RESULTS PANEL                */}
      {/* ======================================================== */}
      {activeSearchId && (
        <section className="bg-white border border-border-light rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-bg-elevated pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-green block">
                On-Demand Criteria Scan
              </span>
              <h2 className="font-serif-display text-xl text-text-primary">
                Matching Properties for &ldquo;
                {matchesData?.savedSearch?.title || "Selected Alert"}&rdquo; (
                {matchesData?.totalMatches ?? 0})
              </h2>
            </div>
            <button
              onClick={() => setActiveSearchId(null)}
              className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {isFetchingMatches ? (
            <div className="py-12 text-center text-xs text-text-secondary">
              Scanning verified marketplace inventory...
            </div>
          ) : !matchesData?.data?.length ? (
            <div className="py-10 text-center space-y-1">
              <p className="text-sm font-semibold text-text-primary">
                No Published Listings Match Right Now
              </p>
              <p className="text-xs text-text-secondary">
                We will alert you automatically as soon as a matching property is verified and published.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchesData.data.map((prop) => (
                <div
                  key={prop.id}
                  className="rounded-xl border border-border-light overflow-hidden bg-surface flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-36 bg-green">
                      {prop.primaryMedia?.url ? (
                        <Image
                          src={prop.primaryMedia.url}
                          alt={prop.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gold/40">
                          <Building2 className="w-8 h-8" />
                        </div>
                      )}
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-green/90 text-gold text-[9px] font-bold uppercase">
                        {prop.propertyType}
                      </span>
                      {prop.verification?.status === "VERIFIED" && (
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-green/95 text-gold-light border border-gold/40 text-[9px] font-bold uppercase flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-1.5">
                      <span className="text-[10px] font-mono text-text-secondary">
                        {prop.propertyCode}
                      </span>
                      <h4 className="font-serif-display text-base text-text-primary line-clamp-1">
                        {prop.title}
                      </h4>
                      <p className="text-xs text-text-secondary flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gold" />
                        {prop.city}, {prop.state}
                      </p>
                      <div className="pt-2 border-t border-border-light flex items-center justify-between">
                        <strong className="text-sm font-bold text-green">
                          {formatCurrency(prop.activeListing?.price)}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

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
                className="text-white/75 hover:text-white"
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
                    className="text-red-500 hover:text-red-700 shrink-0"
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
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light disabled:opacity-50"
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

