import { baseApi } from "@/lib/api/baseApi";
import {
  AgentDashboardResponse,
  AgentPropertiesResponse,
  AgentPropertyQuery,
  AgentPropertyDetailsResponse,
  AgentLeadsResponse,
  AgentLeadQuery,
  AgentLeadDetailResponse,
  UpdateAgentLeadPayload,
  AgentClientsResponse,
  AgentProfileResponse,
  UpdateAgentProfilePayload,
  InspectionsResponse,
  ConfirmInspectionPayload,
  AgentInspectionReportPayload,
} from "@/types/agent";

export const agentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ==========================================
    // 1. BROKER COMMAND OVERVIEW
    // ==========================================
    getAgentDashboard: builder.query<AgentDashboardResponse, void>({
      query: () => "/users/agent/dashboard",
      providesTags: ["AgentDashboard"],
    }),

    // ==========================================
    // 2. ASSIGNED INVENTORY & PARCELS
    // ==========================================
    getAgentProperties: builder.query<AgentPropertiesResponse, AgentPropertyQuery | void>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.search) searchParams.append("search", params.search);
          if (params.propertyType && params.propertyType !== "ALL")
            searchParams.append("propertyType", params.propertyType);
          if (params.listingType && params.listingType !== "ALL")
            searchParams.append("listingType", params.listingType);
          if (params.status && params.status !== "ALL")
            searchParams.append("status", params.status);
          if (params.state) searchParams.append("state", params.state);
          if (params.city) searchParams.append("city", params.city);
        }
        return `/users/agent/properties?${searchParams.toString()}`;
      },
      providesTags: ["AgentProperty"],
    }),

    getAgentPropertyStats: builder.query<AgentPropertyDetailsResponse, string>({
      query: (propertyId) => `/users/agent/properties/${propertyId}/stats`,
      providesTags: (_res, _err, propertyId) => [{ type: "AgentProperty", id: propertyId }],
    }),

    // ==========================================
    // 3. LEADS PIPELINE & CLIENT CRM
    // ==========================================
    getAgentLeads: builder.query<AgentLeadsResponse, AgentLeadQuery | void>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.search) searchParams.append("search", params.search);
          if (params.status && params.status !== "ALL")
            searchParams.append("status", params.status);
          if (params.type && params.type !== "ALL")
            searchParams.append("type", params.type);
          if (params.propertyId) searchParams.append("propertyId", params.propertyId);
          if (params.sortBy) searchParams.append("sortBy", params.sortBy);
          if (params.sortOrder) searchParams.append("sortOrder", params.sortOrder);
        }
        return `/users/agent/leads?${searchParams.toString()}`;
      },
      providesTags: ["AgentLead"],
    }),

    getAgentLeadById: builder.query<AgentLeadDetailResponse, string>({
      query: (leadId) => `/users/agent/leads/${leadId}`,
      providesTags: (_res, _err, leadId) => [{ type: "AgentLead", id: leadId }],
    }),

    updateAgentLead: builder.mutation<
      { message: string; lead: any },
      { leadId: string; data: UpdateAgentLeadPayload }
    >({
      query: ({ leadId, data }) => ({
        url: `/users/agent/leads/${leadId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["AgentLead", "AgentDashboard"],
    }),

    getAgentClients: builder.query<
      AgentClientsResponse,
      { page?: number; limit?: number; search?: string } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.search) searchParams.append("search", params.search);
        }
        return `/users/agent/clients?${searchParams.toString()}`;
      },
      providesTags: ["AgentClient"],
    }),

    // ==========================================
    // 4. PROFESSIONAL PROFILE & ACCREDITATION
    // ==========================================
    getAgentProfile: builder.query<AgentProfileResponse, void>({
      query: () => "/users/agent/profile",
      providesTags: ["AgentProfile"],
    }),

    updateAgentProfile: builder.mutation<
      { message: string; data: AgentProfileResponse },
      UpdateAgentProfilePayload
    >({
      query: (body) => ({
        url: "/users/agent/profile",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["AgentProfile", "AgentDashboard"],
    }),

    getPublicAgentCard: builder.query<any, string>({
      query: (agentCode) => `/users/agents/public/${agentCode}`,
    }),

    // ==========================================
    // 5. INSPECTIONS & DISPATCH REPORTS
    // ==========================================
    getAgentInspections: builder.query<
      InspectionsResponse,
      { page?: number; limit?: number; status?: string; search?: string } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.status && params.status !== "ALL")
            searchParams.append("status", params.status);
          if (params.search) searchParams.append("search", params.search);
        }
        return `/inspections?${searchParams.toString()}`;
      },
      providesTags: ["AgentInspection"],
    }),

    confirmAgentInspection: builder.mutation<
      any,
      { id: string; data: ConfirmInspectionPayload }
    >({
      query: ({ id, data }) => ({
        url: `/inspections/${id}/confirm`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["AgentInspection", "AgentDashboard"],
    }),

    submitAgentInspectionReport: builder.mutation<
      any,
      { id: string; data: AgentInspectionReportPayload }
    >({
      query: ({ id, data }) => ({
        url: `/inspections/${id}/agent-report`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["AgentInspection", "AgentDashboard"],
    }),
  }),
});

export const {
  useGetAgentDashboardQuery,
  useGetAgentPropertiesQuery,
  useGetAgentPropertyStatsQuery,
  useGetAgentLeadsQuery,
  useGetAgentLeadByIdQuery,
  useUpdateAgentLeadMutation,
  useGetAgentClientsQuery,
  useGetAgentProfileQuery,
  useUpdateAgentProfileMutation,
  useGetPublicAgentCardQuery,
  useGetAgentInspectionsQuery,
  useConfirmAgentInspectionMutation,
  useSubmitAgentInspectionReportMutation,
} = agentApi;

