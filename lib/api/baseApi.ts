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

const rawBaseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  prepareHeaders: (headers, { getState }) => {
    headers.set("Accept", "application/json");

    // Attach JWT Bearer token from Redux state or local storage
    const state = getState() as { auth?: { accessToken?: string | null } };
    const token =
      state.auth?.accessToken ||
      (typeof window !== "undefined" ? localStorage.getItem("nk_token") : null);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

/**
 * Enhanced base query with automatic JWT rotation.
 * If an endpoint returns 401 Unauthorized, it attempts to rotate the refresh token
 * against POST /auth/refresh and replay the original request.
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  // If unauthorized and not already calling auth endpoints, try token rotation
  const isAuthEndpoint =
    typeof args === "string"
      ? args.includes("/auth/login") || args.includes("/auth/refresh")
      : args.url.includes("/auth/login") || args.url.includes("/auth/refresh");

  if (result.error && result.error.status === 401 && !isAuthEndpoint) {
    const state = api.getState() as {
      auth?: { user?: AuthUser | null; refreshToken?: string | null };
    };
    const refreshToken =
      state.auth?.refreshToken ||
      (typeof window !== "undefined" ? localStorage.getItem("nk_refresh") : null);

    if (refreshToken) {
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
    } else {
      api.dispatch(logout());
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Property", "Inspection", "Inquiry", "Auth"],
  endpoints: () => ({}),
});
