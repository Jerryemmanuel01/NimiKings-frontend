import { baseApi } from "@/lib/api/baseApi";
import {
  AdvancedSearchParams,
  NearbySearchParams,
  MapBoundsParams,
  NearbyPropertyResult,
  MapBoundsSearchResult,
  LocationAggregationsResult,
} from "@/types/property-search";

export const propertySearchApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    advancedPropertySearch: builder.query<
      { data: any[]; meta: any },
      AdvancedSearchParams | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.q) queryParams.append("q", params.q);
        if (params?.propertyType) queryParams.append("propertyType", params.propertyType);
        if (params?.listingType) queryParams.append("listingType", params.listingType);
        if (params?.state) queryParams.append("state", params.state);
        if (params?.city) queryParams.append("city", params.city);
        if (params?.minPrice !== undefined) queryParams.append("minPrice", String(params.minPrice));
        if (params?.maxPrice !== undefined) queryParams.append("maxPrice", String(params.maxPrice));
        if (params?.minBedrooms !== undefined) queryParams.append("minBedrooms", String(params.minBedrooms));
        if (params?.minBathrooms !== undefined) queryParams.append("minBathrooms", String(params.minBathrooms));
        if (params?.minLandSize !== undefined) queryParams.append("minLandSize", String(params.minLandSize));
        if (params?.maxLandSize !== undefined) queryParams.append("maxLandSize", String(params.maxLandSize));
        if (params?.paymentPlanAvailable !== undefined)
          queryParams.append("paymentPlanAvailable", String(params.paymentPlanAvailable));
        if (params?.verifiedOnly !== undefined) queryParams.append("verifiedOnly", String(params.verifiedOnly));
        if (params?.features) queryParams.append("features", params.features);
        if (params?.sortBy) queryParams.append("sortBy", params.sortBy);
        if (params?.page) queryParams.append("page", String(params.page));
        if (params?.limit) queryParams.append("limit", String(params.limit));

        const qs = queryParams.toString();
        return `/property-search${qs ? `?${qs}` : ""}`;
      },
      providesTags: [{ type: "Property", id: "SEARCH_LIST" }],
    }),

    searchNearbyProperties: builder.query<
      { data: NearbyPropertyResult[]; count: number },
      NearbySearchParams
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append("latitude", String(params.latitude));
        queryParams.append("longitude", String(params.longitude));
        if (params.radiusKm) queryParams.append("radiusKm", String(params.radiusKm));
        if (params.propertyType) queryParams.append("propertyType", params.propertyType);
        if (params.listingType) queryParams.append("listingType", params.listingType);
        if (params.verifiedOnly !== undefined) queryParams.append("verifiedOnly", String(params.verifiedOnly));
        if (params.limit) queryParams.append("limit", String(params.limit));

        return `/property-search/nearby?${queryParams.toString()}`;
      },
    }),

    searchPropertiesByMapBounds: builder.query<
      MapBoundsSearchResult,
      MapBoundsParams
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append("northEastLat", String(params.northEastLat));
        queryParams.append("northEastLng", String(params.northEastLng));
        queryParams.append("southWestLat", String(params.southWestLat));
        queryParams.append("southWestLng", String(params.southWestLng));
        if (params.propertyType) queryParams.append("propertyType", params.propertyType);
        if (params.listingType) queryParams.append("listingType", params.listingType);
        if (params.verifiedOnly !== undefined) queryParams.append("verifiedOnly", String(params.verifiedOnly));

        return `/property-search/map-bounds?${queryParams.toString()}`;
      },
    }),

    getLocationAggregations: builder.query<LocationAggregationsResult, void>({
      query: () => "/property-search/locations",
    }),
  }),
});

export const {
  useAdvancedPropertySearchQuery,
  useLazyAdvancedPropertySearchQuery,
  useSearchNearbyPropertiesQuery,
  useLazySearchNearbyPropertiesQuery,
  useSearchPropertiesByMapBoundsQuery,
  useLazySearchPropertiesByMapBoundsQuery,
  useGetLocationAggregationsQuery,
} = propertySearchApi;

