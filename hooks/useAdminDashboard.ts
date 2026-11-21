"use client";

import { useState } from "react";
import { useAuthSession } from "./useAuthSession";
import {
  TitleVerificationItem,
  PlatformStatCard,
  AgentListingItem,
} from "@/types/dashboard";

export interface AdminAgentItem {
  id: string;
  name: string;
  agencyName: string;
  email: string;
  phone: string;
  operatingState: string;
  specialization: string;
  licenseNumber?: string;
  activeListingsCount: number;
  status: "ACTIVE" | "PENDING_REVIEW" | "SUSPENDED";
  joinedDate: string;
}

const INITIAL_QUEUE: TitleVerificationItem[] = [
  {
    id: "q-01",
    propertyId: "prop-karu-09",
    propertyTitle: "Karu Phase 3 Commercial Parcel (Plots 12-15)",
    cadastralZone: "KN-04-ABJ",
    documentType: "C of O",
    surveyPlanNumber: "SP/ABJ/2026/901",
    submissionDate: "12 Oct 2026",
    status: "PENDING",
    riskScore: "LOW",
    verificationNotes:
      "Submitted by Apex Corridors Realty. Awaiting legal attestation against FCDA AGIS database records.",
  },
  {
    id: "q-02",
    propertyId: "prop-epe-07",
    propertyTitle: "Epe Lagoon Waterfront Mixed Development (2,000 sqm)",
    cadastralZone: "EP-COAST-44",
    documentType: "Right of Occupancy (R of O)",
    surveyPlanNumber: "LAG/SURV/2026/304",
    submissionDate: "13 Oct 2026",
    status: "PENDING",
    riskScore: "LOW",
    verificationNotes:
      "Submitted by Lekki Coast Realty. Lagos State Lands Bureau electronic verification beacon check pending.",
  },
  {
    id: "q-03",
    propertyId: "prop-lokoja-08",
    propertyTitle: "Lokoja Bypass Industrial Strip - 5,000 sqm",
    cadastralZone: "LK-BYP-08",
    documentType: "Deed of Assignment",
    surveyPlanNumber: "KG/SURV/2024/991",
    submissionDate: "11 Oct 2026",
    status: "FLAGGED",
    riskScore: "HIGH",
    verificationNotes:
      "Boundary beacon coordinates conflict with Federal Ministry of Transport railway expansion right-of-way buffer.",
  },
  {
    id: "q-04",
    propertyId: "prop-kubwa-14",
    propertyTitle: "Kubwa Urban Layout Phase 4",
    cadastralZone: "KB-08-FCT",
    documentType: "C of O",
    surveyPlanNumber: "SP/ABJ/2025/110",
    submissionDate: "05 Oct 2026",
    status: "VERIFIED",
    riskScore: "LOW",
    verificationNotes:
      "Full AGIS survey clearance approved. Clear title granted and published.",
    verifiedBy: "Barr. A. Suleiman (NIMI KINGS Chief Legal Registrar)",
  },
];

const INITIAL_AGENTS: AdminAgentItem[] = [
  {
    id: "agent-01",
    name: "Amina Bello",
    agencyName: "Apex Corridors Realty",
    email: "amina@apexcorridors.com",
    phone: "+234 809 876 5432",
    operatingState: "Abuja FCT",
    specialization: "Land Sourcing & Title Verification",
    licenseNumber: "REDAN/2026/894",
    activeListingsCount: 14,
    status: "ACTIVE",
    joinedDate: "15 Jan 2026",
  },
  {
    id: "agent-02",
    name: "Tunde Bakare",
    agencyName: "Lekki Coast Realty",
    email: "tunde@lekkicoast.com",
    phone: "+234 802 334 9901",
    operatingState: "Lagos State",
    specialization: "Commercial & Industrial Development",
    licenseNumber: "LASRETRAD/2025/102",
    activeListingsCount: 8,
    status: "ACTIVE",
    joinedDate: "04 Mar 2026",
  },
  {
    id: "agent-03",
    name: "Chukwudi Eze",
    agencyName: "Federal Capital Lands Ltd",
    email: "chukwudi@fclands.ng",
    phone: "+234 813 456 7890",
    operatingState: "Abuja FCT",
    specialization: "Residential Estate Sales",
    licenseNumber: "REDAN/2026/411",
    activeListingsCount: 6,
    status: "ACTIVE",
    joinedDate: "20 May 2026",
  },
  {
    id: "agent-04",
    name: "Ibrahim Dahiru",
    agencyName: "Keffi Farmlands Trust",
    email: "ibrahim@keffifarmlands.com",
    phone: "+234 805 111 2233",
    operatingState: "Nasarawa State",
    specialization: "Agricultural Farmland Activation",
    activeListingsCount: 2,
    status: "PENDING_REVIEW",
    joinedDate: "10 Oct 2026",
  },
];

