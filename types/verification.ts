export type CadastralVerificationStatus =
  | "NOT_SUBMITTED"
  | "PENDING"
  | "IN_PROGRESS"
  | "VERIFIED"
  | "FLAGGED"
  | "REJECTED";

export type CadastralRiskLevel = "LOW" | "MEDIUM" | "HIGH";

export type PropertyDocumentType =
  | "C_OF_O"
  | "GOVERNORS_CONSENT"
  | "GAZETTE"
  | "EXCISION"
  | "DEED_OF_ASSIGNMENT"
  | "SURVEY_PLAN"
  | "POWER_OF_ATTORNEY"
  | "COURT_JUDGEMENT"
  | "RECEIPT"
  | "OTHER";

export type PropertyDocumentStatus =
  | "PENDING"
  | "VERIFIED"
  | "FLAGGED"
  | "REJECTED";

export interface PropertyVerificationItem {
  id: string;
  verificationCode: string;
  propertyId: string;
  status: CadastralVerificationStatus;
  riskLevel: CadastralRiskLevel;
  submittedAt?: string | null;
  completedAt?: string | null;
  remarks?: string | null;
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    city: string;
    state: string;
  };
  assignedTo?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  reviewedBy?: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
  _count?: {
    documents: number;
  };
  updatedAt: string;
}

export interface PropertyVerificationsResponse {
  data: PropertyVerificationItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface VerificationDocumentItem {
  id: string;
  documentType: PropertyDocumentType;
  documentNumber?: string | null;
  fileUrl: string;
  storageKey: string;
  status: PropertyDocumentStatus;
  verifiedAt?: string | null;
  remarks?: string | null;
  uploadedAt: string;
  uploadedBy?: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
  verifiedBy?: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
}

export interface PropertyVerificationDossier {
  property: {
    id: string;
    propertyCode: string;
    title: string;
    propertyType: string;
    address: string;
    city: string;
    state: string;
  };
  verification: PropertyVerificationItem | null;
  documents: VerificationDocumentItem[];
  auditLogs: Array<{
    id: string;
    action: string;
    createdAt: string;
    user?: { firstName: string; lastName: string } | null;
    oldValues?: any;
    newValues?: any;
  }>;
}

export interface ReviewPropertyVerificationPayload {
  status: "VERIFIED" | "FLAGGED" | "REJECTED";
  riskLevel: CadastralRiskLevel;
  remarks: string;
}

export interface AssignVerificationOfficerPayload {
  officerId: string;
}

export interface UploadVerificationDocumentPayload {
  documentType: PropertyDocumentType;
  documentNumber?: string;
  fileUrl: string;
  storageKey: string;
  expiresAt?: string;
}

export interface VerifyIndividualDocumentPayload {
  status: "VERIFIED" | "FLAGGED" | "REJECTED";
  remarks?: string;
}

