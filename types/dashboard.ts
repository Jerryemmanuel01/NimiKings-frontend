import { RoleType } from "./auth";

export type InspectionStatusType =
  | "REQUESTED"
  | "SCHEDULED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "RESCHEDULED";

export type VerificationStatusType =
  | "NOT_SUBMITTED"
  | "PENDING"
  | "IN_PROGRESS"
  | "VERIFIED"
  | "FLAGGED"
  | "REJECTED";

export type PropertyListingStatus =
  | "DRAFT"
  | "PENDING_APPROVAL"
  | "PUBLISHED"
  | "SUSPENDED"
  | "SOLD";

export interface DashboardInspection {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyLocation: string;
  corridor: string;
  scheduledDate: string;
  timeSlot: string;
  status: InspectionStatusType;
  assignedAgent?: {
    name: string;
    phone: string;
    agencyName: string;
  };
  clientName?: string;
  clientPhone?: string;
  notes?: string;
}

export interface TitleVerificationItem {
  id: string;
  propertyId: string;
  propertyTitle: string;
  cadastralZone: string;
  documentType: "C of O" | "Right of Occupancy (R of O)" | "Deed of Assignment" | "Gazette" | "Survey Plan";
  surveyPlanNumber: string;
  submissionDate: string;
  status: VerificationStatusType;
  riskScore: "LOW" | "MODERATE" | "HIGH" | "CRITICAL";
  verificationNotes: string;
  verifiedBy?: string;
}

export interface AgentListingItem {
  id: string;
  title: string;
  location: string;
  corridor: string;
  priceNgn: number;
  sqm: number;
  status: PropertyListingStatus;
  verificationStatus: VerificationStatusType;
  inquiriesCount: number;
  inspectionsCount: number;
  dateCreated: string;
}

export interface PlatformStatCard {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  description?: string;
  iconName: string;
}
