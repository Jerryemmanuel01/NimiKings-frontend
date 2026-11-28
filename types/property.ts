export type PropertyType = "residential" | "commercial" | "agricultural" | "mixed-use";

export type PropertyStatus = "for_sale" | "under_offer" | "sold" | "activating";

export type TitleType =
  | "Certificate of Occupancy (C of O)"
  | "Governor's Consent"
  | "Government Gazette"
  | "Registered Survey Plan"
  | "Excision"
  | "Deed of Assignment";

export interface DocumentVerificationItem {
  name: string;
  status: "verified" | "clear" | "in_progress";
  notes?: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  corridor: string;
  state: "Nasarawa" | "Kogi" | "Abuja" | "Lagos" | "Other";
  price: number;
  formattedPrice: string;
  sizeSqm: number;
  formattedSize: string;
  propertyType: PropertyType;
  status: PropertyStatus;
  investmentScore: number;
  scoreLabel: string;
  projectedGrowth: string;
  riskRating: "Low" | "Medium" | "Guarded";
  titleType: TitleType;
  verifiedDocuments: DocumentVerificationItem[];
  keyFeatures: string[];
  infrastructureHighlights: string[];
  heroImage: string;
  gallery: string[];
  isFeatured?: boolean;
  publishedAt: string;
}

export interface PropertyFilters {
  corridor?: string;
  propertyType?: string;
  minPrice?: number;
  maxPrice?: number;
  minScore?: number;
  sortBy?: "score_desc" | "price_asc" | "price_desc" | "newest";
  searchQuery?: string;
}

export interface InspectionBookingPayload {
  propertyId: string;
  propertyTitle: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTimeSlot: string;
  notes?: string;
}

export interface PropertyInquiryPayload {
  propertyId: string;
  propertyTitle: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

// ==========================================
// PROPERTY AUTHORING & MANAGEMENT CONTRACTS
// ==========================================

import { BackendPropertyType } from "./customer";
export type { BackendPropertyType };

export type CommercialListingType = "SALE" | "RENT" | "LEASE" | "INVESTMENT";

export type CommercialListingStatus =
  | "DRAFT"
  | "PENDING_APPROVAL"
  | "PUBLISHED"
  | "SOLD"
  | "RENTED"
  | "SUSPENDED";

export type PropertyMediaType =
  | "IMAGE"
  | "VIDEO"
  | "FLOOR_PLAN"
  | "DOCUMENT"
  | "VIRTUAL_TOUR_360";

export interface CreatePropertyPayload {
  title: string;
  description?: string;
  propertyType: BackendPropertyType;
  landSize?: number;
  landSizeUnit?: string;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  address: string;
  city: string;
  state: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  featureNames?: string[];
}

export interface UpdatePropertyPayload {
  title?: string;
  description?: string;
  propertyType?: BackendPropertyType;
  landSize?: number;
  landSizeUnit?: string;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  featureNames?: string[];
}

export interface CreatePropertyListingPayload {
  listingType: CommercialListingType;
  price: number;
  currency?: string;
  paymentPlanAvailable?: boolean;
  status?: CommercialListingStatus;
}

export interface UpdatePropertyListingPayload {
  listingType?: CommercialListingType;
  price?: number;
  currency?: string;
  paymentPlanAvailable?: boolean;
  status?: CommercialListingStatus;
}

export interface AddPropertyMediaPayload {
  type: PropertyMediaType;
  url: string;
  storageKey: string;
  thumbnailUrl?: string;
  sortOrder?: number;
  isPrimary?: boolean;
}

export interface FeatureItem {
  id: string;
  name: string;
  category?: string | null;
  icon?: string | null;
}

