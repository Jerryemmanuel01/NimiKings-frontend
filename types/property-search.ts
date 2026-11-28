import { BackendPropertyType, CommercialListingType } from "./property";

export interface AdvancedSearchParams {
  q?: string;
  propertyType?: BackendPropertyType;
  listingType?: CommercialListingType;
  state?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minBathrooms?: number;
  minLandSize?: number;
  maxLandSize?: number;
  paymentPlanAvailable?: boolean;
  verifiedOnly?: boolean;
  features?: string;
  sortBy?: "newest" | "price_asc" | "price_desc" | "land_size_desc";
  page?: number;
  limit?: number;
}

export interface NearbySearchParams {
  latitude: number;
  longitude: number;
  radiusKm?: number;
  propertyType?: BackendPropertyType;
  listingType?: CommercialListingType;
  verifiedOnly?: boolean;
  limit?: number;
}

export interface MapBoundsParams {
  northEastLat: number;
  northEastLng: number;
  southWestLat: number;
  southWestLng: number;
  propertyType?: BackendPropertyType;
  listingType?: CommercialListingType;
  verifiedOnly?: boolean;
}

export interface NearbyPropertyResult {
  id: string;
  propertyCode: string;
  title: string;
  propertyType: string;
  address: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  listings?: {
    id: string;
    listingType: string;
    price: number;
    currency: string;
  }[];
  media?: {
    url: string;
    isPrimary: boolean;
  }[];
  verification?: {
    verificationCode: string;
    status: string;
    riskLevel: string;
  } | null;
}

export interface MapBoundsSearchResult {
  bounds: {
    northEast: { lat: number; lng: number };
    southWest: { lat: number; lng: number };
  };
  count: number;
  data: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    address: string;
    city: string;
    state: string;
    latitude: number;
    longitude: number;
    landSize: number;
    landSizeUnit: string;
    bedrooms?: number;
    bathrooms?: number;
    listings: {
      id: string;
      listingType: string;
      price: number;
      currency: string;
      status: string;
    }[];
    media: {
      url: string;
      thumbnailUrl?: string;
    }[];
    verification?: {
      status: string;
      riskLevel: string;
    } | null;
  }[];
}

export interface LocationAggregationsResult {
  states: { state: string; count: number }[];
  cities: { city: string; state: string; count: number }[];
  propertyTypes: { propertyType: string; count: number }[];
  verifiedPropertiesCount: number;
}

