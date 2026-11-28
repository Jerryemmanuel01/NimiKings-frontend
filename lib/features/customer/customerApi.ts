import { baseApi } from "@/lib/api/baseApi";
import { updateUser } from "@/lib/features/auth/authSlice";
import {
  UserProfileResponse,
  UpdateProfilePayload,
  DeactivateAccountPayload,
  CustomerDashboardResponse,
  AssignedConsultant,
  PaginatedFavoritesResponse,
  CustomerKycStatusResponse,
  SubmitKycPayload,
  SavedSearchesListResponse,
  CreateSavedSearchPayload,
  SavedSearchItem,
  SavedSearchMatchesResponse,
  PaginatedInspectionsResponse,
  CustomerInspectionRecord,
  RescheduleInspectionPayload,
  InspectionFeedbackPayload,
  CreateCustomerInspectionPayload,
  PaginatedEnquiriesResponse,
  CustomerEnquiryRecord,
  CreateCustomerEnquiryPayload,
  EnquiryStatusType,
  ConversationItem,
  PaginatedMessagesResponse,
  CreateConversationPayload,
  SendMessagePayload,
  ChatMessageItem,
  PaginatedNotificationsResponse,
  BackendPropertyType,
  CustomerProjectsResponse,
  CustomerProjectDetailsResponse,
  PropertyPublicVerificationResponse,
  CustomerTransactionsResponse,
} from "@/types/customer";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ========================================================
    // 1. USER PROFILE & ACCOUNT SETTINGS (/users/profile)
    // ========================================================
    getUserProfile: builder.query<UserProfileResponse, void>({
      query: () => "/users/profile",
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.customerProfile?.profileImage) {
            dispatch(
              updateUser({
                avatarUrl: data.customerProfile.profileImage,
              })
            );
          }
        } catch {
          // Handled gracefully
        }
      },
      providesTags: ["UserProfile"],
    }),

    updateUserProfile: builder.mutation<UserProfileResponse, UpdateProfilePayload>({
      query: (body) => ({
        url: "/users/profile",
        method: "PATCH",
        body,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            updateUser({
              firstName: data.firstName,
              lastName: data.lastName,
              phone: data.phone,
              avatarUrl: data.customerProfile?.profileImage || undefined,
            })
          );
        } catch {
          // Handled gracefully
        }
      },
      invalidatesTags: ["UserProfile", "CustomerDashboard", "Auth"],
    }),

    deactivateAccount: builder.mutation<{ message: string }, DeactivateAccountPayload>({
      query: (body) => ({
        url: "/users/deactivate-account",
        method: "POST",
        body,
      }),
    }),

    // ========================================================
    // 2. CUSTOMER DASHBOARD & ASSIGNED CONSULTANTS
    // ========================================================
    getCustomerDashboard: builder.query<CustomerDashboardResponse, void>({
      query: () => "/users/dashboard",
      providesTags: ["CustomerDashboard"],
    }),

    getMyAssignedAgents: builder.query<{ count: number; data: AssignedConsultant[] }, void>({
      query: () => "/users/my-agent",
      providesTags: ["AssignedAgent"],
    }),

    // ========================================================
    // 3. SAVED PROPERTIES / FAVORITES (/users/favorites)
    // ========================================================
    getFavorites: builder.query<
      PaginatedFavoritesResponse,
      { page?: number; limit?: number } | void
    >({
      query: (params) => {
        const page = params && "page" in params && params.page ? params.page : 1;
        const limit = params && "limit" in params && params.limit ? params.limit : 12;
        return `/users/favorites?page=${page}&limit=${limit}`;
      },
      providesTags: ["Favorite"],
    }),

    checkIsFavorite: builder.query<{ propertyId: string; isFavorite: boolean }, string>({
      query: (propertyId) => `/users/favorites/check/${propertyId}`,
      providesTags: (_res, _err, id) => [{ type: "Favorite", id }],
    }),

    addToFavorites: builder.mutation<
      { message: string; isFavorite: boolean },
      string
    >({
      query: (propertyId) => ({
        url: `/users/favorites/${propertyId}`,
        method: "POST",
      }),
      invalidatesTags: (_res, _err, id) => [
        "Favorite",
        { type: "Favorite", id },
        "CustomerDashboard",
      ],
    }),

    removeFromFavorites: builder.mutation<
      { message: string; isFavorite: boolean },
      string
    >({
      query: (propertyId) => ({
        url: `/users/favorites/${propertyId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_res, _err, id) => [
        "Favorite",
        { type: "Favorite", id },
        "CustomerDashboard",
      ],
    }),

    // ========================================================
    // 4. CUSTOMER KYC & COMPLIANCE (/users/kyc)
    // ========================================================
    getKycStatus: builder.query<CustomerKycStatusResponse, void>({
      query: () => "/users/kyc",
      providesTags: ["Kyc"],
    }),

    submitKyc: builder.mutation<
      {
        message: string;
        kycStatus: string;
        idType: string;
        kycSubmittedAt: string;
      },
      SubmitKycPayload
    >({
      query: (body) => ({
        url: "/users/kyc",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Kyc", "UserProfile", "CustomerDashboard"],
    }),

    // ========================================================
    // 5. SAVED SEARCHES & MARKET ALERTS (/users/saved-searches)
    // ========================================================
    getSavedSearches: builder.query<SavedSearchesListResponse, void>({
      query: () => "/users/saved-searches",
      providesTags: ["SavedSearch"],
    }),

    createSavedSearch: builder.mutation<SavedSearchItem, CreateSavedSearchPayload>({
      query: (body) => ({
        url: "/users/saved-searches",
        method: "POST",
        body,
      }),
      invalidatesTags: ["SavedSearch"],
    }),

    getSavedSearchMatches: builder.query<
      SavedSearchMatchesResponse,
      { id: string; limit?: number }
    >({
      query: ({ id, limit = 12 }) =>
        `/users/saved-searches/${id}/matches?limit=${limit}`,
      providesTags: (_res, _err, { id }) => [{ type: "SavedSearch", id }],
    }),

    deleteSavedSearch: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/users/saved-searches/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["SavedSearch"],
    }),

    // ========================================================
    // 6. SITE INSPECTIONS (/inspections)
    // ========================================================
    getMyInspections: builder.query<
      PaginatedInspectionsResponse,
      { page?: number; limit?: number } | void
    >({
      query: (params) => {
        const page = params && "page" in params && params.page ? params.page : 1;
        const limit = params && "limit" in params && params.limit ? params.limit : 12;
        return `/inspections/my-inspections?page=${page}&limit=${limit}`;
      },
      providesTags: ["Inspection"],
    }),

    createCustomerInspection: builder.mutation<
      CustomerInspectionRecord,
      CreateCustomerInspectionPayload
    >({
      query: (body) => ({
        url: "/inspections",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Inspection", "CustomerDashboard", "AssignedAgent"],
    }),

    cancelCustomerInspection: builder.mutation<
      CustomerInspectionRecord,
      string
    >({
      query: (id) => ({
        url: `/inspections/${id}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: ["Inspection", "CustomerDashboard"],
    }),

    rescheduleCustomerInspection: builder.mutation<
      CustomerInspectionRecord,
      RescheduleInspectionPayload
    >({
      query: ({ id, ...body }) => ({
        url: `/inspections/${id}/reschedule`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Inspection", "CustomerDashboard"],
    }),

    submitInspectionFeedback: builder.mutation<
      CustomerInspectionRecord,
      InspectionFeedbackPayload
    >({
      query: ({ id, ...body }) => ({
        url: `/inspections/${id}/feedback`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Inspection", "CustomerDashboard"],
    }),

    // ========================================================
    // 7. PROPERTY ENQUIRIES (/enquiries)
    // ========================================================
    getMyEnquiries: builder.query<
      PaginatedEnquiriesResponse,
      { page?: number; limit?: number } | void
    >({
      query: (params) => {
        const page = params && "page" in params && params.page ? params.page : 1;
        const limit = params && "limit" in params && params.limit ? params.limit : 12;
        return `/enquiries/my-enquiries?page=${page}&limit=${limit}`;
      },
      providesTags: ["Enquiry"],
    }),

    getEnquiryById: builder.query<CustomerEnquiryRecord, string>({
      query: (id) => `/enquiries/${id}`,
      providesTags: (_res, _err, id) => [{ type: "Enquiry", id }],
    }),

    createCustomerEnquiry: builder.mutation<
      CustomerEnquiryRecord,
      CreateCustomerEnquiryPayload
    >({
      query: (body) => ({
        url: "/enquiries",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Enquiry", "CustomerDashboard", "AssignedAgent"],
    }),

    getAllEnquiries: builder.query<
      PaginatedEnquiriesResponse,
      {
        page?: number;
        limit?: number;
        status?: string;
        type?: string;
        propertyId?: string;
        agentId?: string;
        search?: string;
      } | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append("page", String(params.page));
        if (params?.limit) queryParams.append("limit", String(params.limit));
        if (params?.status) queryParams.append("status", params.status);
        if (params?.type) queryParams.append("type", params.type);
        if (params?.propertyId) queryParams.append("propertyId", params.propertyId);
        if (params?.agentId) queryParams.append("agentId", params.agentId);
        if (params?.search) queryParams.append("search", params.search);

        const qs = queryParams.toString();
        return `/enquiries${qs ? `?${qs}` : ""}`;
      },
      providesTags: ["Enquiry"],
    }),

    assignEnquiryAgent: builder.mutation<
      { message: string; enquiry: any },
      { id: string; agentId: string }
    >({
      query: ({ id, agentId }) => ({
        url: `/enquiries/${id}/assign`,
        method: "PATCH",
        body: { agentId },
      }),
      invalidatesTags: ["Enquiry"],
    }),

    updateEnquiryStatus: builder.mutation<
      { message: string; enquiry: any },
      { id: string; status: EnquiryStatusType }
    >({
      query: ({ id, status }) => ({
        url: `/enquiries/${id}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Enquiry"],
    }),

    // ========================================================
    // 8. CONVERSATIONS & CONSULTANT CHAT (/conversations)
    // ========================================================
    getUserConversations: builder.query<ConversationItem[], void>({
      query: () => "/conversations",
      providesTags: ["Conversation"],
    }),

    getOrCreateConversation: builder.mutation<
      ConversationItem,
      CreateConversationPayload
    >({
      query: (body) => ({
        url: "/conversations",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Conversation", "CustomerDashboard"],
    }),

    getConversationMessages: builder.query<
      PaginatedMessagesResponse,
      { conversationId: string; page?: number; limit?: number }
    >({
      query: ({ conversationId, page = 1, limit = 50 }) =>
        `/conversations/${conversationId}/messages?page=${page}&limit=${limit}`,
      providesTags: (_res, _err, { conversationId }) => [
        { type: "Message", id: conversationId },
      ],
    }),

    sendConversationMessage: builder.mutation<
      ChatMessageItem,
      SendMessagePayload
    >({
      query: ({ conversationId, ...body }) => ({
        url: `/conversations/${conversationId}/messages`,
        method: "POST",
        body,
      }),
      async onQueryStarted({ conversationId }, { dispatch, queryFulfilled }) {
        try {
          const { data: newMsg } = await queryFulfilled;
          dispatch(
            customerApi.util.updateQueryData(
              "getConversationMessages",
              { conversationId, page: 1, limit: 50 },
              (draft) => {
                const exists = draft.data.some((m) => m.id === newMsg.id);
                if (!exists) {
                  draft.data.push(newMsg);
                  draft.meta.total += 1;
                }
              }
            )
          );
          dispatch(
            customerApi.util.updateQueryData(
              "getUserConversations",
              undefined,
              (draft) => {
                const conv = draft.find((c) => c.id === conversationId);
                if (conv) {
                  conv.lastMessage = {
                    id: newMsg.id,
                    senderId: newMsg.senderId,
                    content: newMsg.content,
                    messageType: newMsg.messageType,
                    attachmentUrl: newMsg.attachmentUrl,
                    createdAt: newMsg.createdAt,
                    deletedAt: newMsg.deletedAt,
                  };
                  conv.updatedAt = newMsg.createdAt;
                }
              }
            )
          );
        } catch {
          // Handled by caller optimistic state
        }
      },
      invalidatesTags: (_res, _err, { conversationId }) => [
        { type: "Message", id: conversationId },
        "Conversation",
      ],
    }),

    deleteConversationMessage: builder.mutation<
      { message: string },
      { conversationId: string; messageId: string }
    >({
      query: ({ conversationId, messageId }) => ({
        url: `/conversations/${conversationId}/messages/${messageId}`,
        method: "DELETE",
      }),
      async onQueryStarted(
        { conversationId, messageId },
        { dispatch, queryFulfilled }
      ) {
        const deletedTimestamp = new Date().toISOString();
        const patchMessages = dispatch(
          customerApi.util.updateQueryData(
            "getConversationMessages",
            { conversationId, page: 1, limit: 50 },
            (draft) => {
              const target = draft.data.find((m) => m.id === messageId);
              if (target) {
                target.deletedAt = deletedTimestamp;
                target.content = "This message was deleted";
              }
            }
          )
        );
        const patchConversations = dispatch(
          customerApi.util.updateQueryData(
            "getUserConversations",
            undefined,
            (draft) => {
              const conv = draft.find((c) => c.id === conversationId);
              if (conv && conv.lastMessage?.id === messageId) {
                conv.lastMessage.deletedAt = deletedTimestamp;
                conv.lastMessage.content = "This message was deleted";
              }
            }
          )
        );
        try {
          await queryFulfilled;
        } catch {
          patchMessages.undo();
          patchConversations.undo();
        }
      },
      invalidatesTags: (_res, _err, { conversationId }) => [
        { type: "Message", id: conversationId },
        "Conversation",
      ],
    }),

    // ========================================================
    // 9. IN-APP NOTIFICATIONS (/notifications)
    // ========================================================
    getUserNotifications: builder.query<
      PaginatedNotificationsResponse,
      { page?: number; limit?: number; unreadOnly?: boolean; type?: string } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();
        if (params && "page" in params && params.page)
          searchParams.set("page", String(params.page));
        if (params && "limit" in params && params.limit)
          searchParams.set("limit", String(params.limit));
        if (params && "unreadOnly" in params && params.unreadOnly)
          searchParams.set("unreadOnly", "true");
        if (params && "type" in params && params.type)
          searchParams.set("type", params.type);
        const qs = searchParams.toString();
        return `/notifications${qs ? `?${qs}` : ""}`;
      },
      providesTags: ["Notification"],
    }),

    getUnreadNotificationCount: builder.query<{ unreadCount: number }, void>({
      query: () => "/notifications/unread-count",
      providesTags: ["Notification"],
    }),

    markNotificationAsRead: builder.mutation<any, string>({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification", "CustomerDashboard"],
    }),

    markAllNotificationsAsRead: builder.mutation<
      { message: string; count: number },
      void
    >({
      query: () => ({
        url: "/notifications/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notification", "CustomerDashboard"],
    }),

    deleteNotification: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/notifications/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Notification", "CustomerDashboard"],
    }),

    // ========================================================
    // 10. LIVE BACKEND PROPERTIES DIRECTORY (/property-search)
    // ========================================================
    getBackendProperties: builder.query<
      {
        data: {
          id: string;
          propertyCode: string;
          title: string;
          propertyType: BackendPropertyType;
          address: string;
          city: string;
          state: string;
        }[];
        meta: { total: number; page: number; limit: number; totalPages: number };
      },
      { limit?: number; q?: string } | void
    >({
      query: (params) => {
        const limit = params && "limit" in params && params.limit ? params.limit : 50;
        const q = params && "q" in params && params.q ? `&q=${encodeURIComponent(params.q)}` : "";
        return `/property-search?limit=${limit}${q}`;
      },
      providesTags: ["Property"],
    }),

    // ========================================================
    // 11. CONSTRUCTION & OFF-PLAN PROJECTS (/construction)
    // ========================================================
    getMyConstructionProjects: builder.query<CustomerProjectsResponse, void>({
      query: () => "/construction/my-projects",
      providesTags: ["ConstructionProject"],
    }),

    getMyConstructionProjectDetails: builder.query<
      CustomerProjectDetailsResponse,
      string
    >({
      query: (projectId) => `/construction/my-projects/${projectId}`,
      providesTags: (_res, _err, id) => [{ type: "ConstructionProject", id }],
    }),

    // ========================================================
    // 12. PROPERTY TITLE & CADASTRAL VERIFICATION
    // ========================================================
    getPropertyPublicVerification: builder.query<
      PropertyPublicVerificationResponse,
      string
    >({
      query: (propertyId) => `/property-verification/${propertyId}/public`,
      providesTags: (_res, _err, id) => [{ type: "PropertyVerification", id }],
    }),

    // ========================================================
    // 13. CUSTOMER TRANSACTIONS, DEPOSITS & PAYMENT RECEIPTS
    // ========================================================
    getMyTransactions: builder.query<
      CustomerTransactionsResponse,
      { page?: number; limit?: number; status?: string; type?: string } | void
    >({
      query: (params) => {
        const page = params && "page" in params && params.page ? params.page : 1;
        const limit = params && "limit" in params && params.limit ? params.limit : 20;
        const searchParams = new URLSearchParams({
          page: String(page),
          limit: String(limit),
        });
        if (params && params.status && params.status !== "ALL") {
          searchParams.append("status", params.status);
        }
        if (params && params.type && params.type !== "ALL") {
          searchParams.append("type", params.type);
        }
        return `/users/transactions?${searchParams.toString()}`;
      },
      providesTags: ["Transaction"],
    }),
  }),
});

export const {
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
  useDeactivateAccountMutation,
  useGetCustomerDashboardQuery,
  useGetMyAssignedAgentsQuery,
  useGetFavoritesQuery,
  useCheckIsFavoriteQuery,
  useAddToFavoritesMutation,
  useRemoveFromFavoritesMutation,
  useGetKycStatusQuery,
  useSubmitKycMutation,
  useGetSavedSearchesQuery,
  useCreateSavedSearchMutation,
  useGetSavedSearchMatchesQuery,
  useLazyGetSavedSearchMatchesQuery,
  useDeleteSavedSearchMutation,
  useGetMyInspectionsQuery,
  useCreateCustomerInspectionMutation,
  useCancelCustomerInspectionMutation,
  useRescheduleCustomerInspectionMutation,
  useSubmitInspectionFeedbackMutation,
  useGetMyEnquiriesQuery,
  useGetAllEnquiriesQuery,
  useGetEnquiryByIdQuery,
  useCreateCustomerEnquiryMutation,
  useAssignEnquiryAgentMutation,
  useUpdateEnquiryStatusMutation,
  useGetUserConversationsQuery,
  useGetOrCreateConversationMutation,
  useGetConversationMessagesQuery,
  useSendConversationMessageMutation,
  useDeleteConversationMessageMutation,
  useGetUserNotificationsQuery,
  useGetUnreadNotificationCountQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useDeleteNotificationMutation,
  useGetBackendPropertiesQuery,
  useGetMyConstructionProjectsQuery,
  useGetMyConstructionProjectDetailsQuery,
  useGetPropertyPublicVerificationQuery,
  useGetMyTransactionsQuery,
} = customerApi;

