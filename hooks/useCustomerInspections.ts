"use client";

import { useState, useMemo, useEffect } from "react";
import {
  useGetMyInspectionsQuery,
  useGetFavoritesQuery,
  useGetBackendPropertiesQuery,
  useCreateCustomerInspectionMutation,
  useCancelCustomerInspectionMutation,
  useRescheduleCustomerInspectionMutation,
  useSubmitInspectionFeedbackMutation,
} from "@/lib/features/customer/customerApi";
import { CustomerInspectionRecord } from "@/types/customer";

export type InspectionFilterTab = "ALL" | "UPCOMING" | "COMPLETED" | "CANCELLED";

export const MEETING_LOCATION_PRESETS = [
  "Property Site Gate (Direct)",
  "Nimi Kings Maitama HQ (Chauffeur Escort)",
  "Nnamdi Azikiwe Int'l Airport Pickup",
  "Virtual Live Video Walkthrough (Diaspora)",
];

function toLocalDateTimeInput(isoStr?: string | null): string {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return "";
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function formatApiError(err: any, fallback: string): string {
  const rawMsg = err?.data?.message || err?.message;
  if (Array.isArray(rawMsg)) {
    return rawMsg
      .map((m: string) =>
        m.includes("propertyId must be a UUID")
          ? "Please select a valid verified property or provide a valid Property UUID."
          : m
      )
      .join(" • ");
  }
  if (typeof rawMsg === "string" && rawMsg.trim()) {
    if (rawMsg.includes("propertyId must be a UUID")) {
      return "Please select a valid verified property or provide a valid Property UUID.";
    }
    return rawMsg;
  }
  return fallback;
}

export function useCustomerInspections() {
  const [page, setPage] = useState(1);
  const [filterTab, setFilterTab] = useState<InspectionFilterTab>("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [viewReportTarget, setViewReportTarget] =
    useState<CustomerInspectionRecord | null>(null);

  const [rescheduleTarget, setRescheduleTarget] =
    useState<CustomerInspectionRecord | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleReason, setRescheduleReason] = useState("");

  const [feedbackTarget, setFeedbackTarget] =
    useState<CustomerInspectionRecord | null>(null);
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState("");

  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [newBookingPropertyId, setNewBookingPropertyId] = useState("");
  const [newBookingDate, setNewBookingDate] = useState("");
  const [newBookingLocation, setNewBookingLocation] = useState("");
  const [newBookingNotes, setNewBookingNotes] = useState("");

  // Auto-detect propertyId in URL params (e.g. from Saved Searches, Favorites, or Market Explore)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const propId = params.get("propertyId");
      if (propId) {
        setNewBookingPropertyId(propId);
        setIsNewBookingOpen(true);
      }
    }
  }, []);

  // Page-level banner message (for background actions or post-modal success)
  const [actionMessage, setActionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // In-modal error message so errors are shown directly inside the active modal
  const [modalError, setModalError] = useState<string | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetMyInspectionsQuery({
    page,
    limit: 20,
  });

  const { data: favoritesData } = useGetFavoritesQuery({
    page: 1,
    limit: 12,
  });

  const { data: backendPropertiesData } = useGetBackendPropertiesQuery({
    limit: 50,
  });

  const savedProperties = useMemo(
    () =>
      (favoritesData?.data || [])
        .map((fav) => fav.property)
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [favoritesData]
  );

  // Combined selectable properties list (100% Live Backend Properties + Saved Favorites)
  const selectableProperties = useMemo(() => {
    const map = new Map<
      string,
      { id: string; code: string; title: string; location: string; isSaved?: boolean }
    >();

    for (const p of savedProperties) {
      map.set(p.id, {
        id: p.id,
        code: p.propertyCode || "NK-PROP",
        title: p.title,
        location: `${p.city}, ${p.state}`,
        isSaved: true,
      });
    }

    const liveProperties = backendPropertiesData?.data || [];
    for (const p of liveProperties) {
      if (!map.has(p.id)) {
        map.set(p.id, {
          id: p.id,
          code: p.propertyCode || "NK-PROP",
          title: p.title,
          location: `${p.city}, ${p.state}`,
          isSaved: false,
        });
      }
    }

    return Array.from(map.values());
  }, [savedProperties, backendPropertiesData]);

  const [createInspection, { isLoading: isCreating }] =
    useCreateCustomerInspectionMutation();
  const [cancelInspection, { isLoading: isCancelling }] =
    useCancelCustomerInspectionMutation();
  const [rescheduleInspection, { isLoading: isRescheduling }] =
    useRescheduleCustomerInspectionMutation();
  const [submitFeedback, { isLoading: isSubmittingFeedback }] =
    useSubmitInspectionFeedbackMutation();

  const allInspections = useMemo(() => data?.data || [], [data]);

  const counts = useMemo(() => {
    const upcoming = allInspections.filter((i) =>
      ["REQUESTED", "SCHEDULED", "CONFIRMED", "RESCHEDULED"].includes(i.status)
    ).length;
    const completed = allInspections.filter(
      (i) => i.status === "COMPLETED"
    ).length;
    const cancelled = allInspections.filter(
      (i) => i.status === "CANCELLED"
    ).length;
    return {
      all: allInspections.length,
      upcoming,
      completed,
      cancelled,
    };
  }, [allInspections]);

  const filteredInspections = useMemo(() => {
    return allInspections.filter((item) => {
      if (
        filterTab === "UPCOMING" &&
        !["REQUESTED", "SCHEDULED", "CONFIRMED", "RESCHEDULED"].includes(
          item.status
        )
      ) {
        return false;
      }
      if (filterTab === "COMPLETED" && item.status !== "COMPLETED") {
        return false;
      }
      if (filterTab === "CANCELLED" && item.status !== "CANCELLED") {
        return false;
      }

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchTitle = item.property?.title?.toLowerCase().includes(q);
        const matchCode = item.property?.propertyCode?.toLowerCase().includes(q);
        const matchCity = item.property?.city?.toLowerCase().includes(q);
        return matchTitle || matchCode || matchCity;
      }

      return true;
    });
  }, [allInspections, filterTab, searchTerm]);

  const handleCancelInspection = async (id: string) => {
    setActionMessage(null);
    try {
      await cancelInspection(id).unwrap();
      setActionMessage({
        type: "success",
        text: "Site inspection appointment has been cancelled.",
      });
    } catch (err: any) {
      setActionMessage({
        type: "error",
        text: formatApiError(
          err,
          "Unable to cancel inspection. Please try again."
        ),
      });
    }
  };

  const openNewBookingModal = () => {
    setModalError(null);
    setActionMessage(null);
    setIsNewBookingOpen(true);
  };

  const closeNewBookingModal = () => {
    setModalError(null);
    setIsNewBookingOpen(false);
  };

  const openReportModal = (record: CustomerInspectionRecord) => {
    setViewReportTarget(record);
  };

  const closeReportModal = () => {
    setViewReportTarget(null);
  };

  const openRescheduleModal = (record: CustomerInspectionRecord) => {
    setRescheduleTarget(record);
    setRescheduleDate(toLocalDateTimeInput(record.scheduledAt));
    setRescheduleReason("");
    setModalError(null);
    setActionMessage(null);
  };

  const closeRescheduleModal = () => {
    setRescheduleTarget(null);
    setRescheduleDate("");
    setRescheduleReason("");
    setModalError(null);
  };

  const handleRescheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget || !rescheduleDate) return;
    setModalError(null);

    try {
      await rescheduleInspection({
        id: rescheduleTarget.id,
        scheduledAt: new Date(rescheduleDate).toISOString(),
        reason: rescheduleReason || undefined,
      }).unwrap();
      closeRescheduleModal();
      setActionMessage({
        type: "success",
        text: "Inspection rescheduled successfully. Your assigned field consultant has been notified.",
      });
    } catch (err: any) {
      setModalError(
        formatApiError(
          err,
          "Could not reschedule inspection. Ensure the selected date and time are in the future."
        )
      );
    }
  };

  const openFeedbackModal = (record: CustomerInspectionRecord) => {
    setFeedbackTarget(record);
    setRating(record.customerRating || 5);
    setFeedbackText(record.customerFeedback || "");
    setModalError(null);
    setActionMessage(null);
  };

  const closeFeedbackModal = () => {
    setFeedbackTarget(null);
    setRating(5);
    setFeedbackText("");
    setModalError(null);
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackTarget || feedbackText.trim().length < 5) {
      setModalError("Please write a brief review of at least 5 characters.");
      return;
    }
    setModalError(null);

    try {
      await submitFeedback({
        id: feedbackTarget.id,
        rating,
        feedback: feedbackText.trim(),
      }).unwrap();
      closeFeedbackModal();
      setActionMessage({
        type: "success",
        text: "Thank you! Your site visit rating and feedback have been recorded.",
      });
    } catch (err: any) {
      setModalError(
        formatApiError(
          err,
          "Failed to submit feedback. Review must be at least 5 characters."
        )
      );
    }
  };

  const handleCreateInspectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawInput = newBookingPropertyId.trim();
    if (!rawInput || !newBookingDate) {
      setModalError("Please select a target property and preferred date/time.");
      return;
    }
    setModalError(null);

    // Resolve propertyCode to UUID if user entered a matching property code
    const matchedProp = selectableProperties.find(
      (p) =>
        p.id.toLowerCase() === rawInput.toLowerCase() ||
        p.code.toLowerCase() === rawInput.toLowerCase()
    );
    const resolvedPropertyId = matchedProp ? matchedProp.id : rawInput;

    try {
      await createInspection({
        propertyId: resolvedPropertyId,
        scheduledAt: new Date(newBookingDate).toISOString(),
        location: newBookingLocation.trim() || undefined,
        notes: newBookingNotes.trim() || undefined,
      }).unwrap();
      closeNewBookingModal();
      setNewBookingPropertyId("");
      setNewBookingDate("");
      setNewBookingLocation("");
      setNewBookingNotes("");
      setActionMessage({
        type: "success",
        text: "Physical site inspection requested! A dedicated corridor consultant has been assigned.",
      });
    } catch (err: any) {
      setModalError(
        formatApiError(
          err,
          "Could not book site inspection. Please verify the selected Property or Date."
        )
      );
    }
  };

  return {
    inspections: filteredInspections,
    savedProperties,
    selectableProperties,
    counts,
    meta: data?.meta,
    page,
    setPage,
    filterTab,
    setFilterTab,
    searchTerm,
    setSearchTerm,
    isLoading,
    isFetching,
    refetch,
    actionMessage,
    clearActionMessage: () => setActionMessage(null),
    modalError,
    clearModalError: () => setModalError(null),
    // Cancel
    handleCancelInspection,
    isCancelling,
    // Reschedule
    rescheduleTarget,
    rescheduleDate,
    setRescheduleDate: (val: string) => {
      setModalError(null);
      setRescheduleDate(val);
    },
    rescheduleReason,
    setRescheduleReason,
    openRescheduleModal,
    closeRescheduleModal,
    handleRescheduleSubmit,
    isRescheduling,
    // Report Viewer
    viewReportTarget,
    openReportModal,
    closeReportModal,
    // Feedback
    feedbackTarget,
    rating,
    setRating,
    feedbackText,
    setFeedbackText: (val: string) => {
      setModalError(null);
      setFeedbackText(val);
    },
    openFeedbackModal,
    closeFeedbackModal,
    handleFeedbackSubmit,
    isSubmittingFeedback,
    // New Booking
    isNewBookingOpen,
    setIsNewBookingOpen,
    openNewBookingModal,
    closeNewBookingModal,
    newBookingPropertyId,
    setNewBookingPropertyId: (val: string) => {
      setModalError(null);
      setNewBookingPropertyId(val);
    },
    newBookingDate,
    setNewBookingDate: (val: string) => {
      setModalError(null);
      setNewBookingDate(val);
    },
    newBookingLocation,
    setNewBookingLocation,
    newBookingNotes,
    setNewBookingNotes,
    handleCreateInspectionSubmit,
    isCreating,
  };
}
