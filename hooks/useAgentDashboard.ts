"use client";

import { useState } from "react";
import { useAuthSession } from "./useAuthSession";
import {
  AgentListingItem,
  DashboardInspection,
  PlatformStatCard,
} from "@/types/dashboard";

export interface CommissionDeal {
  id: string;
  propertyTitle: string;
  clientName: string;
  transactionValueNgn: number;
  commissionRatePercent: number;
  commissionNgn: number;
  status: "PAID" | "ESCROW_PENDING" | "PROCESSING";
  closeDate: string;
}

const INITIAL_AGENT_LISTINGS: AgentListingItem[] = [
  {
    id: "list-01",
    title: "Karu Urban Residential Corridor - Phase 2 Plot 44",
    location: "Karu Hilltop Axis, Nasarawa Border, FCT",
    corridor: "Karu/Keffi Corridor",
    priceNgn: 45000000,
    sqm: 1000,
    status: "PUBLISHED",
    verificationStatus: "VERIFIED",
    inquiriesCount: 18,
    inspectionsCount: 6,
    dateCreated: "18 Sep 2026",
  },
  {
    id: "list-02",
    title: "Epe Prime Commercial Axis - 1,200 sqm Waterfront Parcel",
    location: "Lekki-Epe Expressway Corridor, Lagos",
    corridor: "Lagos Corridor",
    priceNgn: 120000000,
    sqm: 1200,
    status: "PUBLISHED",
    verificationStatus: "VERIFIED",
    inquiriesCount: 32,
    inspectionsCount: 12,
    dateCreated: "02 Oct 2026",
  },
  {
    id: "list-03",
    title: "Lokoja Bypass Logistics Parcel (Plot 12)",
    location: "Lokoja Bypass Industrial Zone, Kogi State",
    corridor: "Kogi/Lokoja Corridor",
    priceNgn: 65000000,
    sqm: 2500,
    status: "PENDING_APPROVAL",
    verificationStatus: "PENDING",
    inquiriesCount: 4,
    inspectionsCount: 1,
    dateCreated: "10 Oct 2026",
  },
  {
    id: "list-04",
    title: "Kubwa Mixed-Use Development Parcel (Plot 18B)",
    location: "Kubwa Expressway Commercial Layout, Abuja",
    corridor: "Abuja FCT",
    priceNgn: 85000000,
    sqm: 850,
    status: "DRAFT",
    verificationStatus: "NOT_SUBMITTED",
    inquiriesCount: 0,
    inspectionsCount: 0,
    dateCreated: "12 Oct 2026",
  },
];

const INITIAL_CLIENT_INSPECTIONS: DashboardInspection[] = [
  {
    id: "ag-insp-001",
    propertyId: "list-01",
    propertyTitle: "Karu Urban Residential Corridor - Phase 2 Plot 44",
    propertyLocation: "Karu Hilltop Axis, Nasarawa Border, FCT",
    corridor: "Karu/Keffi Corridor",
    scheduledDate: "Tomorrow at 10:30 AM",
    timeSlot: "10:30 AM - 12:00 PM",
    status: "CONFIRMED",
    clientName: "Chidi Okonkwo",
    clientPhone: "+234 801 234 5678",
    notes: "Buyer requested survey boundary walk-through and verification of pillar markers.",
  },
  {
    id: "ag-insp-002",
    propertyId: "list-02",
    propertyTitle: "Epe Prime Commercial Axis - 1,200 sqm Waterfront Parcel",
    propertyLocation: "Lekki-Epe Expressway Corridor, Lagos",
    corridor: "Lagos Corridor",
    scheduledDate: "Saturday, 24 Oct at 2:00 PM",
    timeSlot: "2:00 PM - 3:30 PM",
    status: "SCHEDULED",
    clientName: "Dr. Oladipo Adeleke",
    clientPhone: "+234 803 987 6543",
    notes: "Commercial developer inspecting water drainage and road frontage.",
  },
  {
    id: "ag-insp-003",
    propertyId: "list-03",
    propertyTitle: "Lokoja Bypass Logistics Parcel (Plot 12)",
    propertyLocation: "Lokoja Bypass Industrial Zone, Kogi State",
    corridor: "Kogi/Lokoja Corridor",
    scheduledDate: "Completed on 09 Oct 2026",
    timeSlot: "12:00 PM",
    status: "COMPLETED",
    clientName: "Hajiya Fatima Bello",
    clientPhone: "+234 812 555 1234",
    notes: "Inspection concluded; title documents forwarded for closing legal review.",
  },
];

