import { baseApi } from "@/lib/api/baseApi";
import {
  PropertyVerificationsResponse,
  PropertyVerificationDossier,
  ReviewPropertyVerificationPayload,
  AssignVerificationOfficerPayload,
  UploadVerificationDocumentPayload,
  VerifyIndividualDocumentPayload,
} from "@/types/verification";

export const verificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ==========================================
    // 1. CADASTRAL VERIFICATION QUEUE
    // ==========================================
    getPropertyVerifications: builder.query<
      PropertyVerificationsResponse,
      {
        page?: number;
        limit?: number;
        status?: string;
        riskLevel?: string;
        search?: string;
        assignedTo?: string;
      } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params) {
          if (params.page) searchParams.append("page", String(params.page));
          if (params.limit) searchParams.append("limit", String(params.limit));
          if (params.status && params.status !== "ALL")
            searchParams.append("status", params.status);
          if (params.riskLevel && params.riskLevel !== "ALL")
            searchParams.append("riskLevel", params.riskLevel);
          if (params.search) searchParams.append("search", params.search);
          if (params.assignedTo) searchParams.append("assignedTo", params.assignedTo);
        }
        return `/property-verification?${searchParams.toString()}`;
      },
      providesTags: ["PropertyVerification"],
    }),

    getPropertyVerificationDossier: builder.query<
      PropertyVerificationDossier,
      string
    >({
      query: (propertyId) => `/property-verification/${propertyId}`,
      providesTags: (_res, _err, propertyId) => [
        { type: "PropertyVerification", id: propertyId },
      ],
    }),

    getPublicVerificationSummary: builder.query<any, string>({
      query: (propertyId) => `/property-verification/${propertyId}/public`,
    }),

    // ==========================================
    // 2. VERIFICATION ACTIONS & REVIEWS
    // ==========================================
    submitPropertyVerification: builder.mutation<
      any,
      { propertyId: string; remarks?: string }
    >({
      query: ({ propertyId, remarks }) => ({
        url: `/property-verification/${propertyId}/submit`,
        method: "POST",
        body: { remarks },
      }),
      invalidatesTags: ["PropertyVerification", "Property", "AdminProperty"],
    }),

    assignVerificationOfficer: builder.mutation<
      any,
      { propertyId: string; body: AssignVerificationOfficerPayload }
    >({
      query: ({ propertyId, body }) => ({
        url: `/property-verification/${propertyId}/assign`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["PropertyVerification", "Property", "AdminProperty"],
    }),

    reviewPropertyVerification: builder.mutation<
      any,
      { propertyId: string; body: ReviewPropertyVerificationPayload }
    >({
      query: ({ propertyId, body }) => ({
        url: `/property-verification/${propertyId}/review`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["PropertyVerification", "Property", "AdminProperty", "AdminDashboard"],
    }),

    // ==========================================
    // 3. DOCUMENT VAULT MANAGEMENT
    // ==========================================
    uploadVerificationDocument: builder.mutation<
      any,
      { propertyId: string; body: UploadVerificationDocumentPayload }
    >({
      query: ({ propertyId, body }) => ({
        url: `/property-verification/${propertyId}/documents`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["PropertyVerification"],
    }),

    verifyIndividualDocument: builder.mutation<
      any,
      { propertyId: string; documentId: string; body: VerifyIndividualDocumentPayload }
    >({
      query: ({ propertyId, documentId, body }) => ({
        url: `/property-verification/${propertyId}/documents/${documentId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["PropertyVerification"],
    }),

    removeVerificationDocument: builder.mutation<
      { message: string },
      { propertyId: string; documentId: string }
    >({
      query: ({ propertyId, documentId }) => ({
        url: `/property-verification/${propertyId}/documents/${documentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PropertyVerification"],
    }),
  }),
});

export const {
  useGetPropertyVerificationsQuery,
  useGetPropertyVerificationDossierQuery,
  useGetPublicVerificationSummaryQuery,
  useSubmitPropertyVerificationMutation,
  useAssignVerificationOfficerMutation,
  useReviewPropertyVerificationMutation,
  useUploadVerificationDocumentMutation,
  useVerifyIndividualDocumentMutation,
  useRemoveVerificationDocumentMutation,
} = verificationApi;

