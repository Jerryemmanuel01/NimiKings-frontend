// ==========================================================
// NIMI KINGS — Institutional Customer Portal Domain Types
// Matches Backend Prisma & NestJS API DTOs / Responses 1:1
// ==========================================================

export type KycStatusType = "NOT_SUBMITTED" | "PENDING" | "VERIFIED" | "REJECTED";
export type IdDocumentType =
  | "NIN"
  | "INTERNATIONAL_PASSPORT"
  | "DRIVERS_LICENSE"
  | "VOTERS_CARD";

export type BackendPropertyType =
  | "LAND"
  | "HOUSE"
  | "APARTMENT"
  | "OFFICE"
  | "WAREHOUSE"
  | "SHOP"
  | "ESTATE"
  | "FARM"
  | "COMMERCIAL"
  | "INDUSTRIAL"
  | "MIXED_USE";

export type BackendListingType = "SALE" | "RENT" | "LEASE";

import { InspectionStatusType } from "./dashboard";
export type { InspectionStatusType };

export type EnquiryStatusType =
  | "NEW"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "RESOLVED"
  | "CLOSED";

export type EnquiryType =
  | "GENERAL_ENQUIRY"
  | "INSPECTION_REQUEST"
  | "PURCHASE_REQUEST"
  | "RENTAL_REQUEST"
  | "VERIFICATION_REQUEST";

export type NotificationType =
  | "GENERAL"
  | "NEW_MESSAGE"
  | "ENQUIRY_UPDATE"
  | "INSPECTION_UPDATE"
  | "DOCUMENT_VERIFIED"
  | "PROPERTY_ALERT";

// ----------------------------------------------------------
// 1. User Profile & Extended Customer Profile
// ----------------------------------------------------------
export interface CustomerExtendedProfile {
  id: string;
  userId: string;
  dateOfBirth: string | null;
  occupation: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  profileImage: string | null;
  idType: IdDocumentType | null;
  idNumber: string | null;
  idDocumentUrl: string | null;
  proofOfAddressUrl: string | null;
  kycStatus: KycStatusType;
  kycSubmittedAt: string | null;
  kycReviewedAt: string | null;
  kycRejectionReason: string | null;
}

export interface UserProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  status: string;
  emailVerifiedAt: string | null;
  phoneVerifiedAt: string | null;
  lastLoginAt: string | null;
  createdAt: string;
  roles: string[];
  customerProfile: CustomerExtendedProfile | null;
  agentProfile: {
    id: string;
    agentCode: string;
    licenseNumber: string | null;
    agencyName: string | null;
    bio: string | null;
    profileImage: string | null;
  } | null;
}

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: string;
  occupation?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  profileImage?: string;
  bio?: string;
}

export interface DeactivateAccountPayload {
  password: string;
  reason?: string;
}

// ----------------------------------------------------------
// 2. Customer Dashboard Overview (GET /users/dashboard)
// ----------------------------------------------------------
export interface AssignedConsultant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  agentProfile?: {
    agentCode: string;
    licenseNumber?: string | null;
    bio?: string | null;
    profileImage?: string | null;
  } | null;
}

export interface CustomerDashboardResponse {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    roles: string[];
    profileImage: string | null;
    kycStatus: KycStatusType;
    profileCompletionPercentage: number;
  };
  stats: {
    enquiries: {
      total: number;
      active: number;
      resolved: number;
    };
    inspections: {
      total: number;
      upcoming: number;
      completed: number;
    };
    savedPropertiesCount: number;
    unreadNotificationsCount: number;
    activeConversationsCount: number;
  };
  upcomingSiteVisits: CustomerInspectionRecord[];
  recentEnquiries: CustomerEnquiryRecord[];
  savedPropertiesPreview: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: BackendPropertyType;
    city: string;
    state: string;
    primaryMedia: { url: string; thumbnailUrl: string | null } | null;
    listing: {
      price: number | string;
      currency: string;
      listingType: BackendListingType;
    } | null;
    savedAt: string;
  }[];
  assignedConsultants: AssignedConsultant[];
  recentNotifications: CustomerNotificationItem[];
}

