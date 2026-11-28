"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Filter,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  UserCheck,
  FileCheck,
  X,
  Eye,
  Download,
  AlertCircle,
  Info,
  Calendar,
  Mail,
  Phone,
} from "lucide-react";
import {
  useGetAdminKycQueueQuery,
  useReviewKycSubmissionMutation,
} from "@/lib/features/admin/adminApi";
import { AdminKycQueueItem } from "@/types/admin";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { KycStatusType } from "@/types/customer";

export default function AdminKycPage() {
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [idTypeFilter, setIdTypeFilter] = useState<string>("ALL");

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(handler);
  }, [search]);

  // Reset page when filters change
  const handleStatusChange = (status: string) => {
    setStatusFilter(status);
    setPage(1);
  };

  const handleIdTypeChange = (idType: string) => {
    setIdTypeFilter(idType);
    setPage(1);
  };

  const { data, isLoading, isFetching, isError, refetch } =
    useGetAdminKycQueueQuery({
      page,
      limit,
      search: debouncedSearch || undefined,
      status: statusFilter !== "ALL" ? statusFilter : undefined,
      idType: idTypeFilter !== "ALL" ? idTypeFilter : undefined,
    });

  // Modal State
  const [selectedKyc, setSelectedKyc] = useState<AdminKycQueueItem | null>(null);
  const [dossierTab, setDossierTab] = useState<"idDoc" | "addressDoc">("idDoc");
  const [rejectionReason, setRejectionReason] = useState<string>("");
  const [showRejectForm, setShowRejectForm] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [pageNotification, setPageNotification] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Auto-dismiss page notification after 5 seconds
  useEffect(() => {
    if (pageNotification) {
      const timer = setTimeout(() => {
        setPageNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [pageNotification]);

  const [reviewKyc, { isLoading: isSubmittingReview }] =
    useReviewKycSubmissionMutation();

  const handleOpenDossier = (item: AdminKycQueueItem) => {
    setSelectedKyc(item);
    setDossierTab("idDoc");
    setShowRejectForm(false);
    setRejectionReason(item.rejectionReason || "");
    setFeedbackMessage(null);
  };

  const handleCloseDossier = () => {
    setSelectedKyc(null);
    setShowRejectForm(false);
    setRejectionReason("");
    setFeedbackMessage(null);
  };

  // Keyboard accessibility: Escape closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedKyc) {
        handleCloseDossier();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedKyc]);

  const handleApprove = async () => {
    if (!selectedKyc) return;
    const customerName = selectedKyc.user
      ? `${selectedKyc.user.firstName} ${selectedKyc.user.lastName}`
      : "Customer";
    try {
      setFeedbackMessage(null);
      await reviewKyc({
        customerId: selectedKyc.customerId,
        body: { status: "VERIFIED" },
      }).unwrap();
      handleCloseDossier();
      setPageNotification({
        type: "success",
        text: `Customer ${customerName} successfully verified and certified.`,
      });
    } catch (err: any) {
      setFeedbackMessage({
        type: "error",
        text: err?.data?.message || "Failed to approve KYC submission. Please try again.",
      });
    }
  };

  const handleReject = async () => {
    if (!selectedKyc) return;
    if (!rejectionReason.trim()) {
      setFeedbackMessage({
        type: "error",
        text: "Please provide a valid statutory rejection reason for the client.",
      });
      return;
    }
    const customerName = selectedKyc.user
      ? `${selectedKyc.user.firstName} ${selectedKyc.user.lastName}`
      : "Customer";
    try {
      setFeedbackMessage(null);
      await reviewKyc({
        customerId: selectedKyc.customerId,
        body: {
          status: "REJECTED",
          rejectionReason: rejectionReason.trim(),
        },
      }).unwrap();
      handleCloseDossier();
      setPageNotification({
        type: "success",
        text: `Submission for ${customerName} rejected. The client has been notified to resubmit corrected credentials.`,
      });
    } catch (err: any) {
      setFeedbackMessage({
        type: "error",
        text: err?.data?.message || "Failed to reject KYC submission.",
      });
    }
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status: KycStatusType) => {
    switch (status) {
      case "VERIFIED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-[#0A6033]">
            <CheckCircle2 className="w-3 h-3" />
            <span>Verified</span>
          </span>
        );
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
            <Clock className="w-3 h-3" />
            <span>Pending Review</span>
          </span>
        );
      case "REJECTED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-800">
            <XCircle className="w-3 h-3" />
            <span>Rejected</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-700">
            <span>{status || "Unsubmitted"}</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. HEADER & BREADCRUMBS                                  */}
      {/* ======================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#5A5651] mb-1">
            <Link href="/dashboard/admin" className="hover:underline">
              Command Console
            </Link>
            <span>/</span>
            <span className="text-[#0A6033] font-semibold">Compliance Directorate</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916]">
            Customer KYC Verification Queue
          </h1>
          <p className="text-xs text-[#5A5651] mt-0.5">
            Review primary government-issued identity documents and proofs of address before title conveyance or escrow release.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] transition-all shadow-sm"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#0A6033] ${isFetching ? "animate-spin" : ""}`}
            />
            <span>Refresh Queue</span>
          </button>
        </div>
      </div>

      {/* Page-level Action Feedback Notification */}
      {pageNotification && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center justify-between shadow-sm transition-all ${
            pageNotification.type === "success"
              ? "bg-emerald-50 text-[#0A6033] border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {pageNotification.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0A6033]" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            )}
            <span className="font-semibold">{pageNotification.text}</span>
          </div>
          <button
            onClick={() => setPageNotification(null)}
            className="text-gray-400 hover:text-gray-700 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. FILTER & SEARCH CONTROLS                              */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm space-y-4">
        {/* Status Tab Filter */}
        <div className="flex items-center gap-2 border-b border-[#E8E4DC] pb-3 overflow-x-auto">
          {[
            { value: "ALL", label: "All Submissions" },
            { value: "PENDING", label: "Awaiting Review" },
            { value: "VERIFIED", label: "Certified & Verified" },
            { value: "REJECTED", label: "Rejected / Deficient" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleStatusChange(tab.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                statusFilter === tab.value
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : "bg-[#FAF9F5] text-[#5A5651] hover:text-[#1C1916] border border-[#E8E4DC]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Document Type */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by customer name, email, or telephone number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] focus:ring-1 focus:ring-[#0A6033] bg-[#FAF9F5]"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B9490] hover:text-[#1C1916]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div>
            <CustomSelect
              compact
              value={idTypeFilter}
              onChange={handleIdTypeChange}
              options={[
                { value: "ALL", label: "All ID Types" },
                { value: "NIN", label: "National ID (NIN)" },
                { value: "PASSPORT", label: "International Passport" },
                { value: "DRIVERS_LICENSE", label: "Driver's License" },
                { value: "VOTERS_CARD", label: "Voter's Card" },
              ]}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. KYC QUEUE TABLE / LIST                                */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#0A6033] animate-spin mx-auto" />
            <p className="text-xs text-[#5A5651]">Loading KYC verification submissions...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center space-y-3">
            <AlertTriangle className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-sm font-semibold text-red-700">
              Error fetching KYC submissions
            </p>
            <button
              onClick={() => refetch()}
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white"
            >
              Retry
            </button>
          </div>
        ) : (!data?.data || data.data.length === 0) ? (
          <div className="p-12 text-center space-y-3">
            <FileCheck className="w-12 h-12 text-[#9B9490] mx-auto opacity-50" />
            <h3 className="font-serif-display text-lg text-[#1C1916]">
              No Submissions Found
            </h3>
            <p className="text-xs text-[#5A5651] max-w-sm mx-auto">
              No customer KYC submissions matched the selected filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Client Identity</th>
                  <th className="py-3.5 px-4">ID Document</th>
                  <th className="py-3.5 px-4">ID Number</th>
                  <th className="py-3.5 px-4">Submission Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC]">
                {data.data.map((item) => (
                  <tr
                    key={item.customerId}
                    className="hover:bg-[#FAF9F5]/70 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0A6033]/10 text-[#0A6033] font-bold text-xs flex items-center justify-center shrink-0">
                          {item.user?.firstName?.[0] || "U"}
                          {item.user?.lastName?.[0] || ""}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-[#1C1916] truncate">
                            {item.user ? `${item.user.firstName} ${item.user.lastName}` : "Unknown"}
                          </div>
                          <div className="text-[11px] text-[#9B9490] truncate">
                            {item.user?.email || "No email"}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[11px] font-bold text-[#0A6033] px-2 py-0.5 rounded bg-[#0A6033]/5 border border-[#0A6033]/20">
                        {item.idType || "UNSPECIFIED"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[11px] text-[#1C1916]">
                      {item.idNumber || "Not recorded"}
                    </td>

                    <td className="py-3.5 px-4 text-[#5A5651] whitespace-nowrap">
                      {formatDate(item.submittedAt)}
                    </td>

                    <td className="py-3.5 px-4">
                      {getStatusBadge(item.kycStatus)}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenDossier(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-sm transition-all active:scale-95"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Review Dossier</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Bar */}
        {data && data.totalPages > 1 && (
          <div className="p-4 bg-[#FAF9F5] border-t border-[#E8E4DC] flex items-center justify-between text-xs">
            <span className="text-[#5A5651]">
              Showing page <strong className="text-[#1C1916]">{data.page}</strong> of{" "}
              <strong className="text-[#1C1916]">{data.totalPages}</strong> (
              {data.count} submissions)
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={data.page <= 1}
                className="px-3 py-1 rounded-lg border border-[#E8E4DC] bg-white font-semibold disabled:opacity-50 hover:bg-[#FAF9F5] transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, data.totalPages))}
                disabled={data.page >= data.totalPages}
                className="px-3 py-1 rounded-lg border border-[#E8E4DC] bg-white font-semibold disabled:opacity-50 hover:bg-[#FAF9F5] transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 4. INTERACTIVE REVIEW KYC DOSSIER MODAL                  */}
      {/* ======================================================== */}
      {selectedKyc && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#C9A84C]/30 my-8 flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#071F11] to-[#0A6033] p-5 text-white flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C9A84C] text-[#1C1916]">
                    Compliance Review Dossier
                  </span>
                  {getStatusBadge(selectedKyc.kycStatus)}
                </div>
                <h2 className="font-serif-display text-lg sm:text-xl text-white">
                  {selectedKyc.user ? `${selectedKyc.user.firstName} ${selectedKyc.user.lastName}` : "Customer Identity"}
                </h2>
              </div>
              <button
                onClick={handleCloseDossier}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Alert Feedback Message */}
              {feedbackMessage && (
                <div
                  className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${
                    feedbackMessage.type === "success"
                      ? "bg-emerald-50 text-[#0A6033] border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {feedbackMessage.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedbackMessage.text}</span>
                </div>
              )}

              {/* Customer Metadata Snapshot */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] text-xs">
                <div>
                  <span className="text-[10px] font-semibold text-[#9B9490] uppercase tracking-wider block">
                    Email Address
                  </span>
                  <div className="font-semibold text-[#1C1916] truncate">
                    {selectedKyc.user?.email || "N/A"}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-[#9B9490] uppercase tracking-wider block">
                    Phone Number
                  </span>
                  <div className="font-semibold text-[#1C1916]">
                    {selectedKyc.user?.phone || "N/A"}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-[#9B9490] uppercase tracking-wider block">
                    ID Document & No.
                  </span>
                  <div className="font-semibold text-[#0A6033] font-mono">
                    {selectedKyc.idType} • {selectedKyc.idNumber || "None"}
                  </div>
                </div>
              </div>

              {/* Document Preview Tabs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setDossierTab("idDoc")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        dossierTab === "idDoc"
                          ? "bg-[#0A6033] text-white"
                          : "bg-transparent text-[#5A5651] hover:text-[#1C1916]"
                      }`}
                    >
                      Government ID Document
                    </button>
                    <button
                      onClick={() => setDossierTab("addressDoc")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        dossierTab === "addressDoc"
                          ? "bg-[#0A6033] text-white"
                          : "bg-transparent text-[#5A5651] hover:text-[#1C1916]"
                      }`}
                    >
                      Proof of Address
                    </button>
                  </div>

                  {/* External View Link */}
                  {dossierTab === "idDoc" && selectedKyc.idDocumentUrl && (
                    <a
                      href={selectedKyc.idDocumentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
                    >
                      <span>Open Full Doc</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {dossierTab === "addressDoc" && selectedKyc.proofOfAddressUrl && (
                    <a
                      href={selectedKyc.proofOfAddressUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#0A6033] hover:underline flex items-center gap-1"
                    >
                      <span>Open Full Doc</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Document Display Canvas */}
                <div className="border border-[#E8E4DC] rounded-xl overflow-hidden bg-[#FAF9F5] min-h-[260px] flex items-center justify-center relative p-4">
                  {dossierTab === "idDoc" ? (
                    selectedKyc.idDocumentUrl ? (
                      <div className="text-center space-y-3 max-w-full">
                        <img
                          src={selectedKyc.idDocumentUrl}
                          alt="Primary Identification Document"
                          className="max-h-[340px] max-w-full object-contain mx-auto rounded-lg shadow-sm border border-[#E8E4DC]"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = "none";
                          }}
                        />
                        <div className="text-xs text-[#5A5651]">
                          Document preview rendered. If unreadable, use &quot;Open Full Doc&quot; above.
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-xs text-[#9B9490] space-y-2">
                        <FileText className="w-8 h-8 mx-auto opacity-50" />
                        <span>No primary ID document file attached to this submission.</span>
                      </div>
                    )
                  ) : selectedKyc.proofOfAddressUrl ? (
                    <div className="text-center space-y-3 max-w-full">
                      <img
                        src={selectedKyc.proofOfAddressUrl}
                        alt="Proof of Address Document"
                        className="max-h-[340px] max-w-full object-contain mx-auto rounded-lg shadow-sm border border-[#E8E4DC]"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                      <div className="text-xs text-[#5A5651]">
                        Proof of address preview rendered.
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-xs text-[#9B9490] space-y-2">
                      <FileText className="w-8 h-8 mx-auto opacity-50" />
                      <span>No proof of address document file attached to this submission.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Review History / Rejection Details */}
              {selectedKyc.reviewedAt && (
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1">
                  <div className="font-semibold text-amber-900 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-amber-700" />
                    <span>Prior Review Record</span>
                  </div>
                  <p className="text-amber-800">
                    Reviewed on {formatDate(selectedKyc.reviewedAt)} by{" "}
                    <strong>
                      {selectedKyc.reviewer
                        ? `${selectedKyc.reviewer.firstName} ${selectedKyc.reviewer.lastName}`
                        : "Administrator"}
                    </strong>
                  </p>
                  {selectedKyc.rejectionReason && (
                    <p className="text-red-700 font-medium">
                      Reason recorded: &ldquo;{selectedKyc.rejectionReason}&rdquo;
                    </p>
                  )}
                </div>
              )}

              {/* Rejection Form Input */}
              {showRejectForm && (
                <div className="space-y-2 p-4 rounded-xl bg-red-50/50 border border-red-200">
                  <label className="text-xs font-bold text-red-900 block">
                    Statutory Reason for Rejection (Required)
                  </label>
                  <p className="text-[11px] text-red-700">
                    Specify reasons such as document expiration, unreadable photocopy, or name mismatch.
                  </p>
                  <textarea
                    rows={3}
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="e.g. Identity document expired in 2024; please provide a valid National Identification Slip or Current Passport."
                    className="w-full text-xs p-3 rounded-lg border border-red-300 focus:outline-none focus:ring-1 focus:ring-red-500 bg-white"
                  />
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowRejectForm(false)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleReject}
                      disabled={isSubmittingReview || !rejectionReason.trim()}
                      className="px-4 py-1.5 rounded-lg text-xs font-bold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      {isSubmittingReview ? "Submitting..." : "Confirm & Send Rejection"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 bg-[#FAF9F5] border-t border-[#E8E4DC] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCloseDossier}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5A5651] hover:text-[#1C1916] hover:bg-gray-100 transition-colors"
              >
                Close Dossier
              </button>

              <div className="flex items-center gap-2">
                {!showRejectForm && (
                  <button
                    type="button"
                    onClick={() => setShowRejectForm(true)}
                    disabled={isSubmittingReview}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 transition-all active:scale-95 disabled:opacity-50"
                  >
                    <XCircle className="w-3.5 h-3.5 inline mr-1" />
                    <span>Reject Submission</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleApprove}
                  disabled={isSubmittingReview}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isSubmittingReview ? "Processing..." : "Approve & Certify Verification"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

