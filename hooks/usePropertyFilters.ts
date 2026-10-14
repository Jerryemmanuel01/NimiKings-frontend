"use client";

import { useState, useCallback } from "react";
import { Property, PropertyFilters } from "@/types/property";
import { useGetPropertiesQuery } from "@/lib/features/properties/propertiesApi";

export const initialPropertyFilters: PropertyFilters = {
  corridor: "all",
  propertyType: "all",
  minScore: undefined,
  sortBy: "score_desc",
  searchQuery: "",
};

export interface UsePropertyFiltersReturn {
  filters: PropertyFilters;
  setFilters: React.Dispatch<React.SetStateAction<PropertyFilters>>;
  updateFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  resetFilters: () => void;
  properties: Property[];
  isLoading: boolean;
  isError: boolean;
  totalCount: number;
}

/**
 * Custom hook encapsulating property filtering state and RTK Query fetching.
 * Separates data fetching & filter mutation logic from the catalog UI.
 */
export function usePropertyFilters(
  initialValues: PropertyFilters = initialPropertyFilters
): UsePropertyFiltersReturn {
  const [filters, setFilters] = useState<PropertyFilters>(initialValues);

  const { data: properties = [], isLoading, isError } = useGetPropertiesQuery(filters);

  const updateFilter = useCallback(
    <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => {
      setFilters((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(initialPropertyFilters);
  }, []);

  return {
    filters,
    setFilters,
    updateFilter,
    resetFilters,
    properties,
    isLoading,
    isError,
    totalCount: properties.length,
  };
}
