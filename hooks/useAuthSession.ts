"use client";

import { useState, useEffect } from "react";
import { useAppSelector } from "@/lib/store";
import { useLogoutMutation } from "@/lib/features/auth/authApi";
import { AuthUser, RoleType } from "@/types/auth";
import { useRouter } from "next/navigation";

export interface AuthSession {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  role: RoleType | null;
  isCustomer: boolean;
  isAgent: boolean;
  isAdmin: boolean;
  portalHref: string;
  logout: () => Promise<void>;
  isLoggingOut: boolean;
}

/**
 * Custom hook providing reactive session state, role helpers, and logout handling.
 * Adheres to SRP by abstracting Redux auth state and navigation from UI components,
 * and prevents SSR/client hydration mismatches when session state is loaded from localStorage.
 */
export function useAuthSession(): AuthSession {
  const router = useRouter();
  const [isHydrated, setIsHydrated] = useState(false);
  const {
    user: rawUser,
    isAuthenticated: rawIsAuthenticated,
    selectedRole,
  } = useAppSelector((state) => state.auth);
  const [triggerLogout, { isLoading: isLoggingOut }] = useLogoutMutation();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const user = isHydrated ? rawUser : null;
  const isAuthenticated = isHydrated && rawIsAuthenticated;

  const activeRole: RoleType | null = isHydrated
    ? selectedRole || (rawUser?.roles && rawUser.roles.length > 0 ? rawUser.roles[0] : null)
    : null;

  const isCustomer = activeRole === "CUSTOMER";
  const isAgent = activeRole === "AGENT";
  const isAdmin = activeRole === "ADMIN" || activeRole === "SUPER_ADMIN";

  const portalHref =
    activeRole === "ADMIN" || activeRole === "SUPER_ADMIN"
      ? "/dashboard/admin"
      : activeRole === "AGENT"
      ? "/dashboard/agent"
      : "/dashboard/customer";

  const logout = async () => {
    try {
      await triggerLogout().unwrap();
    } catch {
      // Ignored: slice reset handled in onQueryStarted
    } finally {
      router.push("/auth/login");
    }
  };

  return {
    user,
    isAuthenticated,
    isHydrated,
    role: activeRole,
    isCustomer,
    isAgent,
    isAdmin,
    portalHref,
    logout,
    isLoggingOut,
  };
}
