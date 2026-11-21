import { baseApi } from "@/lib/api/baseApi";
import {
  AuthResponse,
  RegisterResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  AgentRegisterPayload,
  VerifyEmailPayload,
  ResendVerificationPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  ChangePasswordPayload,
  ActiveSessionsResponse,
  AuthTokens,
} from "@/types/auth";
import { setCredentials, logout as logoutAction } from "./authSlice";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * POST /api/v1/auth/login
     * Authenticates user against live NestJS backend.
     * Automatically dispatches credentials to Redux on success.
     */
    login: builder.mutation<AuthResponse, LoginPayload>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: {
          email: credentials.email.toLowerCase().trim(),
          password: credentials.password,
        },
      }),
      async onQueryStarted(credentials, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user && data?.tokens) {
            dispatch(
              setCredentials({
                user: data.user,
                tokens: data.tokens,
                rememberMe: credentials.rememberMe,
              })
            );
          }
        } catch {
          // Failed requests handled by hook try/catch
        }
      },
      invalidatesTags: ["Auth", "CustomerDashboard", "UserProfile"],
    }),

    /**
     * POST /api/v1/auth/register
     * Registers a new Customer account (status: PENDING) and dispatches a 6-digit email verification code.
     */
    register: builder.mutation<RegisterResponse, RegisterPayload>({
      query: (payload) => ({
        url: "/auth/register",
        method: "POST",
        body: {
          firstName: payload.firstName.trim(),
          lastName: payload.lastName.trim(),
          email: payload.email.toLowerCase().trim(),
          phone: payload.phone?.trim() || undefined,
          password: payload.password,
          role: payload.role || "CUSTOMER",
        },
      }),
      async onQueryStarted(_payload, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user && data?.tokens) {
            dispatch(
              setCredentials({
                user: data.user,
                tokens: data.tokens,
              })
            );
          }
        } catch {}
      },
      invalidatesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/register (Role: AGENT)
     * Registers a licensed real estate broker or agent (status: PENDING) and dispatches a 6-digit email verification code.
     */
    registerAgent: builder.mutation<RegisterResponse, AgentRegisterPayload>({
      query: (payload) => ({
        url: "/auth/register",
        method: "POST",
        body: {
          firstName: payload.firstName.trim(),
          lastName: payload.lastName.trim(),
          email: payload.email.toLowerCase().trim(),
          phone: payload.phone?.trim() || undefined,
          password: payload.password,
          role: "AGENT",
        },
      }),
      async onQueryStarted(payload, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user && data?.tokens) {
            dispatch(
              setCredentials({
                user: {
                  ...data.user,
                  agencyName: payload.agencyName,
                },
                tokens: data.tokens,
              })
            );
          }
        } catch {}
      },
      invalidatesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/verify-email
     * Verifies 6-digit email code, activates account, and issues JWT access/refresh tokens.
     */
    verifyEmail: builder.mutation<AuthResponse, VerifyEmailPayload>({
      query: (payload) => ({
        url: "/auth/verify-email",
        method: "POST",
        body: {
          email: payload.email.toLowerCase().trim(),
          code: payload.code.trim(),
        },
      }),
      async onQueryStarted(_payload, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user && data?.tokens) {
            dispatch(
              setCredentials({
                user: data.user,
                tokens: data.tokens,
                rememberMe: true,
              })
            );
          }
        } catch {}
      },
      invalidatesTags: ["Auth", "CustomerDashboard", "UserProfile"],
    }),

    /**
     * POST /api/v1/auth/resend-verification
     * Resends a fresh 6-digit email verification code to an unverified account.
     */
    resendVerification: builder.mutation<
      { message: string },
      ResendVerificationPayload
    >({
      query: (payload) => ({
        url: "/auth/resend-verification",
        method: "POST",
        body: {
          email: payload.email.toLowerCase().trim(),
        },
      }),
    }),

    /**
     * POST /api/v1/auth/forgot-password
     * Dispatches a password reset security code (e.g. NK-123456) to the user's email.
     */
    forgotPassword: builder.mutation<
      { message: string },
      ForgotPasswordPayload
    >({
      query: (payload) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: {
          email: payload.email.toLowerCase().trim(),
        },
      }),
    }),

    /**
     * POST /api/v1/auth/reset-password
     * Resets account password using the security token received in email.
     */
    resetPassword: builder.mutation<{ message: string }, ResetPasswordPayload>({
      query: (payload) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: {
          token: payload.token.trim(),
          newPassword: payload.password,
        },
      }),
    }),

    /**
     * PATCH /api/v1/auth/change-password
     * Changes password for authenticated user (requires currentPassword verification).
     */
    changePassword: builder.mutation<
      { message: string },
      ChangePasswordPayload
    >({
      query: (body) => ({
        url: "/auth/change-password",
        method: "PATCH",
        body,
      }),
    }),

    /**
     * GET /api/v1/auth/me
     * Fetches current authenticated user's profile and active roles using JWT.
     */
    getMe: builder.query<{ user: AuthUser }, void>({
      query: () => "/auth/me",
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data?.user) {
            dispatch(setCredentials({ user: data.user }));
          }
        } catch {
          // Token expired or unauthenticated
        }
      },
      providesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/refresh
     * Explicit token rotation endpoint.
     */
    refreshToken: builder.mutation<
      { message: string; tokens: AuthTokens },
      { refreshToken: string }
    >({
      query: (body) => ({
        url: "/auth/refresh",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/logout
     * Revokes server-side refresh tokens and resets Redux state.
     */
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch {
          // Even if server request errors, clear local credentials
        } finally {
          dispatch(logoutAction());
        }
      },
      invalidatesTags: ["Auth"],
    }),

    /**
     * GET /api/v1/auth/sessions
     * Lists all active login sessions / devices for authenticated user.
     */
    getActiveSessions: builder.query<ActiveSessionsResponse, void>({
      query: () => "/auth/sessions",
      providesTags: ["Auth"],
    }),

    /**
     * DELETE /api/v1/auth/sessions/:sessionId
     * Remotely revokes a specific active login session.
     */
    revokeSession: builder.mutation<{ message: string }, string>({
      query: (sessionId) => ({
        url: `/auth/sessions/${sessionId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/revoke-other-sessions
     * Revokes all other active sessions for authenticated user.
     */
    revokeOtherSessions: builder.mutation<
      { message: string; revokedCount: number },
      void
    >({
      query: () => ({
        url: "/auth/revoke-other-sessions",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useRegisterAgentMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useGetMeQuery,
  useLogoutMutation,
  useRefreshTokenMutation,
  useGetActiveSessionsQuery,
  useRevokeSessionMutation,
  useRevokeOtherSessionsMutation,
} = authApi;
