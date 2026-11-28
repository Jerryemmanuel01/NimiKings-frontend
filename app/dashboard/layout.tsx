"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  LogOut,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Clock,
  Compass,
  Bell,
  CheckCheck,
  Trash2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useDashboardLayout } from "@/hooks/useDashboardLayout";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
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
    workspaceScrollRef,
    isMobileHeaderVisible,
    handleWorkspaceScroll,
  } = useDashboardLayout();

  if (!isHydrated) {
    return (
      <div className="dashboard-typography min-h-screen bg-green flex items-center justify-center p-6 text-center">
        <div className="space-y-4">
          <div className="relative w-14 h-14 mx-auto rounded-2xl bg-white/10 p-1 animate-pulse border border-gold/40 flex items-center justify-center shadow-2xl">
            <Shield className="w-7 h-7 text-gold" />
          </div>
          <div className="text-white/95 font-serif-display text-lg tracking-wide">
            Initializing NIMI KINGS Institutional Suite...
          </div>
          <p className="text-xs text-white/70 font-sans max-w-xs mx-auto">
            Establishing encrypted session and loading portfolio telemetry.
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const userInitials =
    user?.firstName && user?.lastName
      ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
      : "NK";

  const isCustomerPortal = pathname.startsWith("/dashboard/customer");

  return (
    <div className="dashboard-typography h-screen overflow-hidden bg-surface flex flex-col md:flex-row text-text-primary font-sans">
      {/* ======================================================== */}
      {/* MOBILE HEADER (md:hidden): Hide on Scroll Down, Show Up  */}
      {/* ======================================================== */}
      <div
        className={`md:hidden fixed top-0 inset-x-0 h-14 z-40 bg-green border-b border-white/15 px-4 flex items-center justify-between text-white transition-transform duration-300 ease-in-out ${
          isMobileHeaderVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Link href={`${isAuthenticated ? "/dashboard" : "/"}`} className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-white/10 p-0.5 border border-gold/40">
            <Image
              src="/logo.jpg"
              alt="Nimi Kings"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="block font-serif-display text-sm tracking-wide text-white leading-none">
              NIMI KINGS
            </span>
            <span className="block text-[9px] uppercase tracking-widest text-gold font-bold mt-0.5">
              {badgeLabel}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleNotifications}
            className="relative p-2 rounded-lg bg-white/10 text-white/85 hover:text-white border border-white/15"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gold text-text-primary text-[9px] font-extrabold flex items-center justify-center">
                {unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount}
              </span>
            )}
          </button>

          <button
            onClick={toggleMobileNav}
            className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SIDEBAR: Fixed Non-Scrolling Desktop & Mobile Slide-Over */}
      {/* ======================================================== */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-green text-white flex flex-col justify-between transition-all duration-300 ease-in-out md:static md:h-screen md:shrink-0 md:translate-x-0 ${
          mobileNavOpen ? "translate-x-0 w-72" : "-translate-x-full w-72"
        } ${
          isSidebarCollapsed ? "md:w-20" : "md:w-68"
        } border-r border-white/15 shadow-2xl md:shadow-none select-none`}
      >
        {/* Brand Bar (Pinned at Top of Sidebar) */}
        <div className="h-16 shrink-0 px-4 border-b border-white/15 flex items-center justify-between">
          <Link
            href={`${isAuthenticated ? "/dashboard" : "/"}`}
            className={`flex items-center gap-3 group ${
              isSidebarCollapsed ? "md:justify-center md:w-full" : ""
            }`}
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white/10 p-1 border border-gold/40 shrink-0 shadow-inner">
              <Image
                src="/logo.jpg"
                alt="NIMI KINGS Logo"
                fill
                className="object-cover"
              />
            </div>
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <span className="block font-serif-display text-sm font-bold text-white tracking-wider leading-tight group-hover:text-gold transition-colors truncate">
                  NIMI KINGS
                </span>
                <span className="block text-[9px] uppercase font-bold tracking-[0.18em] text-gold">
                  Real Estate Group
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={closeMobileNav}
            className="md:hidden text-white/75 hover:text-white p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={toggleSidebarCollapse}
            className="hidden md:flex items-center justify-center w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 text-white/75 hover:text-white border border-white/15 transition-colors"
            title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Scrollable Persona & Navigation Section */}
        <div className="flex-1 overflow-y-auto sidebar-scrollbar">
          {/* Client Portfolio Identity Card */}
          <div className="p-3.5">
            <div
              className={`rounded-xl bg-green-mid/90 border border-white/15 transition-all ${
                isSidebarCollapsed ? "md:p-2 md:flex md:justify-center" : "p-3.5"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold text-text-primary flex items-center justify-center font-bold text-xs shadow-md ring-2 ring-gold/30 shrink-0 overflow-hidden">
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={`${user.firstName} ${user.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    userInitials
                  )}
                </div>
                {!isSidebarCollapsed && (
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-xs text-white truncate">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" />
                      <span className="text-[10px] font-medium text-gold-light tracking-wide truncate">
                        {badgeLabel}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {!isSidebarCollapsed && isCustomerPortal && (
                <div className="mt-3 pt-2.5 border-t border-white/15 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-white/75 font-medium">
                      Investor Profile
                    </span>
                    <span className="font-bold text-gold">
                      {profileCompletion}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full transition-all duration-500"
                      style={{ width: `${profileCompletion}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Grouped Navigation Modules */}
          <nav className="px-3 pb-6 space-y-5">
            {Object.entries(groupedNavigation).map(([groupTitle, items]) => (
              <div key={groupTitle} className="space-y-1">
                {!isSidebarCollapsed && (
                  <span className="px-3 pb-1 block text-[9px] font-bold uppercase tracking-[0.16em] text-white/50">
                    {groupTitle}
                  </span>
                )}
                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.exact
                    ? pathname === item.href
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={closeMobileNav}
                      title={isSidebarCollapsed ? item.name : undefined}
                      className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                        isSidebarCollapsed ? "md:justify-center md:px-0" : ""
                      } ${
                        isActive
                          ? "bg-green-light text-white shadow-sm border border-gold/45 font-semibold"
                          : "text-white/75 hover:text-white hover:bg-white/10 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive
                              ? "text-gold"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        />
                        {!isSidebarCollapsed && (
                          <span className="truncate">{item.name}</span>
                        )}
                      </div>

                      {!isSidebarCollapsed && item.badge !== undefined && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                            item.badgeTone === "emerald"
                              ? "bg-white/15 text-gold-light border border-gold/35"
                              : item.badgeTone === "amber"
                              ? "bg-amber-500/20 text-amber-200 border border-amber-400/30"
                              : item.badgeTone === "red"
                              ? "bg-red-500/20 text-red-200 border border-red-400/30"
                              : "bg-gold/20 text-gold-light border border-gold/40"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}

                      {!isSidebarCollapsed && item.isExternal && (
                        <ExternalLink className="w-3 h-3 text-white/50 shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer: Marketplace & Logout */}
        <div className="p-3 border-t border-white/15 space-y-1.5 bg-green-mid">
          <Link
            href="/properties"
            title="Public Property Discovery"
            className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs text-white/80 hover:text-white hover:bg-white/10 transition-colors ${
              isSidebarCollapsed ? "md:justify-center md:px-0" : ""
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Compass className="w-4 h-4 text-gold shrink-0" />
              {!isSidebarCollapsed && <span>Explore Marketplace</span>}
            </span>
            {!isSidebarCollapsed && (
              <ExternalLink className="w-3 h-3 text-white/50" />
            )}
          </Link>

          <button
            onClick={() => logout()}
            disabled={isLoggingOut}
            title="Sign Out"
            className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-red-500/20 text-white/85 hover:text-red-200 border border-white/15 hover:border-red-400/30 transition-all disabled:opacity-50`}
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" />
            {!isSidebarCollapsed && (
              <span>{isLoggingOut ? "Signing Out..." : "Sign Out"}</span>
            )}
          </button>
        </div>
      </aside>

      {/* Backdrop overlay for mobile drawer */}
      {mobileNavOpen && (
        <div
          onClick={closeMobileNav}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* ======================================================== */}
      {/* MAIN WORKSPACE CONTENT AREA (Independent Scroll Pane)    */}
      {/* ======================================================== */}
      <div
        ref={workspaceScrollRef}
        onScroll={handleWorkspaceScroll}
        className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto"
      >
        {/* Mobile top header offset spacer */}
        <div className="h-14 shrink-0 md:hidden" />

        {/* Sticky Top Command Bar (Remains Fixed on Mobile & Desktop) */}
        <header
          className={`sticky z-30 h-13 sm:h-16 shrink-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-md border-b border-border-light transition-[top] duration-300 ease-in-out ${
            isMobileHeaderVisible ? "top-14 md:top-0" : "top-0"
          }`}
        >
          {/* Left: Breadcrumbs */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="hidden sm:inline-block text-xs font-medium text-text-secondary">
              {workspaceTitle}
            </span>
            <ChevronRight className="hidden sm:inline-block w-3.5 h-3.5 text-text-muted" />
            <h1 className="font-serif-display text-base sm:text-lg text-text-primary truncate">
              {currentSectionTitle}
            </h1>
          </div>

          {/* Right: Institutional Status Pills & Actions */}
          <div className="flex items-center gap-3">
            {/* Live KYC Status Pill for Customer Portal */}
            {isCustomerPortal && (
              <Link
                href="/dashboard/customer/kyc"
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wide border transition-all ${
                  kycStatus === "VERIFIED"
                    ? "bg-green/10 text-green border-green/25 hover:bg-green/15"
                    : kycStatus === "PENDING"
                    ? "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
                    : kycStatus === "REJECTED"
                    ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                    : "bg-gold-pale text-text-primary border-gold/50 hover:bg-gold/15"
                }`}
              >
                {kycStatus === "VERIFIED" ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-green" />
                    <span>KYC Verified</span>
                  </>
                ) : kycStatus === "PENDING" ? (
                  <>
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    <span>KYC In Review</span>
                  </>
                ) : kycStatus === "REJECTED" ? (
                  <>
                    <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                    <span>KYC Action Required</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-gold" />
                    <span className="hidden sm:inline">Complete KYC Verification</span>
                    <span className="sm:hidden">Verify KYC</span>
                  </>
                )}
              </Link>
            )}

            {/* Notification Bell (Desktop Only — Mobile uses Top Navbar Bell) & Shared Popover */}
            <div className="relative">
              <button
                onClick={toggleNotifications}
                className="hidden md:inline-flex relative p-2 rounded-xl bg-surface hover:bg-bg-elevated text-text-secondary hover:text-text-primary border border-border-light transition-colors"
                aria-label="Open Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-green text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                    {unreadNotificationsCount > 99
                      ? "99+"
                      : unreadNotificationsCount}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <>
                  <div
                    onClick={closeNotifications}
                    className="fixed inset-0 z-40"
                  />
                  <div className="fixed top-15 right-3 left-3 sm:left-auto sm:w-96 md:absolute md:top-full md:right-0 md:mt-2 rounded-2xl bg-white border border-border-light shadow-2xl z-50 overflow-hidden">
                    <div className="px-4 py-3.5 bg-green text-white flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-gold" />
                        <span className="font-serif-display text-sm">
                          Client Alerts & Telemetry
                        </span>
                        {unreadNotificationsCount > 0 && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold/20 text-gold-light">
                            {unreadNotificationsCount} new
                          </span>
                        )}
                      </div>
                      {unreadNotificationsCount > 0 && (
                        <button
                          onClick={handleMarkAllNotificationsRead}
                          className="text-[11px] font-semibold text-gold-light hover:underline flex items-center gap-1"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          <span>Mark all read</span>
                        </button>
                      )}
                    </div>

                    <div className="max-h-96 overflow-y-auto divide-y divide-bg-elevated">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center">
                          <Bell className="w-8 h-8 text-text-muted mx-auto mb-2" />
                          <p className="text-xs font-semibold text-text-secondary">
                            No notifications yet
                          </p>
                          <p className="text-[11px] text-text-muted mt-0.5">
                            Updates on your site inspections, enquiries, and KYC will appear here.
                          </p>
                        </div>
                      ) : (
                        notifications.map((notif) => {
                          const isUnread = !notif.readAt;
                          return (
                            <div
                              key={notif.id}
                              className={`p-3.5 transition-colors flex items-start justify-between gap-3 ${
                                isUnread
                                  ? "bg-gold-pale"
                                  : "bg-white hover:bg-surface"
                              }`}
                            >
                              <div
                                onClick={() =>
                                  isUnread &&
                                  handleMarkNotificationRead(notif.id)
                                }
                                className="flex-1 min-w-0 cursor-pointer"
                              >
                                <div className="flex items-center gap-2">
                                  {isUnread && (
                                    <span className="w-2 h-2 rounded-full bg-green shrink-0" />
                                  )}
                                  <p className="text-xs font-bold text-text-primary truncate">
                                    {notif.title}
                                  </p>
                                </div>
                                <p className="text-[11px] text-text-secondary mt-1 leading-relaxed">
                                  {notif.message}
                                </p>
                                <span className="block text-[10px] text-text-muted mt-1.5">
                                  {new Date(notif.createdAt).toLocaleDateString(
                                    "en-GB",
                                    {
                                      day: "numeric",
                                      month: "short",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    }
                                  )}
                                </span>
                              </div>

                              <button
                                onClick={() =>
                                  handleDeleteNotification(notif.id)
                                }
                                className="p-1.5 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                                title="Delete notification"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <div className="p-3 border-t border-border-light bg-surface text-center">
                      <Link
                        href="/dashboard/customer/notifications"
                        onClick={closeNotifications}
                        className="text-xs font-bold text-green hover:underline flex items-center justify-center gap-1.5"
                      >
                        <span>Open Notifications Center</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="hidden sm:block h-5 w-px bg-border-light" />

            {/* User Profile Quick Chip */}
            <Link
              href={
                isCustomerPortal
                  ? "/dashboard/customer/settings"
                  : "/dashboard"
              }
              className="hidden sm:flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-xl hover:bg-surface border border-transparent hover:border-border-light transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-green text-gold flex items-center justify-center font-bold text-xs border border-gold/30 overflow-hidden">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  userInitials
                )}
              </div>
              <div className="text-left">
                <span className="block text-xs font-bold text-text-primary leading-none">
                  {user?.firstName} {user?.lastName}
                </span>
                <span className="block text-[10px] text-text-secondary mt-0.5">
                  {user?.email}
                </span>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