const INITIAL_COMMISSIONS: CommissionDeal[] = [
  {
    id: "com-001",
    propertyTitle: "Kubwa Phase 1 Commercial Acreage",
    clientName: "Nexus Zenith Consortium",
    transactionValueNgn: 95000000,
    commissionRatePercent: 5,
    commissionNgn: 4750000,
    status: "PAID",
    closeDate: "28 Sep 2026",
  },
  {
    id: "com-002",
    propertyTitle: "Karu Urban Residential Corridor - Phase 1 Plot 12",
    clientName: "Engr. Nnamdi Kanu",
    transactionValueNgn: 40000000,
    commissionRatePercent: 5,
    commissionNgn: 2000000,
    status: "ESCROW_PENDING",
    closeDate: "11 Oct 2026",
  },
];

export interface UseAgentDashboardReturn {
  user: ReturnType<typeof useAuthSession>["user"];
  activeTab: "overview" | "listings" | "inspections" | "commissions";
  setActiveTab: (tab: "overview" | "listings" | "inspections" | "commissions") => void;
  listings: AgentListingItem[];
  inspections: DashboardInspection[];
  commissions: CommissionDeal[];
  stats: PlatformStatCard[];
  isAddModalOpen: boolean;
  setIsAddModalOpen: (open: boolean) => void;
  handleAddListing: (newListing: Partial<AgentListingItem>) => void;
  updateInspectionStatus: (id: string, status: DashboardInspection["status"]) => void;
}

export function useAgentDashboard(): UseAgentDashboardReturn {
  const { user } = useAuthSession();
  const [activeTab, setActiveTab] = useState<
    "overview" | "listings" | "inspections" | "commissions"
  >("overview");
  const [listings, setListings] = useState<AgentListingItem[]>(INITIAL_AGENT_LISTINGS);
  const [inspections, setInspections] = useState<DashboardInspection[]>(
    INITIAL_CLIENT_INSPECTIONS
  );
  const [commissions] = useState<CommissionDeal[]>(INITIAL_COMMISSIONS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const totalCommissionEarned = commissions
    .filter((c) => c.status === "PAID")
    .reduce((sum, c) => sum + c.commissionNgn, 0);

  const pendingEscrowCommission = commissions
    .filter((c) => c.status === "ESCROW_PENDING")
    .reduce((sum, c) => sum + c.commissionNgn, 0);

  const stats: PlatformStatCard[] = [
    {
      label: "Active Listings",
      value: listings.filter((l) => l.status === "PUBLISHED").length,
      change: `${listings.length} total submitted`,
      trend: "up",
      iconName: "Building2",
    },
    {
      label: "Upcoming Inspections",
      value: inspections.filter((i) => i.status === "SCHEDULED" || i.status === "CONFIRMED")
        .length,
      change: "Next: Tomorrow 10:30 AM",
      trend: "up",
      iconName: "CalendarCheck",
    },
    {
      label: "Earned Commission",
      value: new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(totalCommissionEarned),
      change: "Paid directly to bank account",
      trend: "up",
      iconName: "DollarSign",
    },
    {
      label: "Escrow Pipeline",
      value: new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(pendingEscrowCommission),
      change: "Pending deed signing",
      trend: "neutral",
      iconName: "ShieldCheck",
    },
  ];

  const handleAddListing = (data: Partial<AgentListingItem>) => {
    const item: AgentListingItem = {
      id: `list-${Date.now()}`,
      title: data.title || "Untitled Land Parcel",
      location: data.location || "Abuja FCT",
      corridor: data.corridor || "Abuja FCT",
      priceNgn: Number(data.priceNgn) || 25000000,
      sqm: Number(data.sqm) || 600,
      status: "PENDING_APPROVAL",
      verificationStatus: "PENDING",
      inquiriesCount: 0,
      inspectionsCount: 0,
      dateCreated: "Just now",
    };
    setListings((prev) => [item, ...prev]);
    setIsAddModalOpen(false);
  };

  const updateInspectionStatus = (
    id: string,
    status: DashboardInspection["status"]
  ) => {
    setInspections((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
  };

  return {
    user,
    activeTab,
    setActiveTab,
    listings,
    inspections,
    commissions,
    stats,
    isAddModalOpen,
    setIsAddModalOpen,
    handleAddListing,
    updateInspectionStatus,
  };
}
