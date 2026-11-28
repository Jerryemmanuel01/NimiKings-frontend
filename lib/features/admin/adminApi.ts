import { baseApi } from "@/lib/api/baseApi";
import {
  AdminDashboardResponse,
  AdminUsersListResponse,
  AdminUserDossierResponse,
  CreateStaffUserPayload,
  UpdateUserStatusPayload,
  UpdateUserRolesPayload,
  AdminPropertiesListResponse,
  AdminPropertyItem,
  UpdateListingStatusPayload,
  AdminAssignAgentPayload,
  AdminKycQueueResponse,
  AdminKycQueueItem,
  ReviewKycPayload,
  AdminAuditLogsResponse,
  AdminAuditStatsResponse,
} from "@/types/admin";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ==========================================
    // 1. DASHBOARD ANALYTICS OVERVIEW
    // ==========================================
    getAdminDashboard: builder.query<AdminDashboardResponse, void>({
      query: () => "/admin/dashboard",
      providesTags: ["AdminDashboard"],
    }),

    // ==========================================
    // 2. ENTERPRISE USER DIRECTORY & RBAC
    // ==========================================
    getAdminUsers: builder.query<
      AdminUsersListResponse,
      {
        page?: number;
        limit?: number;
        search?: string;
        role?: string;
        status?: string;
        kycStatus?: string;
        sortBy?: string;
        sortOrder?: "asc" | "desc";
      } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.search) searchParams.append("search", params.search);
          if (params.role && params.role !== "ALL")
            searchParams.append("role", params.role);
          if (params.status && params.status !== "ALL")
            searchParams.append("status", params.status);
          if (params.kycStatus && params.kycStatus !== "ALL")
            searchParams.append("kycStatus", params.kycStatus);
          if (params.sortBy) searchParams.append("sortBy", params.sortBy);
          if (params.sortOrder)
            searchParams.append("sortOrder", params.sortOrder);
        }
        return `/admin/users?${searchParams.toString()}`;
      },
      providesTags: ["AdminUser"],
    }),

    getAdminUserById: builder.query<AdminUserDossierResponse, string>({
      query: (id) => `/admin/users/${id}`,
      providesTags: (_res, _err, id) => [{ type: "AdminUser", id }],
    }),

    updateUserStatus: builder.mutation<
      { message: string },
      { id: string; body: UpdateUserStatusPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/users/${id}/status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AdminUser", "AdminDashboard", "AdminAudit"],
    }),

    updateUserRoles: builder.mutation<
      { message: string },
      { id: string; body: UpdateUserRolesPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/users/${id}/roles`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AdminUser", "AdminDashboard", "AdminAudit"],
    }),

    createStaffUser: builder.mutation<
      { message: string; user: any; temporaryPassword?: string },
      CreateStaffUserPayload
    >({
      query: (body) => ({
        url: "/admin/users/staff",
        method: "POST",
        body,
      }),
      invalidatesTags: ["AdminUser", "AdminDashboard", "AdminAudit"],
    }),

    // ==========================================
    // 3. PROPERTY CATALOG & LISTING GOVERNANCE
    // ==========================================
    getAdminProperties: builder.query<
      AdminPropertiesListResponse,
      {
        page?: number;
        limit?: number;
        search?: string;
        propertyType?: string;
        listingStatus?: string;
      } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.search) searchParams.append("search", params.search);
          if (params.propertyType && params.propertyType !== "ALL")
            searchParams.append("propertyType", params.propertyType);
          if (params.listingStatus && params.listingStatus !== "ALL")
            searchParams.append("listingStatus", params.listingStatus);
        }
        return `/admin/properties?${searchParams.toString()}`;
      },
      providesTags: ["AdminProperty"],
    }),

    getAdminPropertyById: builder.query<AdminPropertyItem, string>({
      query: (id) => `/admin/properties/${id}`,
      providesTags: (_res, _err, id) => [{ type: "AdminProperty", id }],
    }),

    updatePropertyListingStatus: builder.mutation<
      { message: string },
      { id: string; body: UpdateListingStatusPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/properties/${id}/listing-status`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AdminProperty", "AdminDashboard", "Property", "AdminAudit"],
    }),

    assignAgentToProperty: builder.mutation<
      { message: string },
      { propertyId: string; body: AdminAssignAgentPayload }
    >({
      query: ({ propertyId, body }) => ({
        url: `/admin/properties/${propertyId}/assign-agent`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["AdminProperty", "AdminDashboard"],
    }),

    removeAgentFromProperty: builder.mutation<
      { message: string },
      { propertyId: string; agentId: string }
    >({
      query: ({ propertyId, agentId }) => ({
        url: `/admin/properties/${propertyId}/agents/${agentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminProperty", "AdminDashboard"],
    }),

    // ==========================================
    // 4. CENTRALIZED COMPLIANCE & KYC QUEUE
    // ==========================================
    getAdminKycQueue: builder.query<
      AdminKycQueueResponse,
      {
        page?: number;
        limit?: number;
        status?: string;
        search?: string;
        idType?: string;
      } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.status && params.status !== "ALL")
            searchParams.append("status", params.status);
          if (params.search) searchParams.append("search", params.search);
          if (params.idType && params.idType !== "ALL")
            searchParams.append("idType", params.idType);
        }
        return `/admin/kyc?${searchParams.toString()}`;
      },
      providesTags: ["AdminKyc"],
    }),

    getAdminKycDossier: builder.query<AdminKycQueueItem, string>({
      query: (customerId) => `/admin/kyc/${customerId}`,
      providesTags: (_res, _err, id) => [{ type: "AdminKyc", id }],
    }),

    reviewKycSubmission: builder.mutation<
      { message: string; customerProfile: any },
      { customerId: string; body: ReviewKycPayload }
    >({
      query: ({ customerId, body }) => ({
        url: `/admin/kyc/${customerId}/review`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AdminKyc", "AdminDashboard", "AdminUser", "AdminAudit"],
    }),

    // ==========================================
    // 5. SYSTEM AUDIT TRAIL & SECURITY MONITOR
    // ==========================================
    getAdminAuditLogs: builder.query<
      AdminAuditLogsResponse,
      {
        page?: number;
        limit?: number;
        search?: string;
        action?: string;
        entityType?: string;
        actorId?: string;
      } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.search) searchParams.append("search", params.search);
          if (params.action && params.action !== "ALL")
            searchParams.append("action", params.action);
          if (params.entityType && params.entityType !== "ALL")
            searchParams.append("entityType", params.entityType);
          if (params.actorId) searchParams.append("actorId", params.actorId);
        }
        return `/admin/audit-logs?${searchParams.toString()}`;
      },
      providesTags: ["AdminAudit"],
    }),

    getAdminAuditStats: builder.query<AdminAuditStatsResponse, void>({
      query: () => "/admin/audit-logs/stats",
      providesTags: ["AdminAudit"],
    }),
  }),
});

export const {
  useGetAdminDashboardQuery,
  useGetAdminUsersQuery,
  useGetAdminUserByIdQuery,
  useUpdateUserStatusMutation,
  useUpdateUserRolesMutation,
  useCreateStaffUserMutation,
  useGetAdminPropertiesQuery,
  useGetAdminPropertyByIdQuery,
  useUpdatePropertyListingStatusMutation,
  useAssignAgentToPropertyMutation,
  useRemoveAgentFromPropertyMutation,
  useGetAdminKycQueueQuery,
  useGetAdminKycDossierQuery,
  useReviewKycSubmissionMutation,
  useGetAdminAuditLogsQuery,
  useGetAdminAuditStatsQuery,
} = adminApi;

