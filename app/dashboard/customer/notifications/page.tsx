"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  BellRing,
  CheckCircle2,
  CalendarCheck,
  HardHat,
  ShieldCheck,
  Building2,
  MessageSquare,
  Search,
  CheckCheck,
  Trash2,
  ArrowRight,
  Filter,
  RefreshCw,
  Bell,
  Sparkles,
  Inbox,
} from "lucide-react";
import {
  useGetUserNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useDeleteNotificationMutation,
} from "@/lib/features/customer/customerApi";
import { CustomerNotificationItem } from "@/types/customer";

type CategoryFilter =
  | "ALL"
  | "INSPECTION"
  | "CONSTRUCTION"
  | "COMPLIANCE"
  | "PROPERTIES"
  | "MESSAGES";

export default function CustomerNotificationsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("ALL");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  // Map category tab to backend NotificationType enum
  const backendType = useMemo(() => {
    switch (activeCategory) {
      case "INSPECTION":
        return "INSPECTION_REMINDER";
      case "CONSTRUCTION":
        return "PROJECT_UPDATE";
      case "COMPLIANCE":
        return "DOCUMENT_VERIFIED";
      case "MESSAGES":
        return "NEW_MESSAGE";
      default:
        return undefined;
    }
  }, [activeCategory]);

  const { data, isLoading, isFetching, refetch } = useGetUserNotificationsQuery({
    page,
    limit: 30,
    unreadOnly: unreadOnly ? true : undefined,
    type: backendType,
  });

  const [markAsRead, { isLoading: isMarkingSingle }] =
    useMarkNotificationAsReadMutation();
  const [markAllAsRead, { isLoading: isMarkingAll }] =
    useMarkAllNotificationsAsReadMutation();
  const [deleteNotification, { isLoading: isDeleting }] =
    useDeleteNotificationMutation();

  const notifications = useMemo(() => data?.data || [], [data]);
  const totalCount = data?.meta?.total ?? notifications.length;

  // Client-side text filter on title or message
  const filteredNotifications = useMemo(() => {
    if (!searchTerm.trim()) return notifications;
    const q = searchTerm.toLowerCase();
    return notifications.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q)
    );
  }, [notifications, searchTerm]);

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.readAt).length;
  }, [notifications]);

  const handleMarkRead = async (id: string) => {
    try {
      await markAsRead(id).unwrap();
    } catch {
      // Handled silently
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch {
      // Handled silently
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNotification(id).unwrap();
    } catch {
      // Handled silently
    }
  };

  // Helper to determine icon, color, and destination route
  const getNotificationVisuals = (item: CustomerNotificationItem) => {
    const type = item.type?.toUpperCase() || "";

    if (type.includes("INSPECTION")) {
      return {
        icon: CalendarCheck,
        bg: "bg-green/10",
        textColor: "text-green",
        borderColor: "border-green/20",
        label: "Site Inspection",
        href: "/dashboard/customer/inspections",
        ctaText: "View Inspection Visit",
      };
    }
    if (type.includes("PROJECT") || type.includes("CONSTRUCTION")) {
      return {
        icon: HardHat,
        bg: "bg-gold/15",
        textColor: "text-[#8A6D1F]",
        borderColor: "border-gold/30",
        label: "Off-Plan Construction",
        href: "/dashboard/customer/construction",
        ctaText: "Inspect Milestone Build",
      };
    }
    if (type.includes("DOCUMENT") || type.includes("KYC") || type.includes("VERIF")) {
      return {
        icon: ShieldCheck,
        bg: "bg-emerald-500/10",
        textColor: "text-emerald-700",
        borderColor: "border-emerald-300",
        label: "KYC & Title Compliance",
        href: "/dashboard/customer/kyc",
        ctaText: "Review Compliance Status",
      };
    }
    if (type.includes("MESSAGE")) {
      return {
        icon: MessageSquare,
        bg: "bg-blue-500/10",
        textColor: "text-blue-700",
        borderColor: "border-blue-200",
        label: "Consultant Chat",
        href: "/dashboard/customer/messages",
        ctaText: "Open Advisory Chat",
      };
    }
    if (type.includes("PROPERTY")) {
      return {
        icon: Building2,
        bg: "bg-surface",
        textColor: "text-text-primary",
        borderColor: "border-border-light",
        label: "Property Market Update",
        href: "/dashboard/customer/favorites",
        ctaText: "Inspect Property Portfolio",
      };
    }

    return {
      icon: Bell,
      bg: "bg-surface",
      textColor: "text-text-secondary",
      borderColor: "border-border-light",
      label: "System Dispatch",
      href: "/dashboard/customer",
      ctaText: "View Dashboard Overview",
    };
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* ======================================================== */}
      {/* 1. INSTITUTIONAL HEADER & GLOBAL ACTIONS                 */}
      {/* ======================================================== */}
      <div className="relative rounded-2xl bg-green text-white p-6 sm:p-8 border border-gold/30 shadow-xl overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#C9A84C 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-light text-[11px] font-bold uppercase tracking-wider">
                <BellRing className="w-3.5 h-3.5" />
                <span>Client Communications Desk</span>
              </span>
              {unreadCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full bg-red-500 text-white text-[11px] font-bold">
                  {unreadCount} Unread
                </span>
              )}
            </div>

            <h1 className="font-serif-display text-2xl sm:text-3xl text-white tracking-tight">
              Institutional Notifications & Bulletins
            </h1>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Real-time audit log of your statutory title verifications, scheduled site inspection reminders, off-plan engineering milestones, and private advisory chats.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleMarkAllRead}
              disabled={isMarkingAll || unreadCount === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-gold text-text-primary hover:bg-gold-light disabled:opacity-50 transition-all shadow-md"
            >
              <CheckCheck className="w-4 h-4" />
              <span>{isMarkingAll ? "Updating..." : "Mark All as Read"}</span>
            </button>

            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs text-white/85 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors"
              title="Refresh notifications"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isFetching ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. FILTER CONTROLS & SEARCH BAR                          */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-4 shadow-xs space-y-3">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {(
            [
              { key: "ALL", label: "All Bulletins" },
              { key: "INSPECTION", label: "Site Inspections" },
              { key: "CONSTRUCTION", label: "Off-Plan Construction" },
              { key: "COMPLIANCE", label: "KYC & Legal Title" },
              { key: "MESSAGES", label: "Advisory Messages" },
            ] as const
          ).map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveCategory(tab.key);
                  setPage(1);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? "bg-green text-white shadow-xs font-bold"
                    : "bg-surface hover:bg-bg-elevated text-text-secondary hover:text-text-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search & Unread Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-bg-elevated">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notifications by keyword or reference..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-text-secondary">
            <input
              type="checkbox"
              checked={unreadOnly}
              onChange={(e) => {
                setUnreadOnly(e.target.checked);
                setPage(1);
              }}
              className="w-4 h-4 rounded text-green focus:ring-green border-border-light"
            />
            <span className="font-semibold">Show unread only</span>
          </label>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. NOTIFICATIONS STREAM                                  */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="py-20 bg-white border border-border-light rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
          <RefreshCw className="w-6 h-6 text-green animate-spin" />
          <p className="text-xs font-semibold text-text-secondary">
            Retrieving client communications ledger...
          </p>
        </div>
      ) : filteredNotifications.length === 0 ? (
        <div className="py-16 bg-white border border-border-light rounded-2xl flex flex-col items-center justify-center text-center p-6 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-border-light flex items-center justify-center text-text-muted">
            <Inbox className="w-6 h-6" />
          </div>
          <div className="max-w-md space-y-1">
            <h3 className="font-serif-display text-base text-text-primary">
              No Notifications Found
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              {unreadOnly
                ? "You have reviewed all active bulletins. Toggle off 'Show unread only' to see your complete log history."
                : "You do not have any notifications in this category yet. When updates occur on your saved parcels, inspections, or builds, they will appear here."}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((item) => {
            const visual = getNotificationVisuals(item);
            const Icon = visual.icon;
            const isUnread = !item.readAt;

            return (
              <div
                key={item.id}
                className={`group p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                  isUnread
                    ? "bg-white border-green/30 shadow-xs ring-1 ring-green/10"
                    : "bg-surface/60 border-border-light hover:bg-white hover:border-border-light"
                }`}
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {/* Category Icon */}
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${visual.bg} ${visual.textColor} ${visual.borderColor}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Body Content */}
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green">
                        {visual.label}
                      </span>
                      {isUnread && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green text-white text-[9px] font-bold">
                          New
                        </span>
                      )}
                      <span className="text-[11px] text-text-muted">
                        •{" "}
                        {new Date(item.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-base text-text-primary font-semibold leading-tight">
                      {item.title}
                    </h3>

                    <p className="text-xs text-text-secondary leading-relaxed pt-0.5">
                      {item.message}
                    </p>

                    {/* Quick Resource Link */}
                    <div className="pt-2">
                      <Link
                        href={visual.href}
                        onClick={() => {
                          if (isUnread) handleMarkRead(item.id);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-green hover:underline"
                      >
                        <span>{visual.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Action Icons */}
                <div className="flex sm:flex-col items-center justify-end gap-1.5 shrink-0 self-end sm:self-start pt-2 sm:pt-0">
                  {isUnread && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(item.id)}
                      className="p-2 rounded-xl text-xs font-semibold text-text-secondary hover:text-green hover:bg-green/10 transition-colors"
                      title="Mark as read"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl text-xs font-semibold text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete notification"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
