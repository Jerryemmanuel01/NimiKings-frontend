"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, RotateCcw, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PropertyFilters } from "@/types/property";
import { CustomSelect, CustomSelectOption } from "@/components/ui/CustomSelect";

interface PropertyFiltersBarProps {
  filters: PropertyFilters;
  onChange: (updated: PropertyFilters) => void;
  totalResults: number;
}

const corridorOptions: CustomSelectOption[] = [
  { value: "all", label: "All Corridors" },
  { value: "abuja", label: "Abuja (FCT)" },
  { value: "nasarawa", label: "Nasarawa (Abuja Corridor)" },
  { value: "kogi", label: "Kogi State" },
  { value: "lagos", label: "Lagos State" },
];

const propertyTypeOptions: CustomSelectOption[] = [
  { value: "all", label: "All Types" },
  { value: "residential", label: "Residential Plots" },
  { value: "commercial", label: "Commercial Land" },
  { value: "agricultural", label: "Farmland / Agriculture" },
  { value: "mixed-use", label: "Mixed-Use Parcels" },
];

const scoreOptions: CustomSelectOption[] = [
  { value: "", label: "Any Score" },
  { value: "80", label: "Score 80+ (Strong Buy)" },
  { value: "85", label: "Score 85+ (Top Tier)" },
  { value: "90", label: "Score 90+ (Exceptional)" },
];

const sortOptions: CustomSelectOption[] = [
  { value: "score_desc", label: "Highest Investment Score" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newly Listed" },
];

export function PropertyFiltersBar({
  filters,
  onChange,
  totalResults,
}: PropertyFiltersBarProps) {
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  const handleCorridorChange = (val: string) => {
    onChange({ ...filters, corridor: val });
  };

  const handleTypeChange = (val: string) => {
    onChange({ ...filters, propertyType: val });
  };

  const handleScoreChange = (val: string) => {
    onChange({ ...filters, minScore: val ? Number(val) : undefined });
  };

  const handleSortChange = (val: string) => {
    onChange({ ...filters, sortBy: val as PropertyFilters["sortBy"] });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...filters, searchQuery: e.target.value });
  };

  const resetFilters = () => {
    onChange({
      corridor: "all",
      propertyType: "all",
      minScore: undefined,
      sortBy: "score_desc",
      searchQuery: "",
    });
  };

  const activeFilterCount = [
    filters.corridor && filters.corridor !== "all",
    filters.propertyType && filters.propertyType !== "all",
    Boolean(filters.minScore),
    filters.sortBy && filters.sortBy !== "score_desc",
  ].filter(Boolean).length;

  const hasActiveFilters = Boolean(
    activeFilterCount > 0 || (filters.searchQuery && filters.searchQuery.trim().length > 0)
  );

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-5 sm:p-6 shadow-sm mb-10">
      {/* Top Search Bar & Results Counter */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-4 md:pb-5 border-b border-[#E8E4DC]">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-[#9B9490] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by corridor, title, C of O, or keyword..."
            value={filters.searchQuery || ""}
            onChange={handleSearchChange}
            className="w-full pl-11 pr-4 py-3 bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl text-sm text-[#1C1916] placeholder-[#9B9490] focus:outline-none focus:border-[#C9A84C] focus:bg-white transition-all font-sans"
          />
        </div>

        {/* Results Counter & Actions */}
        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
          <span className="text-xs sm:text-sm font-semibold text-[#5A5651]">
            <strong className="text-[#0A6033] font-serif-display text-base sm:text-lg">
              {totalResults}
            </strong>{" "}
            {totalResults === 1 ? "Property Available" : "Properties Available"}
          </span>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#9B9490] hover:text-[#DC2626] hover:bg-red-50 border border-transparent hover:border-red-200 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Filters Toggle Button */}
      <div className="block md:hidden pt-3">
        <button
          type="button"
          onClick={() => setIsMobileExpanded((prev) => !prev)}
          className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-xs font-bold transition-all ${
            isMobileExpanded
              ? "bg-[#0A6033] text-white border-[#0A6033] shadow-sm"
              : "bg-[#FAF9F5] text-[#1C1916] border-[#E8E4DC] hover:border-[#D4CEBC]"
          }`}
          aria-expanded={isMobileExpanded}
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#C9A84C]" />
            <span>Filter & Refine Options</span>
            {activeFilterCount > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                isMobileExpanded ? "bg-[#C9A84C] text-[#070D1F]" : "bg-[#0A6033] text-white"
              }`}>
                {activeFilterCount} Active
              </span>
            )}
          </div>

          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isMobileExpanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Expandable Container */}
      <AnimatePresence initial={false}>
        {isMobileExpanded && (
          <motion.div
            key="mobile-filter-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden md:hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {/* Corridor */}
              <CustomSelect
                label="State / Corridor"
                value={filters.corridor || "all"}
                onChange={handleCorridorChange}
                options={corridorOptions}
              />

              {/* Property Type */}
              <CustomSelect
                label="Property Type"
                value={filters.propertyType || "all"}
                onChange={handleTypeChange}
                options={propertyTypeOptions}
              />

              {/* Minimum Investment Score */}
              <CustomSelect
                label="Min. Investment Score"
                value={filters.minScore ? String(filters.minScore) : ""}
                onChange={handleScoreChange}
                options={scoreOptions}
              />

              {/* Sort By */}
              <CustomSelect
                label="Sort By"
                value={filters.sortBy || "score_desc"}
                onChange={handleSortChange}
                options={sortOptions}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Filter Controls Grid (Always visible on md screens and above) */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
        {/* Corridor */}
        <CustomSelect
          label="State / Corridor"
          value={filters.corridor || "all"}
          onChange={handleCorridorChange}
          options={corridorOptions}
        />

        {/* Property Type */}
        <CustomSelect
          label="Property Type"
          value={filters.propertyType || "all"}
          onChange={handleTypeChange}
          options={propertyTypeOptions}
        />

        {/* Minimum Investment Score */}
        <CustomSelect
          label="Min. Investment Score"
          value={filters.minScore ? String(filters.minScore) : ""}
          onChange={handleScoreChange}
          options={scoreOptions}
        />

        {/* Sort By */}
        <CustomSelect
          label="Sort By"
          value={filters.sortBy || "score_desc"}
          onChange={handleSortChange}
          options={sortOptions}
        />
      </div>
    </div>
  );
}
