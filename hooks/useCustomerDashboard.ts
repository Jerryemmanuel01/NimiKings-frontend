"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuthSession } from "./useAuthSession";
import {
  useGetCustomerDashboardQuery,
  useGetMyAssignedAgentsQuery,
  useGetOrCreateConversationMutation,
} from "@/lib/features/customer/customerApi";

export function useCustomerDashboard() {
  const router = useRouter();
  const { user: sessionUser, isAuthenticated } = useAuthSession();

  const {
    data: dashboard,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetCustomerDashboardQuery(undefined, {
    skip: !isAuthenticated,
  });

  const { data: myAgentsData } = useGetMyAssignedAgentsQuery(undefined, {
    skip: !isAuthenticated,
  });

  const [getOrCreateConversation, { isLoading: isStartingChat }] =
    useGetOrCreateConversationMutation();

  const profileUser = useMemo(() => {
    return {
      id: dashboard?.user?.id || sessionUser?.id || "",
      firstName: dashboard?.user?.firstName || sessionUser?.firstName || "Valued",
      lastName: dashboard?.user?.lastName || sessionUser?.lastName || "Client",
      email: dashboard?.user?.email || sessionUser?.email || "",
      phone: dashboard?.user?.phone || sessionUser?.phone || null,
      kycStatus: dashboard?.user?.kycStatus || "NOT_SUBMITTED",
      profileCompletionPercentage:
        dashboard?.user?.profileCompletionPercentage ?? 45,
      profileImage: dashboard?.user?.profileImage || null,
    };
  }, [dashboard, sessionUser]);

  const stats = useMemo(() => {
    return {
      enquiries: {
        total: dashboard?.stats?.enquiries?.total ?? 0,
        active: dashboard?.stats?.enquiries?.active ?? 0,
        resolved: dashboard?.stats?.enquiries?.resolved ?? 0,
      },
      inspections: {
        total: dashboard?.stats?.inspections?.total ?? 0,
        upcoming: dashboard?.stats?.inspections?.upcoming ?? 0,
        completed: dashboard?.stats?.inspections?.completed ?? 0,
      },
      savedPropertiesCount: dashboard?.stats?.savedPropertiesCount ?? 0,
      unreadNotificationsCount: dashboard?.stats?.unreadNotificationsCount ?? 0,
      activeConversationsCount: dashboard?.stats?.activeConversationsCount ?? 0,
    };
  }, [dashboard]);

  const upcomingSiteVisits = useMemo(
    () => dashboard?.upcomingSiteVisits || [],
    [dashboard]
  );

  const recentEnquiries = useMemo(
    () => dashboard?.recentEnquiries || [],
    [dashboard]
  );

  const savedPropertiesPreview = useMemo(
    () => dashboard?.savedPropertiesPreview || [],
    [dashboard]
  );

  const assignedConsultants = useMemo(() => {
    if (dashboard?.assignedConsultants?.length) {
      return dashboard.assignedConsultants;
    }
    return myAgentsData?.data || [];
  }, [dashboard, myAgentsData]);

  const recentNotifications = useMemo(
    () => dashboard?.recentNotifications || [],
    [dashboard]
  );

  const startConsultantChat = async (agentId: string) => {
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

  const formatCurrency = (amount: number | string | null | undefined, currency = "NGN") => {
    if (amount === null || amount === undefined) return "Price on Request";
    const num = typeof amount === "string" ? parseFloat(amount) : amount;
    if (isNaN(num)) return "Price on Request";
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(num);
  };

  return {
    user: profileUser,
    stats,
    upcomingSiteVisits,
    recentEnquiries,
    savedPropertiesPreview,
    assignedConsultants,
    recentNotifications,
    isLoading,
    isFetching,
    error,
    refetch,
    startConsultantChat,
    isStartingChat,
    formatCurrency,
  };
}
