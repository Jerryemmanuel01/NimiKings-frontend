"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyFiltersBar } from "@/components/properties/PropertyFiltersBar";
import { PropertyFilters } from "@/types/property";
import { usePropertyFilters } from "@/hooks/usePropertyFilters";
import { useGetLocationAggregationsQuery } from "@/lib/features/property-search/propertySearchApi";
import { SearchX, ShieldAlert, Sparkles, Building2, MapPin, CheckCircle2 } from "lucide-react";

export default function PropertiesCatalogPage() {
  const { filters, setFilters, properties, isLoading, isError, totalCount } = usePropertyFilters();
  const { data: locationData } = useGetLocationAggregationsQuery();

  return (
    <div className="bg-[#FAF9F5] text-[#1C1916] min-h-screen">
      {/* 1. HERO */}
      <PageHero
        compact
        label="Property Network"
        title="Verified Land & Property Parcels Across Nigeria."
        description="Every listing in our network undergoes multi-source title verification, boundary survey matching, and algorithmic investment scoring before publication."
        bgImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1800&q=90"
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-200 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              100% Pre-Vetted Documents
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#C9A84C]/20 text-[#E8C96A] border border-[#C9A84C]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
              Proprietary Investment Scores
            </span>
          </div>
        }
      />

      {/* 2. CATALOG CONTAINER */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto" aria-label="Properties catalog">
        {/* Dynamic Location & State Quick-Filter Facets */}
        {locationData?.states && locationData.states.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#0A6033]" />
              Major Corridors:
            </span>
            <button
              onClick={() => setFilters((prev) => ({ ...prev, corridor: "all" }))}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                filters.corridor === "all" || !filters.corridor
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : "bg-white border border-[#E8E4DC] text-[#1C1916] hover:bg-[#FAF9F5]"
              }`}
            >
              All Regions ({totalCount})
            </button>
            {locationData.states.map((s) => {
              const corridorKey = s.state.toLowerCase();
              const isSelected = (filters.corridor || "").toLowerCase() === corridorKey;
              return (
                <button
                  key={s.state}
                  onClick={() => setFilters((prev) => ({ ...prev, corridor: corridorKey }))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#0A6033] text-white shadow-sm"
                      : "bg-white border border-[#E8E4DC] text-[#1C1916] hover:bg-[#FAF9F5]"
                  }`}
                >
                  <span>{s.state}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#0A6033]/10 text-[#0A6033]"
                    }`}
                  >
                    {s.count}
                  </span>
                </button>
              );
            })}
            {locationData.verifiedPropertiesCount > 0 && (
              <span className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#0A6033] bg-[#0A6033]/10 px-3 py-1 rounded-full border border-[#0A6033]/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A84C]" />
                {locationData.verifiedPropertiesCount} Cadastrally Verified
              </span>
            )}
          </div>
        )}

        {/* Filters Bar */}
        <PropertyFiltersBar
          filters={filters}
          onChange={setFilters}
          totalResults={properties.length}
        />

        {/* Content State Handling */}
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 border-3 border-[#0A6033] border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-sm font-semibold text-[#5A5651]">
              Querying verified properties network...
            </p>
          </div>
        ) : isError ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center max-w-lg mx-auto">
            <ShieldAlert className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <h3 className="font-serif-display text-xl text-red-900 mb-2">
              Unable to load listings
            </h3>
            <p className="text-xs text-red-700 leading-relaxed mb-4">
              We experienced a temporary network difficulty fetching the live property registry.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg text-xs font-bold bg-red-600 text-white"
            >
              Retry
            </button>
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white border border-[#E8E4DC] rounded-2xl p-12 text-center max-w-xl mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-center mx-auto mb-4 text-[#9B9490]">
              <SearchX className="w-8 h-8" />
            </div>
            <h3 className="font-serif-display text-2xl text-[#1C1916] mb-2">
              No matching properties found
            </h3>
            <p className="text-sm text-[#5A5651] leading-relaxed mb-6">
              We couldn&apos;t find any verified listings matching your current filter criteria.
              Try adjusting your corridor or lowering the investment score threshold.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() =>
                  setFilters({
                    corridor: "all",
                    propertyType: "all",
                    minScore: undefined,
                    sortBy: "score_desc",
                    searchQuery: "",
                  })
                }
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FAF9F5] border border-[#E8E4DC] text-[#1C1916] hover:bg-[#E8E4DC] transition-colors"
              >
                Clear Filters
              </button>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors"
              >
                Submit a Custom Property Brief
              </Link>
            </div>
          </div>
        ) : (
          /* Property Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        )}

        {/* Custom Sourcing Banner */}
        <div className="mt-16 bg-[#0A6033] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C9A84C] block mb-2">
              Need Something Specific?
            </span>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-normal leading-tight text-white">
              Looking for a specific corridor or acreage?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
              Our sourcing team operates on the ground in Abuja, Nasarawa, Kogi, and Lagos.
              Tell us your budget and requirements and we will match you with unlisted off-market plots with verified titles.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-xl text-xs font-bold bg-[#C9A84C] hover:bg-[#E8C96A] text-[#0A6033] transition-all shadow-md active:scale-95 shrink-0"
          >
            Submit Sourcing Brief
          </Link>
        </div>
      </section>

      {/* 3. CTA BAND */}
      <CtaBand
        title="Ready to verify or buy property with certainty?"
        description="Speak with our property team. We respond within one business day."
        primaryText="Book a Consultation"
        primaryHref="/contact"
      />
    </div>
  );
}
