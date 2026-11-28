"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  useGetMyEnquiriesQuery,
  useGetFavoritesQuery,
  useGetBackendPropertiesQuery,
  useCreateCustomerEnquiryMutation,
  useGetOrCreateConversationMutation,
  useGetPropertyPublicVerificationQuery,
} from "@/lib/features/customer/customerApi";
import { CustomerEnquiryRecord, EnquiryType } from "@/types/customer";

export type EnquiryFilterTab = "ALL" | "ACTIVE" | "RESOLVED";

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

export function useCustomerEnquiries() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [filterTab, setFilterTab] = useState<EnquiryFilterTab>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] =
    useState<CustomerEnquiryRecord | null>(null);

  // New Enquiry Modal state
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [propertyId, setPropertyId] = useState("");
  const [enquiryType, setEnquiryType] =
    useState<EnquiryType>("GENERAL_ENQUIRY");
  const [message, setMessage] = useState("");

  // Auto-detect propertyId in URL params (e.g. from Saved Searches, Favorites, or Market Explore)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const propId = params.get("propertyId");
      if (propId) {
        setPropertyId(propId);
        setIsNewModalOpen(true);
      }
    }
  }, []);

  // Page-level success/action banner
  const [actionMessage, setActionMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // In-modal error banner
  const [modalError, setModalError] = useState<string | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetMyEnquiriesQuery({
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

  const selectedPropertyId = selectedEnquiry?.propertyId || "";
  const { data: verificationData, isLoading: isLoadingVerification } =
    useGetPropertyPublicVerificationQuery(selectedPropertyId, {
      skip: !selectedPropertyId,
    });

  const savedProperties = useMemo(
    () =>
      (favoritesData?.data || [])
        .map((fav) => fav.property)
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [favoritesData]
  );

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

  const [createEnquiry, { isLoading: isCreating }] =
    useCreateCustomerEnquiryMutation();
  const [getOrCreateConversation, { isLoading: isStartingChat }] =
    useGetOrCreateConversationMutation();

  const allEnquiries = useMemo(() => data?.data || [], [data]);

  const counts = useMemo(() => {
    const active = allEnquiries.filter((e) =>
      ["NEW", "ASSIGNED", "IN_PROGRESS"].includes(e.status)
    ).length;
    const resolved = allEnquiries.filter((e) =>
      ["RESOLVED", "CLOSED"].includes(e.status)
    ).length;
    return {
      all: allEnquiries.length,
      active,
      resolved,
    };
  }, [allEnquiries]);

  const filteredEnquiries = useMemo(() => {
    return allEnquiries.filter((item) => {
      if (
        filterTab === "ACTIVE" &&
        !["NEW", "ASSIGNED", "IN_PROGRESS"].includes(item.status)
      ) {
        return false;
      }
      if (
        filterTab === "RESOLVED" &&
        !["RESOLVED", "CLOSED"].includes(item.status)
      ) {
        return false;
      }

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchTitle = item.property?.title?.toLowerCase().includes(q);
        const matchCode = item.property?.propertyCode?.toLowerCase().includes(q);
        const matchMsg = item.message?.toLowerCase().includes(q);
        return matchTitle || matchCode || matchMsg;
      }

      return true;
    });
  }, [allEnquiries, filterTab, searchTerm]);

  const openNewEnquiryModal = () => {
    setModalError(null);
    setActionMessage(null);
    setIsNewModalOpen(true);
  };

  const closeNewEnquiryModal = () => {
    setModalError(null);
    setIsNewModalOpen(false);
  };

  const handleCreateEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawProp = propertyId.trim();
    if (!rawProp || !message.trim()) {
      setModalError("Please select a target property and enter your enquiry message.");
      return;
    }
    setModalError(null);

    // Resolve propertyCode to UUID if user entered a matching property code
    const matchedProp = selectableProperties.find(
      (p) =>
        p.id.toLowerCase() === rawProp.toLowerCase() ||
        p.code.toLowerCase() === rawProp.toLowerCase()
    );
    const resolvedPropertyId = matchedProp ? matchedProp.id : rawProp;

    try {
      await createEnquiry({
        propertyId: resolvedPropertyId,
        type: enquiryType,
        message: message.trim(),
      }).unwrap();
      closeNewEnquiryModal();
      setPropertyId("");
      setEnquiryType("GENERAL_ENQUIRY");
      setMessage("");
      setActionMessage({
        type: "success",
        text: "Acquisition enquiry submitted and routed to the property's dedicated consultant.",
      });
    } catch (err: any) {
      setModalError(
        formatApiError(
          err,
          "Could not submit enquiry. Please verify the selected Property or message."
        )
      );
    }
  };

  const handleChatWithAgent = async (agentId: string) => {
    try {
      await getOrCreateConversation({
        recipientId: agentId,
        type: "DIRECT",
      }).unwrap();
      router.push("/dashboard/customer/messages");
    } catch {
      router.push("/dashboard/customer/messages");
    }
  };

  return {
    enquiries: filteredEnquiries,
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
    selectedEnquiry,
    setSelectedEnquiry,
    verificationData,
    isLoadingVerification,
    isLoading,
    isFetching,
    refetch,
    isNewModalOpen,
    setIsNewModalOpen,
    openNewEnquiryModal,
    closeNewEnquiryModal,
    propertyId,
    setPropertyId: (val: string) => {
      setModalError(null);
      setPropertyId(val);
    },
    enquiryType,
    setEnquiryType: (val: EnquiryType) => {
      setModalError(null);
      setEnquiryType(val);
    },
    message,
    setMessage: (val: string) => {
      setModalError(null);
      setMessage(val);
    },
    handleCreateEnquiry,
    isCreating,
    handleChatWithAgent,
    isStartingChat,
    actionMessage,
    clearActionMessage: () => setActionMessage(null),
    modalError,
    clearModalError: () => setModalError(null),
  };
}