// ----------------------------------------------------------
// 3. Site Inspections (GET /inspections/my-inspections)
// ----------------------------------------------------------
export interface CustomerInspectionRecord {
  id: string;
  propertyId: string;
  customerId: string;
  agentId: string | null;
  scheduledAt: string;
  rescheduledAt?: string | null;
  completedAt?: string | null;
  status: InspectionStatusType;
  location: string | null;
  notes: string | null;
  agentReport?: string | null;
  outcome?: string | null;
  customerRating?: number | null;
  customerFeedback?: string | null;
  feedbackSubmittedAt?: string | null;
  createdAt?: string;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: BackendPropertyType;
    address: string;
    city: string;
    state: string;
    media?: { url: string; thumbnailUrl: string | null }[];
  };
  agent?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    agentProfile?: {
      agentCode: string;
      profileImage: string | null;
    } | null;
  } | null;
}

export interface PaginatedInspectionsResponse {
  data: CustomerInspectionRecord[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface RescheduleInspectionPayload {
  id: string;
  scheduledAt: string;
  reason?: string;
}

export interface InspectionFeedbackPayload {
  id: string;
  rating: number;
  feedback: string;
}

export interface CreateCustomerInspectionPayload {
  propertyId: string;
  scheduledAt: string;
  location?: string;
  notes?: string;
}

// ----------------------------------------------------------
// 4. Property Enquiries (GET /enquiries/my-enquiries)
// ----------------------------------------------------------
export interface CustomerEnquiryRecord {
  id: string;
  propertyId: string;
  customerId: string;
  agentId: string | null;
  type: EnquiryType | string;
  message: string;
  status: EnquiryStatusType;
  agentNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: BackendPropertyType;
    address?: string;
    city: string;
    state: string;
    media?: { url: string; thumbnailUrl: string | null }[];
  };
  agent?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
  } | null;
}

export interface PaginatedEnquiriesResponse {
  data: CustomerEnquiryRecord[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateCustomerEnquiryPayload {
  propertyId: string;
  type?: EnquiryType;
  message: string;
}

// ----------------------------------------------------------
// 5. Saved Properties / Favorites (GET /users/favorites)
// ----------------------------------------------------------
export interface SavedFavoriteItem {
  savedAt: string;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    description: string | null;
    propertyType: BackendPropertyType;
    address: string;
    city: string;
    state: string;
    country: string;
    bedrooms: number | null;
    bathrooms: number | null;
    parkingSpaces: number | null;
    landSize: number | string | null;
    landSizeUnit: string | null;
    primaryMedia: { url: string; thumbnailUrl: string | null } | null;
    activeListing: {
      id: string;
      price: number | string;
      currency: string;
      listingType: BackendListingType;
      status: string;
    } | null;
    verification: {
      status: string;
      riskLevel: string;
      completedAt: string | null;
    } | null;
  };
}

export interface PaginatedFavoritesResponse {
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  data: SavedFavoriteItem[];
}

// ----------------------------------------------------------
// 6. Customer KYC & Compliance (GET / POST /users/kyc)
// ----------------------------------------------------------
export interface CustomerKycStatusResponse {
  kycStatus: KycStatusType;
  idType: IdDocumentType | null;
  idNumber: string | null;
  idNumberFull?: string | null;
  idDocumentUrl: string | null;
  proofOfAddressUrl: string | null;
  kycSubmittedAt: string | null;
  kycReviewedAt: string | null;
  kycRejectionReason: string | null;
}

export interface SubmitKycPayload {
  idType: IdDocumentType;
  idNumber: string;
  idDocumentUrl: string;
  proofOfAddressUrl?: string;
}

// ----------------------------------------------------------
// 7. Saved Searches & Market Alerts (GET / POST /users/saved-searches)
// ----------------------------------------------------------
export interface SavedSearchItem {
  id: string;
  userId: string;
  title: string;
  propertyType: BackendPropertyType | null;
  listingType: BackendListingType | null;
  city: string | null;
  state: string | null;
  minPrice: number | string | null;
  maxPrice: number | string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  notifyEmail: boolean;
  notifyPush: boolean;
  createdAt: string;
}

export interface SavedSearchesListResponse {
  count: number;
  data: SavedSearchItem[];
}

export interface CreateSavedSearchPayload {
  title: string;
  propertyType?: BackendPropertyType;
  listingType?: BackendListingType;
  city?: string;
  state?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  notifyEmail?: boolean;
  notifyPush?: boolean;
}

export interface SavedSearchMatchesResponse {
  savedSearch: {
    id: string;
    title: string;
    criteria: {
      propertyType: BackendPropertyType | null;
      listingType: BackendListingType | null;
      city: string | null;
      state: string | null;
      minPrice: number | string | null;
      maxPrice: number | string | null;
      bedrooms: number | null;
      bathrooms: number | null;
    };
  };
  totalMatches: number;
  data: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: BackendPropertyType;
    address: string;
    city: string;
    state: string;
    bedrooms: number | null;
    bathrooms: number | null;
    primaryMedia: { url: string; thumbnailUrl: string | null } | null;
    activeListing: {
      id: string;
      price: number | string;
      currency: string;
      listingType: BackendListingType;
      status: string;
    } | null;
    verification: {
      status: string;
      riskLevel: string;
      completedAt: string | null;
    } | null;
  }[];
}

