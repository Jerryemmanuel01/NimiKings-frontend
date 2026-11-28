"use client";

import { useState, useMemo } from "react";
import {
  useGetSavedSearchesQuery,
  useCreateSavedSearchMutation,
  useLazyGetSavedSearchMatchesQuery,
  useDeleteSavedSearchMutation,
} from "@/lib/features/customer/customerApi";
import { BackendPropertyType, BackendListingType } from "@/types/customer";

export function useCustomerSavedSearches() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [propertyType, setPropertyType] = useState<string>("");
  const [listingType, setListingType] = useState<string>("SALE");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyPush, setNotifyPush] = useState(true);

  const [activeSearchId, setActiveSearchId] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetSavedSearchesQuery();
  const [createSavedSearch, { isLoading: isCreating }] =
    useCreateSavedSearchMutation();
  const [deleteSavedSearch, { isLoading: isDeleting }] =
    useDeleteSavedSearchMutation();
  const [
    triggerGetMatches,
    { data: matchesData, isFetching: isFetchingMatches },
  ] = useLazyGetSavedSearchMatchesQuery();

  const savedSearches = useMemo(() => data?.data || [], [data]);

  const handleCreateSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setModalError(null);
    setActionMessage(null);

    try {
      await createSavedSearch({
        title: title.trim(),
        propertyType: propertyType
          ? (propertyType as BackendPropertyType)
          : undefined,
        listingType: listingType
          ? (listingType as BackendListingType)
          : undefined,
        city: city.trim() || undefined,
        state: state.trim() || undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        bedrooms: bedrooms ? Number(bedrooms) : undefined,
        notifyEmail,
        notifyPush,
      }).unwrap();

      setIsCreateOpen(false);
      setTitle("");
      setPropertyType("");
      setListingType("SALE");
      setCity("");
      setState("");
      setMinPrice("");
      setMaxPrice("");
      setBedrooms("");
      setActionMessage({
        type: "success",
        text: "Saved search alert created. You will be notified when matching listings are published.",
      });
    } catch (err: any) {
      const rawMsg = err?.data?.message;
      const errText = Array.isArray(rawMsg)
        ? rawMsg.join(" • ")
        : rawMsg || "Failed to create saved search preset.";
      setModalError(errText);
    }
  };

  const handleDeleteSearch = async (id: string) => {
    setActionMessage(null);
    try {
      await deleteSavedSearch(id).unwrap();
      if (activeSearchId === id) setActiveSearchId(null);
      setActionMessage({
        type: "success",
        text: "Saved search preset removed.",
      });
    } catch (err: any) {
      setActionMessage({
        type: "error",
        text: err?.data?.message || "Could not delete saved search.",
      });
    }
  };

  const handleRunSearchMatches = async (id: string) => {
    setActiveSearchId(id);
    await triggerGetMatches({ id, limit: 12 });
  };

  const activePreset = useMemo(
    () => savedSearches.find((s) => s.id === activeSearchId) || null,
    [savedSearches, activeSearchId]
  );

  const formatCurrency = (val: number | string | null | undefined) => {
    if (val === null || val === undefined) return "Any";
    const num = typeof val === "string" ? parseFloat(val) : val;
    if (isNaN(num)) return "Any";
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(num);
  };

  return {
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
    clearActionMessage: () => setActionMessage(null),
    modalError,
    clearModalError: () => setModalError(null),
    formatCurrency,
  };
}

