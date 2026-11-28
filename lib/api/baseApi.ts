import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { setCredentials, logout } from "@/lib/features/auth/authSlice";
import { AuthUser, AuthTokens } from "@/types/auth";

const getBaseUrl = (): string => {
  return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";
};

const PUBLIC_AUTH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/verify-email",
  "/auth/resend-verification",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/refresh",
];

const isPublicAuthPath = (url: string): boolean =>
  PUBLIC_AUTH_PATHS.some((path) => url.includes(path));

const rawBaseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  prepareHeaders: (headers, { getState, endpoint }) => {
    headers.set("Accept", "application/json");

    // Skip attaching stale Bearer tokens on public authentication endpoints
    const publicEndpoints = [
      "login",
      "register",
      "registerAgent",
      "verifyEmail",
      "resendVerification",
      "forgotPassword",
      "resetPassword",
    ];
    if (endpoint && publicEndpoints.includes(endpoint)) {
      return headers;
    }

    // Attach JWT Bearer token from Redux state or local storage
    const state = getState() as { auth?: { accessToken?: string | null } };
    const token =
      state.auth?.accessToken ||
      (typeof window !== "undefined" ? localStorage.getItem("nk_token") : null);

    // Do not send synthetic demo tokens to the live backend
    if (token && !token.startsWith("demo-access-")) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

/**
 * Enhanced base query with automatic JWT rotation.
 * If a protected endpoint returns 401 Unauthorized, it attempts to rotate the refresh token
 * against POST /auth/refresh and replay the original request.
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  const reqUrl = typeof args === "string" ? args : args.url;

  // Do not trigger session revocation on public auth routes or password verification failures
  const skipReauth =
    isPublicAuthPath(reqUrl) || reqUrl.includes("/auth/change-password");

  if (result.error && result.error.status === 401 && !skipReauth) {
    const state = api.getState() as {
      auth?: { user?: AuthUser | null; refreshToken?: string | null };
    };
    const refreshToken =
      state.auth?.refreshToken ||
      (typeof window !== "undefined" ? localStorage.getItem("nk_refresh") : null);

    if (refreshToken && !refreshToken.startsWith("demo-refresh-")) {
      const refreshResult = await rawBaseQuery(
        {
          url: "/auth/refresh",
          method: "POST",
          body: { refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const data = refreshResult.data as {
          tokens: AuthTokens;
        };

        if (state.auth?.user) {
          api.dispatch(
            setCredentials({
              user: state.auth.user,
              tokens: data.tokens,
            })
          );
        }

        // Retry original request with freshly acquired token
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        // Refresh token expired or revoked — revoke local session
        api.dispatch(logout());
      }
    } else if (!refreshToken?.startsWith("demo-refresh-")) {
      api.dispatch(logout());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Property",
    "Inspection",
    "Inquiry",
    "Enquiry",
    "Auth",
    "UserProfile",
    "CustomerDashboard",
    "Favorite",
    "Kyc",
    "SavedSearch",
    "Conversation",
    "Message",
    "Notification",
    "AssignedAgent",
    "ConstructionProject",
    "PropertyVerification",
    "Transaction",
    "AdminDashboard",
    "AdminUser",
    "AdminProperty",
    "AdminKyc",
    "AdminAudit",
    "AgentDashboard",
    "AgentProperty",
    "AgentLead",
    "AgentClient",
    "AgentProfile",
    "AgentInspection",
  ],
  endpoints: () => ({}),
});
