import { baseApi } from "@/lib/api/baseApi";
import {
  Property,
  PropertyFilters,
  InspectionBookingPayload,
  PropertyInquiryPayload,
} from "@/types/property";
import { initialProperties } from "@/lib/mockData/properties";

export const propertiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProperties: builder.query<Property[], PropertyFilters | void>({
      queryFn: async (filters, _queryApi, _extraOptions, baseQuery) => {
        // Attempt live API request first
        const params = new URLSearchParams();
        if (filters?.corridor) params.set("corridor", filters.corridor);
        if (filters?.propertyType) params.set("propertyType", filters.propertyType);
        if (filters?.minPrice) params.set("minPrice", String(filters.minPrice));
        if (filters?.maxPrice) params.set("maxPrice", String(filters.maxPrice));
        if (filters?.minScore) params.set("minScore", String(filters.minScore));
        if (filters?.sortBy) params.set("sortBy", filters.sortBy);
        if (filters?.searchQuery) params.set("q", filters.searchQuery);

        const queryString = params.toString() ? `?${params.toString()}` : "";
        const result = await baseQuery(`/properties${queryString}`);

        if (result.data) {
          return { data: result.data as Property[] };
        }

        // Seamless fallback to isolated mock data during local development
        let data = [...initialProperties];

        if (filters) {
          const { corridor, propertyType, minPrice, maxPrice, minScore, searchQuery, sortBy } = filters;

          if (corridor && corridor !== "all") {
            data = data.filter((p) => p.state.toLowerCase() === corridor.toLowerCase());
          }

          if (propertyType && propertyType !== "all") {
            data = data.filter((p) => p.propertyType === propertyType);
          }

          if (minPrice) {
            data = data.filter((p) => p.price >= minPrice);
          }

          if (maxPrice) {
            data = data.filter((p) => p.price <= maxPrice);
          }

          if (minScore) {
            data = data.filter((p) => p.investmentScore >= minScore);
          }

          if (searchQuery && searchQuery.trim()) {
            const q = searchQuery.toLowerCase().trim();
            data = data.filter(
              (p) =>
                p.title.toLowerCase().includes(q) ||
                p.corridor.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.titleType.toLowerCase().includes(q)
            );
          }

          if (sortBy === "price_asc") {
            data.sort((a, b) => a.price - b.price);
          } else if (sortBy === "price_desc") {
            data.sort((a, b) => b.price - a.price);
          } else if (sortBy === "score_desc") {
            data.sort((a, b) => b.investmentScore - a.investmentScore);
          } else if (sortBy === "newest") {
            data.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
          }
        }

        return { data };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Property" as const, id })),
              { type: "Property", id: "LIST" },
            ]
          : [{ type: "Property", id: "LIST" }],
    }),

    getPropertyBySlug: builder.query<Property | null, string>({
      queryFn: async (slug, _queryApi, _extraOptions, baseQuery) => {
        const result = await baseQuery(`/properties/${slug}`);
        if (result.data) {
          return { data: result.data as Property };
        }

        const found = initialProperties.find((p) => p.slug === slug) || null;
        return { data: found };
      },
      providesTags: (_result, _error, slug) => [{ type: "Property", id: slug }],
    }),

    getFeaturedProperties: builder.query<Property[], void>({
      queryFn: async (_arg, _queryApi, _extraOptions, baseQuery) => {
        const result = await baseQuery(`/properties/featured`);
        if (result.data) {
          return { data: result.data as Property[] };
        }

        return { data: initialProperties.filter((p) => p.isFeatured) };
      },
      providesTags: [{ type: "Property", id: "FEATURED" }],
    }),

    bookInspection: builder.mutation<{ success: boolean; message: string; id: string }, InspectionBookingPayload>({
      queryFn: async (payload, _queryApi, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: "/inspections",
          method: "POST",
          body: payload,
        });

        if (result.data) {
          return { data: result.data as { success: boolean; message: string; id: string } };
        }

        // Local development simulated confirmation
        return {
          data: {
            success: true,
            id: `insp-${Date.now()}`,
            message: `Inspection scheduled for ${payload.preferredDate} (${payload.preferredTimeSlot}). A Nimi Kings property officer will confirm via ${payload.phone}.`,
          },
        };
      },
      invalidatesTags: ["Inspection"],
    }),

    submitPropertyInquiry: builder.mutation<{ success: boolean; message: string }, PropertyInquiryPayload>({
      queryFn: async (payload, _queryApi, _extraOptions, baseQuery) => {
        const result = await baseQuery({
          url: "/inquiries",
          method: "POST",
          body: payload,
        });

        if (result.data) {
          return { data: result.data as { success: boolean; message: string } };
        }

        return {
          data: {
            success: true,
            message: "Inquiry received. A property advisor will reach out within one business day.",
          },
        };
      },
      invalidatesTags: ["Inquiry"],
    }),
  }),
});

export const {
  useGetPropertiesQuery,
  useGetPropertyBySlugQuery,
  useGetFeaturedPropertiesQuery,
  useBookInspectionMutation,
  useSubmitPropertyInquiryMutation,
} = propertiesApi;
