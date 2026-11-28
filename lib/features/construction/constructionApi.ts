import { baseApi } from "@/lib/api/baseApi";
import {
  ConstructionProjectStatus,
  ConstructionMilestoneItem,
  ConstructionUpdateItem,
  ConstructionExpenseItem,
  ConstructionFinancialSummary,
  ConstructionProjectListItem,
  PaginatedConstructionProjectsResponse,
  ConstructionProjectDossier,
  CreateConstructionProjectPayload,
  UpdateConstructionProjectPayload,
  ConstructionProjectQueryParams,
  CreateMilestonePayload,
  UpdateMilestonePayload,
  CreateProjectUpdatePayload,
  UpdateProjectUpdatePayload,
  CreateProjectExpensePayload,
  UpdateProjectExpensePayload,
  ProjectExpenseQueryParams,
  ProjectUpdateQueryParams,
  PublicConstructionProjectQueryParams,
} from "@/types/construction";

export const constructionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ----------------------------------------------------
    // 1. PROJECTS (ADMIN & MANAGEMENT)
    // ----------------------------------------------------
    getConstructionProjects: builder.query<
      PaginatedConstructionProjectsResponse,
      ConstructionProjectQueryParams | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.search) queryParams.append("search", params.search);
        if (params?.status) queryParams.append("status", params.status);
        if (params?.propertyId) queryParams.append("propertyId", params.propertyId);
        if (params?.projectManagerId) queryParams.append("projectManagerId", params.projectManagerId);
        if (params?.sortBy) queryParams.append("sortBy", params.sortBy);
        if (params?.sortOrder) queryParams.append("sortOrder", params.sortOrder);
        if (params?.page) queryParams.append("page", String(params.page));
        if (params?.limit) queryParams.append("limit", String(params.limit));

        const qs = queryParams.toString();
        return `/construction/projects${qs ? `?${qs}` : ""}`;
      },
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({
                type: "ConstructionProject" as const,
                id,
              })),
              { type: "ConstructionProject", id: "LIST" },
            ]
          : [{ type: "ConstructionProject", id: "LIST" }],
    }),

    getConstructionProjectById: builder.query<
      ConstructionProjectDossier,
      string
    >({
      query: (id) => `/construction/projects/${id}`,
      providesTags: (_result, _error, id) => [
        { type: "ConstructionProject", id },
      ],
    }),

    createConstructionProject: builder.mutation<
      { message: string; project: ConstructionProjectListItem },
      CreateConstructionProjectPayload
    >({
      query: (body) => ({
        url: "/construction/projects",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "ConstructionProject", id: "LIST" }],
    }),

    updateConstructionProject: builder.mutation<
      { message: string; project: any },
      { id: string; body: UpdateConstructionProjectPayload }
    >({
      query: ({ id, body }) => ({
        url: `/construction/projects/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "ConstructionProject", id },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    deleteConstructionProject: builder.mutation<
      { message: string },
      string
    >({
      query: (id) => ({
        url: `/construction/projects/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "ConstructionProject", id: "LIST" }],
    }),

    // ----------------------------------------------------
    // 2. MILESTONES (WBS)
    // ----------------------------------------------------
    getProjectMilestones: builder.query<
      ConstructionMilestoneItem[],
      string
    >({
      query: (projectId) => `/construction/projects/${projectId}/milestones`,
      providesTags: (_result, _error, projectId) => [
        { type: "ConstructionProject", id: `MILESTONES_${projectId}` },
      ],
    }),

    getMilestoneById: builder.query<
      ConstructionMilestoneItem,
      string
    >({
      query: (id) => `/construction/milestones/${id}`,
    }),

    createMilestone: builder.mutation<
      { message: string; milestone: ConstructionMilestoneItem },
      { projectId: string; body: CreateMilestonePayload }
    >({
      query: ({ projectId, body }) => ({
        url: `/construction/projects/${projectId}/milestones`,
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `MILESTONES_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    updateMilestone: builder.mutation<
      { message: string; milestone: ConstructionMilestoneItem },
      { id: string; projectId: string; body: UpdateMilestonePayload }
    >({
      query: ({ id, body }) => ({
        url: `/construction/milestones/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `MILESTONES_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    deleteMilestone: builder.mutation<
      { message: string },
      { id: string; projectId: string }
    >({
      query: ({ id }) => ({
        url: `/construction/milestones/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `MILESTONES_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    // ----------------------------------------------------
    // 3. FIELD PROGRESS UPDATES & MEDIA
    // ----------------------------------------------------
    getProjectUpdates: builder.query<
      { data: ConstructionUpdateItem[]; meta: any },
      { projectId: string; params?: ProjectUpdateQueryParams }
    >({
      query: ({ projectId, params }) => {
        const queryParams = new URLSearchParams();
        if (params?.milestoneId) queryParams.append("milestoneId", params.milestoneId);
        if (params?.page) queryParams.append("page", String(params.page));
        if (params?.limit) queryParams.append("limit", String(params.limit));

        const qs = queryParams.toString();
        return `/construction/projects/${projectId}/updates${qs ? `?${qs}` : ""}`;
      },
      providesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: `UPDATES_${projectId}` },
      ],
    }),

    getProjectUpdateById: builder.query<ConstructionUpdateItem, string>({
      query: (id) => `/construction/updates/${id}`,
    }),

    createProjectUpdate: builder.mutation<
      { message: string; update: ConstructionUpdateItem },
      { projectId: string; body: CreateProjectUpdatePayload }
    >({
      query: ({ projectId, body }) => ({
        url: `/construction/projects/${projectId}/updates`,
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `UPDATES_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    updateProjectUpdate: builder.mutation<
      { message: string; update: ConstructionUpdateItem },
      { id: string; projectId: string; body: UpdateProjectUpdatePayload }
    >({
      query: ({ id, body }) => ({
        url: `/construction/updates/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `UPDATES_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    deleteProjectUpdate: builder.mutation<
      { message: string },
      { id: string; projectId: string }
    >({
      query: ({ id }) => ({
        url: `/construction/updates/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `UPDATES_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    // ----------------------------------------------------
    // 4. FINANCIALS & EXPENSE LEDGER
    // ----------------------------------------------------
    getProjectExpenses: builder.query<
      { data: ConstructionExpenseItem[]; meta: any },
      { projectId: string; params?: ProjectExpenseQueryParams }
    >({
      query: ({ projectId, params }) => {
        const queryParams = new URLSearchParams();
        if (params?.category) queryParams.append("category", params.category);
        if (params?.startDate) queryParams.append("startDate", params.startDate);
        if (params?.endDate) queryParams.append("endDate", params.endDate);
        if (params?.minAmount) queryParams.append("minAmount", String(params.minAmount));
        if (params?.maxAmount) queryParams.append("maxAmount", String(params.maxAmount));
        if (params?.page) queryParams.append("page", String(params.page));
        if (params?.limit) queryParams.append("limit", String(params.limit));

        const qs = queryParams.toString();
        return `/construction/projects/${projectId}/expenses${qs ? `?${qs}` : ""}`;
      },
      providesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: `EXPENSES_${projectId}` },
      ],
    }),

    getProjectFinancialSummary: builder.query<
      { project: any; financialSummary: ConstructionFinancialSummary },
      string
    >({
      query: (projectId) => `/construction/projects/${projectId}/financial-summary`,
      providesTags: (_result, _error, projectId) => [
        { type: "ConstructionProject", id: `FINANCIALS_${projectId}` },
      ],
    }),

    getExpenseById: builder.query<ConstructionExpenseItem, string>({
      query: (id) => `/construction/expenses/${id}`,
    }),

    recordProjectExpense: builder.mutation<
      { message: string; expense: ConstructionExpenseItem },
      { projectId: string; body: CreateProjectExpensePayload }
    >({
      query: ({ projectId, body }) => ({
        url: `/construction/projects/${projectId}/expenses`,
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `EXPENSES_${projectId}` },
        { type: "ConstructionProject", id: `FINANCIALS_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    updateProjectExpense: builder.mutation<
      { message: string; expense: ConstructionExpenseItem },
      { id: string; projectId: string; body: UpdateProjectExpensePayload }
    >({
      query: ({ id, body }) => ({
        url: `/construction/expenses/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `EXPENSES_${projectId}` },
        { type: "ConstructionProject", id: `FINANCIALS_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    deleteProjectExpense: builder.mutation<
      { message: string },
      { id: string; projectId: string }
    >({
      query: ({ id }) => ({
        url: `/construction/expenses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { projectId }) => [
        { type: "ConstructionProject", id: projectId },
        { type: "ConstructionProject", id: `EXPENSES_${projectId}` },
        { type: "ConstructionProject", id: `FINANCIALS_${projectId}` },
        { type: "ConstructionProject", id: "LIST" },
      ],
    }),

    // ----------------------------------------------------
    // 5. PUBLIC CATALOG & SHOWCASE
    // ----------------------------------------------------
    getPublicConstructionProjects: builder.query<
      { data: any[]; meta: any },
      PublicConstructionProjectQueryParams | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.status) queryParams.append("status", params.status);
        if (params?.city) queryParams.append("city", params.city);
        if (params?.state) queryParams.append("state", params.state);
        if (params?.search) queryParams.append("search", params.search);
        if (params?.page) queryParams.append("page", String(params.page));
        if (params?.limit) queryParams.append("limit", String(params.limit));

        const qs = queryParams.toString();
        return `/construction/public/projects${qs ? `?${qs}` : ""}`;
      },
    }),

    getPublicConstructionProjectDetail: builder.query<any, string>({
      query: (codeOrId) => `/construction/public/projects/${codeOrId}`,
    }),
  }),
});

export const {
  useGetConstructionProjectsQuery,
  useGetConstructionProjectByIdQuery,
  useCreateConstructionProjectMutation,
  useUpdateConstructionProjectMutation,
  useDeleteConstructionProjectMutation,
  useGetProjectMilestonesQuery,
  useGetMilestoneByIdQuery,
  useCreateMilestoneMutation,
  useUpdateMilestoneMutation,
  useDeleteMilestoneMutation,
  useGetProjectUpdatesQuery,
  useGetProjectUpdateByIdQuery,
  useCreateProjectUpdateMutation,
  useUpdateProjectUpdateMutation,
  useDeleteProjectUpdateMutation,
  useGetProjectExpensesQuery,
  useGetProjectFinancialSummaryQuery,
  useGetExpenseByIdQuery,
  useRecordProjectExpenseMutation,
  useUpdateProjectExpenseMutation,
  useDeleteProjectExpenseMutation,
  useGetPublicConstructionProjectsQuery,
  useGetPublicConstructionProjectDetailQuery,
} = constructionApi;