export interface UseAdminDashboardReturn {
  user: ReturnType<typeof useAuthSession>["user"];
  activeTab: "overview" | "queue" | "agents" | "listings" | "audit";
  setActiveTab: (tab: "overview" | "queue" | "agents" | "listings" | "audit") => void;
  queue: TitleVerificationItem[];
  agents: AdminAgentItem[];
  stats: PlatformStatCard[];
  approveVerification: (id: string, notes?: string) => void;
  flagVerification: (id: string, reason?: string) => void;
  rejectVerification: (id: string, reason?: string) => void;
  toggleAgentStatus: (agentId: string) => void;
}

export function useAdminDashboard(): UseAdminDashboardReturn {
  const { user } = useAuthSession();
  const [activeTab, setActiveTab] = useState<
    "overview" | "queue" | "agents" | "listings" | "audit"
  >("overview");
  const [queue, setQueue] = useState<TitleVerificationItem[]>(INITIAL_QUEUE);
  const [agents, setAgents] = useState<AdminAgentItem[]>(INITIAL_AGENTS);

  const pendingCount = queue.filter((q) => q.status === "PENDING").length;
  const verifiedCount = queue.filter((q) => q.status === "VERIFIED").length;

  const stats: PlatformStatCard[] = [
    {
      label: "Title Verification Queue",
      value: pendingCount,
      change: `${pendingCount} deals awaiting review`,
      trend: "neutral",
      iconName: "ShieldCheck",
    },
    {
      label: "Verified Platform Parcels",
      value: 48,
      change: "Clean title certified",
      trend: "up",
      iconName: "Building2",
    },
    {
      label: "Verified Broker Network",
      value: agents.filter((a) => a.status === "ACTIVE").length,
      change: "1 pending review",
      trend: "up",
      iconName: "Users",
    },
    {
      label: "Monthly Inspection Volume",
      value: 124,
      change: "+18% from last month",
      trend: "up",
      iconName: "CalendarCheck",
    },
  ];

  const approveVerification = (id: string, notes?: string) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "VERIFIED" as const,
              riskScore: "LOW" as const,
              verificationNotes:
                notes ||
                "Title validated against official cadastral records. Full legal clearance verified.",
              verifiedBy: "Executive Legal Verification Directorate",
            }
          : item
      )
    );
  };

  const flagVerification = (id: string, reason?: string) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "FLAGGED" as const,
              riskScore: "HIGH" as const,
              verificationNotes:
                reason ||
                "Flagged for secondary physical beacon audit and legal encumbrance check.",
            }
          : item
      )
    );
  };

  const rejectVerification = (id: string, reason?: string) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "REJECTED" as const,
              riskScore: "CRITICAL" as const,
              verificationNotes:
                reason ||
                "Title rejected due to invalid survey plan coordinates or conflicting government allocation.",
            }
          : item
      )
    );
  };

  const toggleAgentStatus = (agentId: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === agentId
          ? {
              ...a,
              status: a.status === "ACTIVE" ? ("SUSPENDED" as const) : ("ACTIVE" as const),
            }
          : a
      )
    );
  };

  return {
    user,
    activeTab,
    setActiveTab,
    queue,
    agents,
    stats,
    approveVerification,
    flagVerification,
    rejectVerification,
    toggleAgentStatus,
  };
}