// ----------------------------------------------------------
// 8. Conversations & Consultant Messaging (/conversations)
// ----------------------------------------------------------
export interface ConversationParticipantUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  customerProfile?: { profileImage: string | null } | null;
  agentProfile?: { agentCode: string } | null;
}

export interface ConversationItem {
  id: string;
  type: "DIRECT" | "PROPERTY_THREAD" | string;
  createdAt: string;
  updatedAt: string;
  unreadCount: number;
  lastMessage: {
    id: string;
    senderId: string;
    content: string;
    messageType: string;
    attachmentUrl: string | null;
    createdAt: string;
    deletedAt: string | null;
  } | null;
  participants: {
    id: string;
    joinedAt: string;
    lastReadAt: string | null;
    user: ConversationParticipantUser;
  }[];
}

export interface ChatMessageItem {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  messageType: "TEXT" | "IMAGE" | "DOCUMENT" | string;
  attachmentUrl: string | null;
  createdAt: string;
  deletedAt: string | null;
  sender: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    customerProfile?: { profileImage: string | null } | null;
  };
}

export interface PaginatedMessagesResponse {
  data: ChatMessageItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateConversationPayload {
  recipientId: string;
  type?: "DIRECT" | "PROPERTY_THREAD";
  initialMessage?: string;
}

export interface SendMessagePayload {
  conversationId: string;
  content: string;
  messageType?: "TEXT" | "IMAGE" | "DOCUMENT";
  attachmentUrl?: string;
}

// ----------------------------------------------------------
// 9. In-App Notifications (/notifications)
// ----------------------------------------------------------
export interface CustomerNotificationItem {
  id: string;
  userId: string;
  type: NotificationType | string;
  title: string;
  message: string;
  data: Record<string, any> | null;
  readAt: string | null;
  createdAt: string;
}

export interface PaginatedNotificationsResponse {
  data: CustomerNotificationItem[];
  unreadCount: number;
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ----------------------------------------------------------
// 10. Construction & Off-Plan Tracking (/construction)
// ----------------------------------------------------------
export type ProjectStatusType =
  | "PLANNED"
  | "IN_PROGRESS"
  | "PAUSED"
  | "COMPLETED";

export interface CustomerConstructionMilestone {
  id?: string;
  name: string;
  description?: string | null;
  sequence: number;
  percentage: number;
  status: ProjectStatusType;
  completedAt?: string | null;
}

export interface CustomerProjectFieldUpdateMedia {
  id: string;
  type: "IMAGE" | "VIDEO" | string;
  url: string;
}

export interface CustomerProjectFieldUpdate {
  id?: string;
  title: string;
  description: string;
  progressPercentage: number;
  createdAt: string;
  mediaCount?: number;
  photos?: string[];
  media?: CustomerProjectFieldUpdateMedia[];
}

export interface CustomerConstructionProjectItem {
  id: string;
  projectCode: string;
  name: string;
  status: ProjectStatusType;
  startDate: string | null;
  expectedEndDate: string | null;
  progress: {
    overallPercentage: number;
    completedMilestones: number;
    totalMilestones: number;
  };
  property: {
    id: string;
    propertyCode: string;
    title: string;
    location: string;
    image: string | null;
  } | null;
  projectManager: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  milestonesProgress: CustomerConstructionMilestone[];
  latestUpdate: CustomerProjectFieldUpdate | null;
}

export interface CustomerProjectsResponse {
  count: number;
  averageProgress: number;
  data: CustomerConstructionProjectItem[];
}

export interface CustomerProjectDetailsResponse {
  project: {
    id: string;
    projectCode: string;
    name: string;
    description: string | null;
    status: ProjectStatusType;
    startDate: string | null;
    expectedEndDate: string | null;
    progress: {
      overallPercentage: number;
      completedMilestones: number;
      totalMilestones: number;
    };
  };
  projectManager: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    address: string;
    city: string;
    state: string;
    media: {
      id: string;
      url: string;
      type: string;
      isPrimary: boolean;
    }[];
  } | null;
  milestones: CustomerConstructionMilestone[];
  fieldUpdates: CustomerProjectFieldUpdate[];
}

// ----------------------------------------------------------
// 11. Property Cadastral Title & Public Verification
// ----------------------------------------------------------
export interface VerifiedDocumentItem {
  type: string;
  verifiedAt: string | null;
}

export interface PropertyPublicVerificationResponse {
  propertyCode: string;
  verificationStatus: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | string;
  verifiedAt: string | null;
  remarks: string;
  verifiedDocuments: VerifiedDocumentItem[];
}

// ----------------------------------------------------------
// 12. Customer Transactions, Deposits & Payment Receipts
// ----------------------------------------------------------
export type TransactionStatusType =
  | "PENDING"
  | "PROCESSING"
  | "SUCCESSFUL"
  | "FAILED"
  | "CANCELLED";

export type CustomerTransactionType =
  | "PROPERTY_PURCHASE"
  | "PROPERTY_RENTAL"
  | "PROPERTY_BOOKING"
  | "SERVICE_PAYMENT"
  | "OTHER";

export type PaymentStatusType =
  | "PENDING"
  | "PROCESSING"
  | "SUCCESSFUL"
  | "FAILED"
  | "REFUNDED";

export interface CustomerPaymentRecord {
  id: string;
  provider: string;
  providerReference: string;
  amount: number;
  currency: string;
  status: PaymentStatusType;
  paymentMethod: string | null;
  paidAt: string | null;
  createdAt: string;
}

export interface CustomerTransactionRecord {
  id: string;
  transactionReference: string;
  type: CustomerTransactionType;
  status: TransactionStatusType;
  amount: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: BackendPropertyType;
    city: string;
    state: string;
    address?: string | null;
    primaryMedia?: { url: string; thumbnailUrl: string | null } | null;
  } | null;
  agent: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    agentCode?: string | null;
  } | null;
  payments: CustomerPaymentRecord[];
}

export interface CustomerTransactionsResponse {
  summary: {
    totalSuccessfulVolume: number;
    successfulCount: number;
    pendingCount: number;
    failedCount: number;
    currency: string;
  };
  count: number;
  page: number;
  limit: number;
  totalPages: number;
  data: CustomerTransactionRecord[];
}



