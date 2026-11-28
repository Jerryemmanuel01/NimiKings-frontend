// ==========================================================
// NIMI KINGS — Institutional Admin Governance Domain Types
// Matches Backend NestJS Admin Controller & Service DTOs 1:1
// ==========================================================

import { RoleType } from "@/types/auth";
import { BackendPropertyType, KycStatusType } from "@/types/customer";

export type UserStatusType = "ACTIVE" | "SUSPENDED" | "DEACTIVATED";

export type ListingStatusType =
  | "DRAFT"
  | "PENDING_APPROVAL"
  | "PUBLISHED"
  | "SUSPENDED"
  | "SOLD"
  | "RENTED"
  | "EXPIRED"
  | "ARCHIVED";

// ----------------------------------------------------------
// 1. Executive Dashboard Overview Payload
// ----------------------------------------------------------
export interface AdminDashboardSummary {
  totalUsers: number;
  totalProperties: number;
  totalVerifications: number;
  totalInspections: number;
  totalEnquiries: number;
  totalTransactions: number;
  totalRevenue: number;
  currency: string;
}

export interface AdminUrgentKycItem {
  customerId: string;
  fullName: string;
  email: string;
  phone: string | null;
  idType: string;
  idNumber: string | null;
  submittedAt: string | null;
  documentUrl: string | null;
  addressProofUrl: string | null;
}

export interface AdminUrgentListingItem {
  propertyId: string;
  propertyCode: string;
  title: string;
  propertyType: BackendPropertyType;
  city: string;
  state: string;
  price: number | string;
  currency: string;
  submittedAt: string;
}

export interface AdminUrgentInspectionItem {
  id: string;
  propertyCode: string;
  title: string;
  clientName: string;
  scheduledAt: string;
  meetingLocation: string | null;
}

export interface AdminFlaggedPropertyItem {
  propertyId: string;
  propertyCode: string;
  title: string;
  riskLevel: string;
  remarks: string | null;
  updatedAt: string;
}

export interface AdminAuditFeedItem {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  actor: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  ipAddress: string | null;
  createdAt: string;
}

export interface AdminTransactionFeedItem {
  id: string;
  reference: string;
  amount: number | string;
  currency: string;
  status: string;
  type: string;
  customerName: string;
  createdAt: string;
}

export interface AdminDashboardResponse {
  timestamp: string;
  summary: AdminDashboardSummary;
  users: {
    total: number;
    byStatus: Record<string, number>;
    byRole: Record<string, number>;
    newThisWeek: number;
    newThisMonth: number;
  };
  properties: {
    total: number;
    byType: Record<string, number>;
    byListingStatus: Record<string, number>;
    byListingType: Record<string, number>;
  };
  verifications: {
    total: number;
    pendingReviewCount: number;
    flaggedHighRiskCount: number;
    byStatus: Record<string, number>;
    byRiskLevel: Record<string, number>;
  };
  inspections: {
    total: number;
    unassignedCount: number;
    todayCount: number;
    averageCustomerRating: number;
    totalReviews: number;
    byStatus: Record<string, number>;
  };
  enquiries: {
    total: number;
    unassignedCount: number;
    byStatus: Record<string, number>;
  };
  kyc: {
    totalProfiles: number;
    pendingReviewCount: number;
    byStatus: Record<string, number>;
  };
  transactions: {
    total: number;
    successfulVolume: number;
    currency: string;
    byStatus: Record<string, number>;
  };
  urgentActionItems: {
    pendingKyc: {
      count: number;
      items: AdminUrgentKycItem[];
    };
    pendingListingApprovals: {
      count: number;
      items: AdminUrgentListingItem[];
    };
    unassignedInspections: {
      count: number;
      items: AdminUrgentInspectionItem[];
    };
    flaggedHighRiskProperties: {
      count: number;
      items: AdminFlaggedPropertyItem[];
    };
  };
  recentActivityFeed: {
    recentAuditLogs: AdminAuditFeedItem[];
    recentTransactions: AdminTransactionFeedItem[];
  };
}

