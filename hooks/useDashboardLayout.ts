"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthSession } from "./useAuthSession";
import { RoleType } from "@/types/auth";
import {
  useGetCustomerDashboardQuery,
  useGetUserNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useDeleteNotificationMutation,
} from "@/lib/features/customer/customerApi";
import { useGetAgentDashboardQuery } from "@/lib/features/agent/agentApi";
import { CustomerNotificationItem, KycStatusType } from "@/types/customer";
import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  ShieldCheck,
  Bookmark,
  Users,
  FileText,
  DollarSign,
  ExternalLink,
  ClipboardList,
  MessageSquare,
  BellRing,
  Settings,
  HardHat,
  Search,
  Receipt,
  Award,
  UserCheck,
  Video,
} from "lucide-react";

export interface DashboardNavItem {
  name: string;
  href: string;
  icon: any;
  group?: string;
  badge?: string | number;
  badgeTone?: "gold" | "emerald" | "amber" | "red";
  isExternal?: boolean;
  exact?: boolean;
}

export interface UseDashboardLayoutReturn {
  user: ReturnType<typeof useAuthSession>["user"];
  role: RoleType | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  pathname: string;
  mobileNavOpen: boolean;
  toggleMobileNav: () => void;
  closeMobileNav: () => void;
  isSidebarCollapsed: boolean;
  toggleSidebarCollapse: () => void;
  navigationItems: DashboardNavItem[];
  groupedNavigation: Record<string, DashboardNavItem[]>;
  workspaceTitle: string;
  currentSectionTitle: string;
  badgeLabel: string;
  kycStatus: KycStatusType;
  profileCompletion: number;
  unreadNotificationsCount: number;
  notifications: CustomerNotificationItem[];
  notificationsOpen: boolean;
  toggleNotifications: () => void;
  closeNotifications: () => void;
  handleMarkNotificationRead: (id: string) => Promise<void>;
  handleMarkAllNotificationsRead: () => Promise<void>;
  handleDeleteNotification: (id: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoggingOut: boolean;
  canAccessCurrentRoute: boolean;
  workspaceScrollRef: React.RefObject<HTMLDivElement | null>;
  isMobileHeaderVisible: boolean;
  handleWorkspaceScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

export function useDashboardLayout(): UseDashboardLayoutReturn {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isHydrated, role, logout, isLoggingOut } = useAuthSession();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [isMobileHeaderVisible, setIsMobileHeaderVisible] = useState(true);

  const workspaceScrollRef = useRef<HTMLDivElement | null>(null);
  const lastScrollTopRef = useRef(0);

  const isCustomerRoute = pathname.startsWith("/dashboard/customer");
  const isAgentRoute = pathname.startsWith("/dashboard/agent");

  // Fetch live customer dashboard summary & notifications when authenticated
  const { data: customerDashboard } = useGetCustomerDashboardQuery(undefined, {
    skip: !isAuthenticated || !isCustomerRoute,
  });

  // Fetch live agent dashboard summary for badge counts when authenticated on agent routes
  const { data: agentDashboard } = useGetAgentDashboardQuery(undefined, {
    skip: !isAuthenticated || !isAgentRoute,
  });

  const { data: notificationsData } = useGetUserNotificationsQuery(
    { page: 1, limit: 10 },
    { skip: !isAuthenticated }
  );

  const [markAsRead] = useMarkNotificationAsReadMutation();
  const [markAllAsRead] = useMarkAllNotificationsAsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  // Determine authorized access based on route
  const canAccessCurrentRoute = useMemo(() => {
    if (!role) return false;
    if (pathname.startsWith("/dashboard/admin")) {
      return role === "ADMIN" || role === "SUPER_ADMIN";
    }
    if (pathname.startsWith("/dashboard/agent")) {
      return role === "AGENT" || role === "ADMIN" || role === "SUPER_ADMIN";
    }
    if (pathname.startsWith("/dashboard/customer")) {
      return true;
    }
    return true;
  }, [pathname, role]);

  // Route security redirection
  useEffect(() => {
    if (!isHydrated) return;

    if (!isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    if (!canAccessCurrentRoute) {
      router.push("/unauthorized");
    }
  }, [isHydrated, isAuthenticated, canAccessCurrentRoute, router]);

  // Close mobile nav, reset header visibility & restore scroll to top on route transition
  useEffect(() => {
    setMobileNavOpen(false);
    setNotificationsOpen(false);
    setIsMobileHeaderVisible(true);
    lastScrollTopRef.current = 0;

    if (workspaceScrollRef.current) {
      workspaceScrollRef.current.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // Smart scroll listener for mobile top bar (hide on scroll down, reveal on scroll up)
  const handleWorkspaceScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const currentScrollTop = e.currentTarget.scrollTop;
      const delta = currentScrollTop - lastScrollTopRef.current;

      if (currentScrollTop <= 20) {
        setIsMobileHeaderVisible(true);
      } else if (delta > 8) {
        setIsMobileHeaderVisible(false);
        setNotificationsOpen(false);
      } else if (delta < -5) {
        setIsMobileHeaderVisible(true);
      }

      lastScrollTopRef.current = currentScrollTop;
    },
    []
  );

  const toggleMobileNav = () => setMobileNavOpen((prev) => !prev);
  const closeMobileNav = () => setMobileNavOpen(false);
  const toggleSidebarCollapse = () => setIsSidebarCollapsed((prev) => !prev);
  const toggleNotifications = () => setNotificationsOpen((prev) => !prev);
  const closeNotifications = () => setNotificationsOpen(false);

  const kycStatus: KycStatusType =
    customerDashboard?.user?.kycStatus || "NOT_SUBMITTED";
  const profileCompletion =
    customerDashboard?.user?.profileCompletionPercentage ?? 45;
  const unreadNotificationsCount =
    notificationsData?.unreadCount ??
    customerDashboard?.stats?.unreadNotificationsCount ??
    0;
  const notifications = notificationsData?.data || [];

  const handleMarkNotificationRead = async (id: string) => {
    try {
      await markAsRead(id).unwrap();
    } catch {
      // Handled gracefully
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch {
      // Handled gracefully
    }
  };

  const handleDeleteNotification = async (id: string) => {
    try {
      await deleteNotification(id).unwrap();
    } catch {
      // Handled gracefully
    }
  };

  // Dynamic Navigation Items per Persona
  const navigationItems = useMemo<DashboardNavItem[]>(() => {
    if (pathname.startsWith("/dashboard/admin")) {
      return [
        {
          name: "Executive Overview",
          href: "/dashboard/admin",
          icon: LayoutDashboard,
          group: "Command Center",
          exact: true,
        },
        {
          name: "KYC & Compliance Queue",
          href: "/dashboard/admin/kyc",
          icon: ShieldCheck,
          group: "Command Center",
        },
        {
          name: "Property Catalog",
          href: "/dashboard/admin/properties",
          icon: Building2,
          group: "Governance",
        },
        {
          name: "Cadastral Clearance Vault",
          href: "/dashboard/admin/verifications",
          icon: ShieldCheck,
          group: "Governance",
        },
        {
          name: "Infrastructure & Projects",
          href: "/dashboard/admin/construction",
          icon: HardHat,
          group: "Governance",
        },
        {
          name: "User Directory & Staff",
          href: "/dashboard/admin/users",
          icon: Users,
          group: "Governance",
        },
        {
          name: "System Audit Trail",
          href: "/dashboard/admin/audit-logs",
          icon: ClipboardList,
          group: "Operations",
        },
      ];
    }

    if (pathname.startsWith("/dashboard/agent")) {
      const pendingInspections =
        (agentDashboard?.stats?.inspections?.today || 0) +
        (agentDashboard?.stats?.inspections?.upcoming || 0);
      const newLeads = agentDashboard?.stats?.leads?.new || 0;
      const activeProperties = agentDashboard?.stats?.properties?.active || 0;

      return [
        {
          name: "Broker Overview",
          href: "/dashboard/agent",
          icon: LayoutDashboard,
          group: "Command Center",
          exact: true,
        },
        {
          name: "Assigned Parcels",
          href: "/dashboard/agent/listings",
          icon: Building2,
          group: "Deal Desk",
          badge: activeProperties > 0 ? activeProperties : undefined,
          badgeTone: "gold",
        },
        {
          name: "Client Inspections",
          href: "/dashboard/agent/inspections",
          icon: CalendarCheck,
          group: "Client Operations",
          badge: pendingInspections > 0 ? pendingInspections : undefined,
          badgeTone: "emerald",
        },
        {
          name: "Leads & Client CRM",
          href: "/dashboard/agent/leads",
          icon: Users,
          group: "Client Operations",
          badge: newLeads > 0 ? newLeads : undefined,
          badgeTone: "amber",
        },
        {
          name: "Broker Accreditation",
          href: "/dashboard/agent/profile",
          icon: ShieldCheck,
          group: "Accreditation",
        },
        {
          name: "Browse Marketplace",
          href: "/properties",
          icon: ExternalLink,
          group: "Marketplace",
          isExternal: true,
        },
      ];
    }

    // Default Multi-Route Customer Institutional Portal
    const upcomingVisits = customerDashboard?.stats?.inspections?.upcoming || 0;
    const activeEnquiries = customerDashboard?.stats?.enquiries?.active || 0;
    const savedCount = customerDashboard?.stats?.savedPropertiesCount || 0;
    const activeChats = customerDashboard?.stats?.activeConversationsCount || 0;

    return [
      {
        name: "Executive Overview",
        href: "/dashboard/customer",
        icon: LayoutDashboard,
        group: "Portfolio & Acquisition",
        exact: true,
      },
      {
        name: "Site Inspections",
        href: "/dashboard/customer/inspections",
        icon: CalendarCheck,
        group: "Portfolio & Acquisition",
        badge: upcomingVisits > 0 ? upcomingVisits : undefined,
        badgeTone: "emerald",
      },
      {
        name: "Property Enquiries",
        href: "/dashboard/customer/enquiries",
        icon: FileText,
        group: "Portfolio & Acquisition",
        badge: activeEnquiries > 0 ? activeEnquiries : undefined,
        badgeTone: "gold",
      },
      {
        name: "Saved Portfolio",
        href: "/dashboard/customer/favorites",
        icon: Bookmark,
        group: "Portfolio & Acquisition",
        badge: savedCount > 0 ? savedCount : undefined,
      },
      {
        name: "Saved Searches",
        href: "/dashboard/customer/saved-searches",
        icon: Search,
        group: "Portfolio & Acquisition",
      },
      {
        name: "Construction & Off-Plan",
        href: "/dashboard/customer/construction",
        icon: HardHat,
        group: "Portfolio & Acquisition",
      },
      {
        name: "Property Surveillance",
        href: "/dashboard/customer/surveillance",
        icon: Video,
        group: "Portfolio & Acquisition",
        badge: "Live",
        badgeTone: "emerald",
      },
      {
        name: "Transactions & Receipts",
        href: "/dashboard/customer/transactions",
        icon: Receipt,
        group: "Portfolio & Acquisition",
      },
      {
        name: "Notifications & Alerts",
        href: "/dashboard/customer/notifications",
        icon: BellRing,
        group: "Advisory & Compliance",
        badge:
          unreadNotificationsCount > 0 ? unreadNotificationsCount : undefined,
        badgeTone: "gold",
      },
      {
        name: "Consultant Messages",
        href: "/dashboard/customer/messages",
        icon: MessageSquare,
        group: "Advisory & Compliance",
        badge: activeChats > 0 ? activeChats : undefined,
        badgeTone: "gold",
      },
      {
        name: "KYC & Verification",
        href: "/dashboard/customer/kyc",
        icon: ShieldCheck,
        group: "Advisory & Compliance",
        badge:
          kycStatus === "VERIFIED"
            ? "Verified"
            : kycStatus === "PENDING"
            ? "Pending"
            : kycStatus === "REJECTED"
            ? "Action"
            : undefined,
        badgeTone:
          kycStatus === "VERIFIED"
            ? "emerald"
            : kycStatus === "PENDING"
            ? "amber"
            : "red",
      },
      {
        name: "Profile & Settings",
        href: "/dashboard/customer/settings",
        icon: Settings,
        group: "Advisory & Compliance",
      },
    ];
  }, [pathname, customerDashboard, kycStatus]);

  const groupedNavigation = useMemo(() => {
    const groups: Record<string, DashboardNavItem[]> = {};
    for (const item of navigationItems) {
      const groupName = item.group || "Workspace";
      if (!groups[groupName]) groups[groupName] = [];
      groups[groupName].push(item);
    }
    return groups;
  }, [navigationItems]);

  const workspaceTitle = useMemo(() => {
    if (pathname.startsWith("/dashboard/admin")) return "Executive Admin Console";
    if (pathname.startsWith("/dashboard/agent")) return "Verified Broker Workspace";
    return "Private Client Portal";
  }, [pathname]);

  const currentSectionTitle = useMemo(() => {
    if (pathname === "/dashboard/customer") return "Portfolio Overview";
    if (pathname.startsWith("/dashboard/customer/inspections"))
      return "Site Inspections & Field Visits";
    if (pathname.startsWith("/dashboard/customer/enquiries"))
      return "Property Enquiries & Deal Pipeline";
    if (pathname.startsWith("/dashboard/customer/favorites"))
      return "Saved Portfolio & Watchlist";
    if (pathname.startsWith("/dashboard/customer/saved-searches"))
      return "Saved Searches & Market Alerts";
    if (pathname.startsWith("/dashboard/customer/surveillance"))
      return "Live Property CCTV Surveillance";
    if (pathname.startsWith("/dashboard/customer/messages"))
      return "Advisory & Consultant Desk";
    if (pathname.startsWith("/dashboard/customer/kyc"))
      return "Identity & KYC Compliance";
    if (pathname.startsWith("/dashboard/customer/settings"))
      return "Account & Security Settings";
    return workspaceTitle;
  }, [pathname, workspaceTitle]);

  const badgeLabel = useMemo(() => {
    if (pathname.startsWith("/dashboard/admin")) return "Institutional Admin";
    if (pathname.startsWith("/dashboard/agent")) return "Licensed Broker";
    return "Client";
  }, [pathname]);

  return {
    user,
    role,
    isAuthenticated,
    isHydrated,
    pathname,
    mobileNavOpen,
    toggleMobileNav,
    closeMobileNav,
    isSidebarCollapsed,
    toggleSidebarCollapse,
    navigationItems,
    groupedNavigation,
    workspaceTitle,
    currentSectionTitle,
    badgeLabel,
    kycStatus,
    profileCompletion,
    unreadNotificationsCount,
    notifications,
    notificationsOpen,
    toggleNotifications,
    closeNotifications,
    handleMarkNotificationRead,
    handleMarkAllNotificationsRead,
    handleDeleteNotification,
    logout,
    isLoggingOut,
    canAccessCurrentRoute,
    workspaceScrollRef,
    isMobileHeaderVisible,
    handleWorkspaceScroll,
  };
}
