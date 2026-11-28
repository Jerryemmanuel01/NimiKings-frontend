export type AgentPropertyType =
  | "LAND"
  | "RESIDENTIAL"
  | "COMMERCIAL"
  | "INDUSTRIAL"
  | "AGRICULTURAL"
  | "MIXED_USE";

export type AgentListingStatus = "DRAFT" | "PUBLISHED" | "SOLD" | "RENTED" | "ARCHIVED";

export type AgentListingType = "SALE" | "RENT" | "LEASE" | "JOINT_VENTURE";

export type AgentEnquiryStatus = "NEW" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export type AgentEnquiryType =
  | "GENERAL_ENQUIRY"
  | "INSPECTION_REQUEST"
  | "PURCHASE_OFFER"
  | "FINANCING_QUESTION"
  | "DOCUMENTATION_INQUIRY";

export type InspectionStatus =
  | "REQUESTED"
  | "SCHEDULED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED";

export type InspectionOutcome =
  | "INTERESTED"
  | "OFFER_MADE"
  | "FOLLOW_UP_REQUIRED"
  | "NOT_INTERESTED"
  | "CLIENT_NO_SHOW";

export interface AgentProfileSummary {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  roles: string[];
  agentCode: string;
  licenseNumber?: string | null;
  agencyName?: string | null;
  specialties?: string[] | string | null;
  yearsOfExperience?: number | null;
  officeAddress?: string | null;
  bio?: string | null;
  profileImage?: string | null;
  joinedAt?: string;
}

export interface AgentDashboardStats {
  properties: {
    total: number;
    active: number;
  };
  leads: {
    total: number;
    new: number;
    inProgress: number;
    resolved: number;
  };
  inspections: {
    total: number;
    today: number;
    upcoming: number;
    completed: number;
    rescheduled: number;
  };
  clients: {
    totalAssigned: number;
  };
  performance: {
    averageRating: number;
    totalReviews: number;
    closedDealsCount: number;
    totalClosedVolume: number;
    currency: string;
  };
  unreadNotificationsCount: number;
  activeConversationsCount: number;
}

export interface AgentTodayVisit {
  id: string;
  scheduledAt: string;
  status: InspectionStatus;
  location?: string | null;
  notes?: string | null;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    address: string;
    city: string;
    state: string;
    primaryMedia?: { url: string; thumbnailUrl?: string | null } | null;
  };
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    profileImage?: string | null;
  };
}

export interface AgentUrgentLead {
  id: string;
  type: string;
  message: string;
  status: AgentEnquiryStatus;
  createdAt: string;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    city: string;
    state: string;
    primaryMedia?: { url: string; thumbnailUrl?: string | null } | null;
  };
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    profileImage?: string | null;
  };
}

export interface AgentPropertyPreview {
  id: string;
  propertyCode: string;
  title: string;
  propertyType: string;
  status: string;
  city: string;
  state: string;
  primaryMedia?: { url: string; thumbnailUrl?: string | null } | null;
  listing?: {
    price: number | string;
    currency: string;
    listingType: string;
    status: string;
  } | null;
  verification?: {
    status: string;
    riskLevel: string;
    completedAt?: string | null;
  } | null;
}

export interface AgentClientFeedback {
  id: string;
  rating: number;
  feedback?: string | null;
  submittedAt?: string | null;
  customerName: string;
  customerImage?: string | null;
  propertyTitle: string;
  propertyCode: string;
}

export interface AgentDashboardResponse {
  agent: AgentProfileSummary;
  stats: AgentDashboardStats;
  todayVisits: AgentTodayVisit[];
  upcomingVisits: AgentTodayVisit[];
  urgentLeads: AgentUrgentLead[];
  myPropertiesPreview: AgentPropertyPreview[];
  recentClientFeedback: AgentClientFeedback[];
}