// ----------------------------------------------------------
// 2. Enterprise User Directory & Staff Provisioning
// ----------------------------------------------------------
export interface AdminUserItem {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  status: UserStatusType;
  roles: RoleType[];
  emailVerified: boolean;
  avatarUrl: string | null;
  createdAt: string;
  lastLoginAt: string | null;
  customerProfile?: {
    kycStatus: KycStatusType;
    idType: string | null;
  } | null;
  agentProfile?: {
    agentCode: string;
    agencyName: string | null;
    licenseNumber: string | null;
    verificationStatus: string;
  } | null;
}

export interface AdminUsersListResponse {
  count: number;
  page: number;
  limit: number;
  totalPages: number;
  data: AdminUserItem[];
}

export interface AdminUserDossierResponse {
  user: AdminUserItem;
  metrics: {
    savedPropertiesCount: number;
    inspectionsCount: number;
    enquiriesCount: number;
    transactionsCount: number;
    assignedPropertiesCount?: number;
    completedVisitsAsAgent?: number;
  };
  auditLogs: AdminAuditFeedItem[];
}

export interface CreateStaffUserPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: RoleType;
  password?: string;
  agencyName?: string;
  licenseNumber?: string;
  specialties?: string[];
}

export interface UpdateUserStatusPayload {
  status: UserStatusType;
  reason?: string;
}

export interface UpdateUserRolesPayload {
  roles: RoleType[];
}

// ----------------------------------------------------------
// 3. Property Catalog & Listing Governance
// ----------------------------------------------------------
export interface AdminAssignedAgentItem {
  id?: string;
  agentId: string;
  assignedAt?: string;
  name?: string;
  email?: string;
  agentCode?: string;
  agencyName?: string;
  isLead?: boolean;
  agent?: {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    agentProfile?: { agentCode: string } | null;
  };
}

export interface AdminPropertyItem {
  id: string;
  propertyCode: string;
  title: string;
  propertyType: BackendPropertyType;
  address: string;
  city: string;
  state: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  sqm?: number | null;
  createdAt: string;
  primaryMedia?: { url: string; thumbnailUrl: string | null } | null;
  primaryMediaUrl?: string | null;
  listing?: {
    id: string;
    price: number | string;
    currency: string;
    listingType?: string;
    status: ListingStatusType;
    publishedAt?: string | null;
  } | null;
  activeListing?: {
    id: string;
    price: number | string;
    currency: string;
    listingType?: string;
    status: ListingStatusType;
    publishedAt?: string | null;
  } | null;
  verification?: {
    status: string;
    riskLevel: string;
    verificationCode?: string | null;
    completedAt?: string | null;
  } | null;
  assignedAgents: AdminAssignedAgentItem[];
}

export interface AdminPropertiesListResponse {
  count?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
  data: AdminPropertyItem[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface UpdateListingStatusPayload {
  status: ListingStatusType;
  rejectionReason?: string;
}

export interface AdminAssignAgentPayload {
  agentId: string;
  notes?: string;
  isLead?: boolean;
}

// ----------------------------------------------------------
// 4. Centralized Compliance & KYC Queue
// ----------------------------------------------------------
export interface AdminKycQueueItem {
  customerId: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    createdAt: string;
  };
  kycStatus: KycStatusType;
  idType: string | null;
  idNumber: string | null;
  idDocumentUrl: string | null;
  proofOfAddressUrl: string | null;
  submittedAt: string | null;
  reviewedAt: string | null;
  reviewer?: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
  rejectionReason?: string | null;
}

export interface AdminKycQueueResponse {
  count: number;
  page: number;
  limit: number;
  totalPages: number;
  data: AdminKycQueueItem[];
}

export interface ReviewKycPayload {
  status: "VERIFIED" | "REJECTED";
  rejectionReason?: string;
}

// ----------------------------------------------------------
// 5. System Audit Trail & Security Logs
// ----------------------------------------------------------
export interface AdminAuditLogDetail {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  userId?: string | null;
  actor?: {
    id?: string;
    name: string;
    email?: string;
    roles?: string[];
  } | null;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  oldValues?: Record<string, any> | null;
  previousValues?: Record<string, any> | null;
  newValues?: Record<string, any> | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
}

export interface AdminAuditLogsResponse {
  count?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
  data: AdminAuditLogDetail[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface AdminAuditStatsResponse {
  totalLogs: number;
  eventsToday: number;
  eventsThisWeek: number;
  topActions: { action: string; count: number }[];
  entityBreakdown: { entityType: string; count: number }[];
  criticalEventsCount: number;
}
