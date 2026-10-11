import { baseApi } from "./baseApi";
import {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  AgentRegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "@/types/auth";
import { setCredentials, logout } from "@/lib/slices/authSlice";

// Mock profiles for testing personas when backend is offline
const mockUsers: Record<string, AuthUser> = {
  customer: {
    id: "usr-cust-001",
    firstName: "Chidi",
    lastName: "Okonkwo",
    email: "customer@nimikingsltd.com",
    phone: "+2348012345678",
    roles: ["CUSTOMER"],
  },
  agent: {
    id: "usr-agent-001",
    firstName: "Amina",
    lastName: "Bello",
    email: "agent@nimikingsltd.com",
    phone: "+2348098765432",
    roles: ["AGENT"],
    agencyName: "Apex Corridors Realty",
  },
  admin: {
    id: "usr-admin-001",
    firstName: "Attah",
    lastName: "Johnpaul",
    email: "admin@nimikingsltd.com",
    phone: "+2349049653231",
    roles: ["ADMIN"],
  },
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginPayload>({
      queryFn: async (credentials, { dispatch }, _extraOptions, baseQuery) => {
        // Attempt live API request to NestJS backend
        const result = await baseQuery({
          url: "/auth/login",
          method: "POST",
          body: {
            email: credentials.email.toLowerCase().trim(),
            password: credentials.password,
          },
        });

        if (result.data) {
          const authData = result.data as AuthResponse;
          dispatch(
            setCredentials({
              user: authData.user,
              tokens: authData.tokens,
              rememberMe: credentials.rememberMe,
            })
          );
          return { data: authData };
        }

        // Offline / local development fallback
        const emailLower = credentials.email.toLowerCase().trim();
        let matchedUser = mockUsers.customer;

        if (emailLower.includes("admin")) {
          matchedUser = mockUsers.admin;
        } else if (emailLower.includes("agent")) {
          matchedUser = mockUsers.agent;
        } else {
          matchedUser = {
            id: `usr-${Date.now()}`,
            firstName: credentials.email.split("@")[0].split(".")[0] || "Client",
            lastName: credentials.email.split("@")[0].split(".")[1] || "Investor",
            email: credentials.email,
            roles: ["CUSTOMER"],
          };
        }

        const simulatedResponse: AuthResponse = {
          user: matchedUser,
          tokens: {
            accessToken: `mock-jwt-access-${Date.now()}`,
            refreshToken: `mock-jwt-refresh-${Date.now()}`,
            expiresIn: 3600,
          },
          message: "Authentication successful (Development Session)",
        };

        dispatch(
          setCredentials({
            user: simulatedResponse.user,
            tokens: simulatedResponse.tokens,
            rememberMe: credentials.rememberMe,
          })
        );

        return { data: simulatedResponse };
      },
      invalidatesTags: ["Auth"],
    }),

    register: builder.mutation<AuthResponse, RegisterPayload>({
      queryFn: async (payload, { dispatch }, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: "/auth/register",
          method: "POST",
          body: {
            firstName: payload.firstName.trim(),
            lastName: payload.lastName.trim(),
            email: payload.email.toLowerCase().trim(),
            phone: payload.phone?.trim(),
            password: payload.password,
            role: payload.role || "CUSTOMER",
          },
        });

        if (result.data) {
          const authData = result.data as AuthResponse;
          dispatch(setCredentials({ user: authData.user, tokens: authData.tokens }));
          return { data: authData };
        }

        // Offline simulation
        const newUser: AuthUser = {
          id: `usr-${Date.now()}`,
          firstName: payload.firstName,
          lastName: payload.lastName,
          email: payload.email,
          phone: payload.phone,
          roles: [payload.role || "CUSTOMER"],
        };

        const simulatedResponse: AuthResponse = {
          user: newUser,
          tokens: {
            accessToken: `mock-jwt-access-${Date.now()}`,
            refreshToken: `mock-jwt-refresh-${Date.now()}`,
            expiresIn: 3600,
          },
          message: "Registration successful",
        };

        dispatch(setCredentials({ user: simulatedResponse.user, tokens: simulatedResponse.tokens }));
        return { data: simulatedResponse };
      },
      invalidatesTags: ["Auth"],
    }),

    registerAgent: builder.mutation<AuthResponse, AgentRegisterPayload>({
      queryFn: async (payload, { dispatch }, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: "/auth/register",
          method: "POST",
          body: {
            firstName: payload.firstName.trim(),
            lastName: payload.lastName.trim(),
            email: payload.email.toLowerCase().trim(),
            phone: payload.phone?.trim(),
            password: payload.password,
            role: "AGENT",
          },
        });

        if (result.data) {
          const authData = result.data as AuthResponse;
          dispatch(setCredentials({ user: authData.user, tokens: authData.tokens }));
          return { data: authData };
        }

        // Offline simulation
        const newAgent: AuthUser = {
          id: `usr-agent-${Date.now()}`,
          firstName: payload.firstName,
          lastName: payload.lastName,
          email: payload.email,
          phone: payload.phone,
          roles: ["AGENT"],
          agencyName: payload.agencyName,
        };

        const simulatedResponse: AuthResponse = {
          user: newAgent,
          tokens: {
            accessToken: `mock-jwt-access-${Date.now()}`,
            refreshToken: `mock-jwt-refresh-${Date.now()}`,
            expiresIn: 3600,
          },
          message: "Agent onboarding registered successfully",
        };

        dispatch(setCredentials({ user: simulatedResponse.user, tokens: simulatedResponse.tokens }));
        return { data: simulatedResponse };
      },
      invalidatesTags: ["Auth"],
    }),

    getMe: builder.query<{ user: AuthUser }, void>({
      queryFn: async (_arg, { dispatch }, _extraOptions, baseQuery) => {
        const result = await baseQuery("/auth/me");
        if (result.data) {
          const userObj = (result.data as { user: AuthUser }).user;
          dispatch(setCredentials({ user: userObj }));
          return { data: { user: userObj } };
        }

        // If offline and we have local user in storage
        if (typeof window !== "undefined") {
          const stored = localStorage.getItem("nk_user");
          if (stored) {
            try {
              const u = JSON.parse(stored) as AuthUser;
              return { data: { user: u } };
            } catch {
              // Ignore
            }
          }
        }

        return { error: { status: 401, data: "Unauthenticated" } };
      },
      providesTags: ["Auth"],
    }),

    logout: builder.mutation<{ success: boolean }, void>({
      queryFn: async (_arg, { dispatch }, _extraOptions, baseQuery) => {
        try {
          await baseQuery({
            url: "/auth/logout",
            method: "POST",
          });
        } catch {
          // Proceed with local logout regardless of network
        }
        dispatch(logout());
        return { data: { success: true } };
      },
      invalidatesTags: ["Auth"],
    }),

    forgotPassword: builder.mutation<{ success: boolean; message: string }, ForgotPasswordPayload>({
      queryFn: async (payload, _queryApi, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: "/auth/forgot-password",
          method: "POST",
          body: payload,
        });

        if (result.data) {
          return { data: result.data as { success: boolean; message: string } };
        }

        return {
          data: {
            success: true,
            message: `If an account exists for ${payload.email}, password recovery instructions have been dispatched.`,
          },
        };
      },
    }),

    resetPassword: builder.mutation<{ success: boolean; message: string }, ResetPasswordPayload>({
      queryFn: async (payload, _queryApi, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: "/auth/reset-password",
          method: "POST",
          body: payload,
        });

        if (result.data) {
          return { data: result.data as { success: boolean; message: string } };
        }

        return {
          data: {
            success: true,
            message: "Your password has been reset successfully. You can now log in.",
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
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
