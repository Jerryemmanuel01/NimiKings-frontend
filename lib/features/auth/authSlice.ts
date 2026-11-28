import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthUser, AuthTokens, RoleType } from "@/types/auth";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  selectedRole: RoleType | null;
}

const getStoredAuth = (): Partial<AuthState> => {
  if (typeof window === "undefined") return {};
  try {
    const storedUser = localStorage.getItem("nk_user");
    const storedToken = localStorage.getItem("nk_token");
    const storedRefresh = localStorage.getItem("nk_refresh");
    const storedRole = localStorage.getItem("nk_role") as RoleType | null;

    if (storedUser && storedToken && storedToken !== "undefined") {
      const parsedUser = JSON.parse(storedUser) as AuthUser;
      return {
        user: parsedUser,
        accessToken: storedToken,
        refreshToken: storedRefresh,
        isAuthenticated: true,
        selectedRole: storedRole || parsedUser?.roles?.[0] || "CUSTOMER",
      };
    }
  } catch {
    // If parsing fails, proceed with default empty state
  }
  return {};
};

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  selectedRole: null,
  ...getStoredAuth(),
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user: AuthUser;
        tokens?: AuthTokens;
        rememberMe?: boolean;
      }>
    ) => {
      const { user, tokens } = action.payload;
      const effectiveAccessToken = tokens?.accessToken || state.accessToken;

      // Only mark authenticated if we actually have an access token
      if (!effectiveAccessToken) {
        return;
      }

      state.user = user;
      state.isAuthenticated = true;
      state.selectedRole = user.roles?.[0] || state.selectedRole || "CUSTOMER";

      if (tokens?.accessToken) {
        state.accessToken = tokens.accessToken;
        state.refreshToken = tokens.refreshToken;
      }

      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("nk_user", JSON.stringify(user));
          localStorage.setItem(
            "nk_role",
            user.roles?.[0] || state.selectedRole || "CUSTOMER"
          );
          if (tokens?.accessToken) {
            localStorage.setItem("nk_token", tokens.accessToken);
            localStorage.setItem("nk_refresh", tokens.refreshToken);
          }
        } catch {
          // Ignore localStorage errors
        }
      }
    },
    setSelectedRole: (state, action: PayloadAction<RoleType>) => {
      state.selectedRole = action.payload;
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("nk_role", action.payload);
        } catch {
          // Ignore
        }
      }
    },
    updateUser: (state, action: PayloadAction<Partial<AuthUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        if (typeof window !== "undefined") {
          try {
            localStorage.setItem("nk_user", JSON.stringify(state.user));
          } catch {
            // Ignore
          }
        }
      }
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.selectedRole = null;

      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem("nk_user");
          localStorage.removeItem("nk_token");
          localStorage.removeItem("nk_refresh");
          localStorage.removeItem("nk_role");
        } catch {
          // Ignore
        }
      }
    },
  },
});

export const { setCredentials, setSelectedRole, updateUser, logout } =
  authSlice.actions;
export default authSlice.reducer;
