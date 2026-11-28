"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bookmark,
  Search,
  MapPin,
  ShieldCheck,
  Trash2,
  CalendarCheck,
  Building2,
  BedDouble,
  Bath,
  Maximize2,
  CheckCircle2,
  AlertCircle,
  X,
  RefreshCw,
  FileCheck,
} from "lucide-react";
import { useCustomerFavorites } from "@/hooks/useCustomerFavorites";
import { CadastralVerificationModal } from "@/components/ui/CadastralVerificationModal";
import { DateTimeScheduler } from "@/components/ui/DateTimeScheduler";

export default function CustomerFavoritesPage() {
  const [selectedVerificationProperty, setSelectedVerificationProperty] =
    useState<{
      id: string;
      title: string;
      code: string;
      location: string;
    } | null>(null);

  const {
    favorites,
    totalCount,
    searchTerm,
    setSearchTerm,
    propertyTypeFilter,
    setPropertyTypeFilter,
    isLoading,
    isFetching,
    refetch,
    handleRemoveFavorite,
    isRemoving,
    quickInspectItem,
    setQuickInspectItem,
    inspectDate,
    setInspectDate,
    inspectNotes,
    setInspectNotes,
    handleBookQuickInspection,
    isBookingInspection,
    actionMessage,
    clearActionMessage,
    formatPrice,
  } = useCustomerFavorites();

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. PAGE HEADER                                           */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <Bookmark className="w-4 h-4 text-gold" />
            <span>Curated Acquisition Shortlist ({totalCount})</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-text-primary mt-1">
            Saved Portfolio & Watchlist
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Monitor commercial pricing, title verification status, and land specifications for properties you have bookmarked for due diligence.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2.5 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary"
            title="Refresh watchlist"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>

          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors"
          >
            <Search className="w-4 h-4 text-gold" />
            <span>Discover More Parcels</span>
          </Link>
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
      {/* 2. FILTER & SEARCH BAR                                   */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { key: "ALL", label: "All Asset Classes" },
            { key: "LAND", label: "Land Parcels" },
            { key: "HOUSE", label: "Houses & Villas" },
            { key: "APARTMENT", label: "Apartments" },
            { key: "COMMERCIAL", label: "Commercial" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setPropertyTypeFilter(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                propertyTypeFilter === tab.key
                  ? "bg-green text-white"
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
            placeholder="Filter saved properties..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border-light text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-green"
          />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. SAVED PROPERTIES GRID                                 */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 rounded-2xl bg-white border border-border-light animate-pulse"
            />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="bg-white border border-border-light rounded-2xl p-12 text-center shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto mb-4 text-green">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="font-serif-display text-xl text-text-primary">
            No Saved Properties in Watchlist
          </h3>
          <p className="text-xs text-text-secondary max-w-md mx-auto mt-1.5 mb-6">
            Bookmark verified properties across Abuja, Lagos, and Port Harcourt to compare valuations and schedule coordinated site inspections.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light"
          >
            <Search className="w-4 h-4 text-gold" />
            <span>Explore Verified Marketplace</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav) => {
            const p = fav.property;
            return (
              <div
                key={p.id}
                className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Image Banner */}
                  <div className="relative h-48 bg-green overflow-hidden">
                    {p.primaryMedia?.url ? (
                      <Image
                        src={p.primaryMedia.url}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gold/40">
                        <Building2 className="w-12 h-12" />
                      </div>
                    )}

                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-green/90 text-gold font-bold text-[10px] uppercase tracking-wider backdrop-blur-xs">
                        {p.propertyType}
                      </span>
                      {p.activeListing?.listingType && (
                        <span className="px-2.5 py-1 rounded-lg bg-white/95 text-text-primary font-bold text-[10px] uppercase tracking-wider">
                          FOR {p.activeListing.listingType}
                        </span>
                      )}
                    </div>

                    {p.verification?.status === "VERIFIED" && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedVerificationProperty({
                            id: p.id,
                            title: p.title,
                            code: p.propertyCode,
                            location: `${p.address}, ${p.city}, ${p.state}`,
                          });
                        }}
                        className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-green/95 text-gold-light border border-gold/40 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 hover:scale-105 transition-transform shadow-xs cursor-pointer"
                        title="Click to inspect Cadastral Title & Legal Ledger"
                      >
                        <ShieldCheck className="w-3 h-3" />
                        <span>Verified Title</span>
                      </button>
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono text-text-secondary">
                      <span>{p.propertyCode}</span>
                      <span>
                        Saved{" "}
                        {new Date(fav.savedAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-lg text-text-primary line-clamp-1">
                      {p.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span className="truncate">
                        {p.address}, {p.city}, {p.state}
                      </span>
                    </div>

                    {/* Specs Row */}
                    <div className="pt-2 flex items-center gap-4 text-xs text-text-secondary">
                      {p.bedrooms !== null && (
                        <span className="flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-text-muted" />
                          {p.bedrooms} Beds
                        </span>
                      )}
                      {p.bathrooms !== null && (
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-text-muted" />
                          {p.bathrooms} Baths
                        </span>
                      )}
                      {p.landSize && (
                        <span className="flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5 text-text-muted" />
                          {Number(p.landSize).toLocaleString()}{" "}
                          {p.landSizeUnit || "SQM"}
                        </span>
                      )}
                    </div>

                    <div className="pt-3 border-t border-bg-elevated flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-text-muted block">
                          Guide Valuation
                        </span>
                        <strong className="font-serif-display text-lg text-green">
                          {formatPrice(
                            p.activeListing?.price,
                            p.activeListing?.currency || "NGN"
                          )}
                        </strong>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedVerificationProperty({
                            id: p.id,
                            title: p.title,
                            code: p.propertyCode,
                            location: `${p.address}, ${p.city}, ${p.state}`,
                          })
                        }
                        className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-surface border border-border-light hover:border-gold/50 text-text-secondary hover:text-green transition-colors flex items-center gap-1 cursor-pointer"
                        title="Inspect Cadastral Title & Legal Ledger"
                      >
                        <ShieldCheck className="w-3 h-3 text-gold" />
                        <span>{p.verification?.riskLevel || "LOW"} RISK</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 pb-5 pt-0 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedVerificationProperty({
                        id: p.id,
                        title: p.title,
                        code: p.propertyCode,
                        location: `${p.address}, ${p.city}, ${p.state}`,
                      })
                    }
                    className="py-2.5 px-3 rounded-xl border border-border-light bg-surface hover:bg-gold/15 text-gold hover:border-gold/40 transition-colors flex items-center justify-center gap-1.5"
                    title="Inspect Statutory Title & Cadastral Ledger"
                  >
                    <FileCheck className="w-3.5 h-3.5 text-green" />
                    <span className="text-xs font-bold text-text-primary hidden sm:inline">Title Ledger</span>
                  </button>

                  <button
                    onClick={() => setQuickInspectItem(fav)}
                    className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors flex items-center justify-center gap-1.5"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 text-gold" />
                    <span>Book Site Visit</span>
                  </button>

                  <button
                    onClick={() => handleRemoveFavorite(p.id)}
                    disabled={isRemoving}
                    className="p-2.5 rounded-xl border border-border-light text-text-secondary hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors"
                    title="Remove from watchlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================== */}
      {/* QUICK SITE INSPECTION MODAL                              */}
      {/* ======================================================== */}
      {quickInspectItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between">
              <div>
                <h3 className="font-serif-display text-lg">
                  Schedule Site Visit
                </h3>
                <p className="text-[11px] text-white/75 truncate max-w-xs">
                  {quickInspectItem.property.title}
                </p>
              </div>
              <button
                onClick={() => setQuickInspectItem(null)}
                className="text-white/75 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookQuickInspection} className="p-6 space-y-4">
              <DateTimeScheduler
                label="Preferred Date & Time *"
                value={inspectDate}
                onChange={setInspectDate}
              />

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Inspection Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={inspectNotes}
                  onChange={(e) => setInspectNotes(e.target.value)}
                  placeholder="Any specific documents or survey points you want to review on site..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setQuickInspectItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isBookingInspection || !inspectDate}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light disabled:opacity-50"
                >
                  {isBookingInspection ? "Scheduling..." : "Confirm Visit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* CADASTRAL TITLE & LEGAL VERIFICATION DOSSIER MODAL       */}
      {/* ======================================================== */}
      <CadastralVerificationModal
        propertyId={selectedVerificationProperty?.id || null}
        propertyTitle={selectedVerificationProperty?.title}
        propertyCode={selectedVerificationProperty?.code}
        propertyLocation={selectedVerificationProperty?.location}
        onClose={() => setSelectedVerificationProperty(null)}
        onBookInspection={(propId) => {
          const match = favorites.find((f) => f.property?.id === propId);
          if (match) {
            setQuickInspectItem(match);
          }
        }}
      />
    </div>
  );
}

