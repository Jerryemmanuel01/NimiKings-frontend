"use client";

import { useState, useMemo } from "react";
import {
  useGetFavoritesQuery,
  useRemoveFromFavoritesMutation,
  useCreateCustomerInspectionMutation,
} from "@/lib/features/customer/customerApi";
import { SavedFavoriteItem } from "@/types/customer";

export function useCustomerFavorites() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyTypeFilter, setPropertyTypeFilter] = useState("ALL");

  const [quickInspectItem, setQuickInspectItem] =
    useState<SavedFavoriteItem | null>(null);
  const [inspectDate, setInspectDate] = useState("");
  const [inspectNotes, setInspectNotes] = useState("");

  const [actionMessage, setActionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetFavoritesQuery({
    page,
    limit: 12,
  });

  const [removeFromFavorites, { isLoading: isRemoving }] =
    useRemoveFromFavoritesMutation();
  const [createInspection, { isLoading: isBookingInspection }] =
    useCreateCustomerInspectionMutation();

  const allFavorites = useMemo(() => data?.data || [], [data]);

  const filteredFavorites = useMemo(() => {
    return allFavorites.filter((item) => {
      if (
        propertyTypeFilter !== "ALL" &&
        item.property.propertyType !== propertyTypeFilter
      ) {
        return false;
      }

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchTitle = item.property.title?.toLowerCase().includes(q);
        const matchCity = item.property.city?.toLowerCase().includes(q);
        const matchState = item.property.state?.toLowerCase().includes(q);
        const matchCode = item.property.propertyCode?.toLowerCase().includes(q);
        return matchTitle || matchCity || matchState || matchCode;
      }

      return true;
    });
  }, [allFavorites, propertyTypeFilter, searchTerm]);

  const handleRemoveFavorite = async (propertyId: string) => {
    setActionMessage(null);
    try {
      await removeFromFavorites(propertyId).unwrap();
      setActionMessage({
        type: "success",
        text: "Property removed from your saved watchlist.",
      });
    } catch (err: any) {
      setActionMessage({
        type: "error",
        text: err?.data?.message || "Could not remove property from watchlist.",
      });
    }
  };

  const handleBookQuickInspection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInspectItem || !inspectDate) return;
    setActionMessage(null);

    try {
      await createInspection({
        propertyId: quickInspectItem.property.id,
        scheduledAt: new Date(inspectDate).toISOString(),
        location: `${quickInspectItem.property.address}, ${quickInspectItem.property.city}`,
        notes: inspectNotes.trim() || undefined,
      }).unwrap();
      setActionMessage({
        type: "success",
        text: `Site inspection scheduled for ${quickInspectItem.property.title}.`,
      });
      setQuickInspectItem(null);
      setInspectDate("");
      setInspectNotes("");
    } catch (err: any) {
      setActionMessage({
        type: "error",
        text: err?.data?.message || "Failed to book site inspection.",
      });
    }
  };

  const formatPrice = (
    price: number | string | null | undefined,
    currency = "NGN"
  ) => {
    if (price === null || price === undefined) return "Price on Request";
    const num = typeof price === "string" ? parseFloat(price) : price;
    if (isNaN(num)) return "Price on Request";
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(num);
  };

  return {
    favorites: filteredFavorites,
    totalCount: data?.meta?.total ?? allFavorites.length,
    meta: data?.meta,
    page,
    setPage,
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
    clearActionMessage: () => setActionMessage(null),
    formatPrice,
  };
}

