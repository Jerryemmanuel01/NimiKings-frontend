/**
 * Construction & Off-Plan Development Tracking Types
 * Corresponds to NestJS ConstructionModule and Prisma schema
 */

export type ConstructionProjectStatus =
  | "PLANNED"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

export type ConstructionMediaType =
  | "IMAGE"
  | "VIDEO"
  | "PANORAMA_360"
  | "DOCUMENT";

export interface ConstructionMilestoneItem {
  id: string;
  projectId?: string;
  name: string;
  description?: string | null;
  sequence: number;
  percentageWeight: number;
  status: ConstructionProjectStatus;
  startDate?: string | null;
  expectedEndDate?: string | null;
  completedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConstructionUpdateMediaItem {
  id: string;
  type: ConstructionMediaType;
  url: string;
  storageKey?: string;
}

export interface ConstructionUpdateItem {
  id: string;
  projectId?: string;
  milestoneId?: string | null;
  title: string;
  description: string;
  progressPercentage: number;
  author?: string;
  createdAt: string;
  media?: ConstructionUpdateMediaItem[];
  createdBy?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  milestone?: {
    id: string;
    name: string;
  } | null;
}

export interface ConstructionExpenseItem {
  id: string;
  projectId: string;
  category: string;
  description: string;
  amount: number;
  currency: string;
  expenseDate: string;
  recordedById?: string;
  createdAt: string;
  updatedAt?: string;
  recordedBy?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface ConstructionFinancialSummary {
  budget: number;
  totalExpenses: number;
  remainingBudget: number;
  utilizationPercentage: number;
  isOverBudget: boolean;
  currency: string;
  categoryBreakdown: {
    category: string;
    totalAmount: number;
    expenseCount: number;
    percentageOfTotalSpend: number;
  }[];
  recentExpenses?: ConstructionExpenseItem[];
}

export interface ConstructionProjectPropertyBrief {
  id: string;
  title: string;
  propertyCode: string;
  propertyType?: string;
  address?: string;
  city?: string;
  state?: string;
  primaryImage?: string | null;
}

export interface ConstructionProjectManagerBrief {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
}

export interface ConstructionProjectListItem {
  id: string;
  projectCode: string;
  name: string;
  description: string | null;
  status: ConstructionProjectStatus;
  startDate: string | null;
  expectedEndDate: string | null;
  actualEndDate: string | null;
  budget: number;
  financials: {
    totalExpenses: number;
    remainingBudget: number;
    burnRatePercentage: number;
  };
  progressPercentage: number;
  property: ConstructionProjectPropertyBrief | null;
  projectManager: ConstructionProjectManagerBrief | null;
  counts: {
    milestones: number;
    updates: number;
    expenses: number;
  };
  latestUpdate: {
    progressPercentage: number;
    createdAt: string;
    title: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedConstructionProjectsResponse {
  data: ConstructionProjectListItem[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ConstructionProjectDossier {
  project: {
    id: string;
    projectCode: string;
    name: string;
    description: string | null;
    status: ConstructionProjectStatus;
    startDate: string | null;
    expectedEndDate: string | null;
    actualEndDate: string | null;
    budget: number;
    createdAt: string;
    updatedAt: string;
  };
  property: ConstructionProjectPropertyBrief | null;
  projectManager: ConstructionProjectManagerBrief | null;
  financials: {
    budget: number;
    totalExpenses: number;
    remainingBudget: number;
    burnRatePercentage: number;
    currency: string;
  };
  progress: {
    overallPercentage: number;
    totalMilestones: number;
    completedMilestones: number;
    inProgressMilestones: number;
  };
  milestones: ConstructionMilestoneItem[];
  recentUpdates: ConstructionUpdateItem[];
}

// ----------------------------------------------------------------------
// Payload / Query DTOs
// ----------------------------------------------------------------------

export interface CreateConstructionProjectPayload {
  name: string;
  description?: string;
  projectCode?: string;
  propertyId?: string;
  projectManagerId?: string;
  status?: ConstructionProjectStatus;
  startDate?: string;
  expectedEndDate?: string;
  budget: number;
}

export interface UpdateConstructionProjectPayload {
  name?: string;
  description?: string;
  propertyId?: string;
  projectManagerId?: string;
  status?: ConstructionProjectStatus;
  startDate?: string;
  expectedEndDate?: string;
  actualEndDate?: string;
  budget?: number;
}

export interface ConstructionProjectQueryParams {
  search?: string;
  status?: ConstructionProjectStatus;
  propertyId?: string;
  projectManagerId?: string;
  sortBy?: "createdAt" | "startDate" | "expectedEndDate" | "budget" | "name";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface CreateMilestonePayload {
  name: string;
  description?: string;
  sequence?: number;
  percentage: number;
  startDate?: string;
  expectedEndDate?: string;
  status?: ConstructionProjectStatus;
}

export interface UpdateMilestonePayload {
  name?: string;
  description?: string;
  sequence?: number;
  percentage?: number;
  status?: ConstructionProjectStatus;
  startDate?: string;
  expectedEndDate?: string;
}

export interface CreateProjectUpdateMediaPayload {
  type?: ConstructionMediaType;
  url: string;
  storageKey: string;
}

export interface CreateProjectUpdatePayload {
  title: string;
  description: string;
  progressPercentage: number;
  milestoneId?: string;
  media?: CreateProjectUpdateMediaPayload[];
}

export interface UpdateProjectUpdatePayload {
  title?: string;
  description?: string;
  progressPercentage?: number;
  milestoneId?: string;
}

export interface CreateProjectExpensePayload {
  category: string;
  description: string;
  amount: number;
  currency?: string;
  expenseDate?: string;
}

export interface UpdateProjectExpensePayload {
  category?: string;
  description?: string;
  amount?: number;
  currency?: string;
  expenseDate?: string;
}

export interface ProjectExpenseQueryParams {
  category?: string;
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  page?: number;
  limit?: number;
}

export interface ProjectUpdateQueryParams {
  milestoneId?: string;
  page?: number;
  limit?: number;
}

export interface PublicConstructionProjectQueryParams {
  status?: ConstructionProjectStatus;
  city?: string;
  state?: string;
  search?: string;
  page?: number;
  limit?: number;
}

