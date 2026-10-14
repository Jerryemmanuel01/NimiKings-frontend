"use client";

import { useAppSelector } from "@/lib/store";
import { useLogoutMutation } from "@/lib/features/auth/authApi";
import { AuthUser, RoleType } from "@/types/auth";
import { useRouter } from "next/navigation";

export interface AuthSession {
  user: AuthUser | null;
  isAuthenticated: boolean;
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
 * Adheres to SRP by abstracting Redux auth state and navigation from UI components.
 */
export function useAuthSession(): AuthSession {
  const router = useRouter();
  const { user, isAuthenticated, selectedRole } = useAppSelector((state) => state.auth);
  const [triggerLogout, { isLoading: isLoggingOut }] = useLogoutMutation();

  const activeRole: RoleType | null =
    selectedRole || (user?.roles && user.roles.length > 0 ? user.roles[0] : null);

  const isCustomer = activeRole === "CUSTOMER";
  const isAgent = activeRole === "AGENT";
  const isAdmin = activeRole === "ADMIN";

  const portalHref = activeRole
    ? `/dashboard/${activeRole.toLowerCase()}`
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
    role: activeRole,
    isCustomer,
    isAgent,
    isAdmin,
    portalHref,
    logout,
    isLoggingOut,
  };
}