export interface AgentPropertyItem {
  id: string;
  propertyCode: string;
  title: string;
  description?: string | null;
  propertyType: string;
  address: string;
  city: string;
  state: string;
  country: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  parkingSpaces?: number | null;
  landSize?: number | null;
  landSizeUnit?: string | null;
  assignmentType: "CREATOR" | "ASSIGNED_AGENT" | "CREATOR_AND_ASSIGNED";
  primaryMedia?: { url: string; thumbnailUrl?: string | null } | null;
  mediaCount: number;
  primaryListing?: {
    id: string;
    price: number | string;
    currency: string;
    listingType: string;
    status: AgentListingStatus;
  } | null;
  allListings: Array<{
    id: string;
    price: number | string;
    currency: string;
    listingType: string;
    status: AgentListingStatus;
  }>;
  verification: {
    status: string;
    riskLevel: string;
    completedAt?: string | null;
    verificationCode?: string | null;
  };
  metrics: {
    totalEnquiries: number;
    activeEnquiries: number;
    totalInspections: number;
    completedInspections: number;
    wishlistSaves: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AgentPropertiesResponse {
  data: AgentPropertyItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface AgentPropertyQuery {
  page?: number;
  limit?: number;
  search?: string;
  propertyType?: string;
  listingType?: string;
  status?: string;
  state?: string;
  city?: string;
}

export interface AgentPropertyDetailsResponse {
  property: {
    id: string;
    propertyCode: string;
    title: string;
    description?: string | null;
    propertyType: string;
    address: string;
    city: string;
    state: string;
    country: string;
    bedrooms?: number | null;
    bathrooms?: number | null;
    parkingSpaces?: number | null;
    landSize?: number | null;
    landSizeUnit?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    media: Array<{
      id: string;
      url: string;
      thumbnailUrl?: string | null;
      isPrimary: boolean;
      caption?: string | null;
    }>;
    listings: Array<{
      id: string;
      price: number | string;
      currency: string;
      listingType: string;
      status: string;
    }>;
    features: Array<{
      id: string;
      name: string;
      category?: string | null;
    }>;
    verification?: {
      status: string;
      riskLevel: string;
      completedAt?: string | null;
      verificationCode?: string | null;
    } | null;
    createdAt: string;
    updatedAt: string;
  };
  metrics: {
    totalEnquiries: number;
    totalInspections: number;
    wishlistSaves: number;
    averageCustomerRating: number | null;
    totalReviewsCount: number;
  };
  leads: Array<{
    id: string;
    type: string;
    message: string;
    agentNotes?: string | null;
    status: AgentEnquiryStatus;
    createdAt: string;
    customer: {
      id: string;
      name: string;
      email: string;
      phone?: string | null;
      profileImage?: string | null;
    };
  }>;
  upcomingVisits: Array<{
    id: string;
    scheduledAt: string;
    status: InspectionStatus;
    location?: string | null;
    notes?: string | null;
    customer: {
      id: string;
      name: string;
      email: string;
      phone?: string | null;
      profileImage?: string | null;
    };
  }>;
  pastVisits: Array<{
    id: string;
    scheduledAt: string;
    status: InspectionStatus;
    completedAt?: string | null;
    agentReport?: string | null;
    outcome?: string | null;
    customer: {
      id: string;
      name: string;
      email: string;
      phone?: string | null;
      profileImage?: string | null;
    };
  }>;
  reviews: Array<{
    id: string;
    rating: number;
    feedback?: string | null;
    submittedAt?: string | null;
    customerName: string;
    customerImage?: string | null;
  }>;
}

export interface AgentLeadItem {
  id: string;
  type: string;
  message: string;
  agentNotes?: string | null;
  status: AgentEnquiryStatus;
  createdAt: string;
  updatedAt: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    profileImage?: string | null;
    city?: string | null;
    state?: string | null;
    kycStatus: string;
  };
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    city: string;
    state: string;
    primaryMedia?: { url: string; thumbnailUrl?: string | null } | null;
    listing?: {
      price: number | string;
      currency: string;
      listingType: string;
    } | null;
  };
}

export interface AgentLeadsResponse {
  summary: {
    total: number;
    new: number;
    inProgress: number;
    resolved: number;
    closed: number;
  };
  data: AgentLeadItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface AgentLeadQuery {
  page?: number;
  limit?: number;
  status?: string;
  type?: string;
  propertyId?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface AgentLeadDetailResponse {
  lead: {
    id: string;
    type: string;
    message: string;
    agentNotes?: string | null;
    status: AgentEnquiryStatus;
    createdAt: string;
    updatedAt: string;
  };
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    memberSince: string;
    profile?: {
      city?: string | null;
      state?: string | null;
      occupation?: string | null;
      kycStatus?: string | null;
      profileImage?: string | null;
    } | null;
  };
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    address: string;
    city: string;
    state: string;
    primaryMedia?: { url: string; thumbnailUrl?: string | null } | null;
    listing?: {
      price: number | string;
      currency: string;
      listingType: string;
    } | null;
  };
  customerHistory: {
    otherEnquiries: Array<{
      id: string;
      type: string;
      message: string;
      status: string;
      createdAt: string;
      property: { id: string; title: string; propertyCode: string };
    }>;
    inspections: Array<{
      id: string;
      scheduledAt: string;
      status: string;
      location?: string | null;
      notes?: string | null;
      property: { id: string; title: string; propertyCode: string };
    }>;
  };
}

export interface UpdateAgentLeadPayload {
  status?: AgentEnquiryStatus;
  agentNotes?: string;
}

export interface AgentClientItem {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  joinedAt: string;
  profile?: {
    profileImage?: string | null;
    city?: string | null;
    state?: string | null;
    occupation?: string | null;
    kycStatus?: string | null;
  } | null;
  metrics: {
    totalEnquiries: number;
    totalInspections: number;
    wishlistSaves: number;
  };
  latestInteraction?: {
    type: string;
    status: string;
    createdAt: string;
    property: {
      id: string;
      title: string;
      propertyCode: string;
    };
  } | null;
}

export interface AgentClientsResponse {
  data: AgentClientItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface AgentProfileResponse {
  agent: {
    id?: string;
    agentCode: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    agencyName?: string | null;
    licenseNumber?: string | null;
    specialties: string[];
    yearsOfExperience?: number | null;
    officeAddress?: string | null;
    bio?: string | null;
    profileImage?: string | null;
    joinedAt?: string;
  };
  metrics: {
    totalAssignedProperties: number;
    activeListingsCount: number;
    totalInspectionsConducted: number;
    totalEnquiriesManaged: number;
    totalVerifiedReviews: number;
    averageRating: number | null;
  };
  verification: {
    isIdentityVerified: boolean;
    agentStatus: "VERIFIED" | "PENDING" | "REJECTED";
  };
}

export interface UpdateAgentProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  agencyName?: string;
  licenseNumber?: string;
  specialties?: string[];
  yearsOfExperience?: number;
  officeAddress?: string;
  bio?: string;
  profileImage?: string;
}

export interface InspectionItem {
  id: string;
  propertyId: string;
  customerId: string;
  agentId?: string | null;
  scheduledAt: string;
  status: InspectionStatus;
  notes?: string | null;
  location?: string | null;
  agentReport?: string | null;
  outcome?: string | null;
  completedAt?: string | null;
  customerRating?: number | null;
  customerFeedback?: string | null;
  createdAt: string;
  updatedAt: string;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    address: string;
    city: string;
    state: string;
    media?: Array<{
      url: string;
      thumbnailUrl?: string | null;
      isPrimary?: boolean;
    }>;
  };
  customer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    customerProfile?: {
      profileImage?: string | null;
    } | null;
  };
}

export interface InspectionsResponse {
  data: InspectionItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface ConfirmInspectionPayload {
  location?: string;
  notes?: string;
}

export interface AgentInspectionReportPayload {
  outcome: string;
  agentReport: string;
  markAsCompleted?: boolean;
}

