import { baseApi } from "@/lib/api/baseApi";
import {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  AgentRegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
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
          dispatch(
            setCredentials({
              user: data.user,
              tokens: data.tokens,
              rememberMe: credentials.rememberMe,
            })
          );
        } catch {
          // Failed requests handled by component try/catch
        }
      },
      invalidatesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/register
     * Registers a new Customer account against NestJS backend.
     */
    register: builder.mutation<AuthResponse, RegisterPayload>({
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
          dispatch(
            setCredentials({
              user: data.user,
              tokens: data.tokens,
            })
          );
        } catch {}
      },
      invalidatesTags: ["Auth"],
    }),

    /**
     * POST /api/v1/auth/register (Role: AGENT)
     * Registers a licensed real estate broker or agent against NestJS backend.
     */
    registerAgent: builder.mutation<AuthResponse, AgentRegisterPayload>({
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
          dispatch(
            setCredentials({
              user: {
                ...data.user,
                agencyName: payload.agencyName,
              },
              tokens: data.tokens,
            })
          );
        } catch {}
      },
      invalidatesTags: ["Auth"],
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
     * Password recovery dispatch
     */
    forgotPassword: builder.mutation<
      { success: boolean; message: string },
      ForgotPasswordPayload
    >({
      queryFn: async (payload) => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return {
          data: {
            success: true,
            message: `Password reset instructions dispatched to ${payload.email}`,
          },
        };
      },
    }),

    /**
     * Reset password confirmation
     */
    resetPassword: builder.mutation<
      { success: boolean; message: string },
      ResetPasswordPayload
    >({
      queryFn: async () => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return {
          data: {
            success: true,
            message: "Password updated successfully. You may now log in.",
          },
        };
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useRegisterAgentMutation,
  useGetMeQuery,
  useLogoutMutation,
  useRefreshTokenMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
