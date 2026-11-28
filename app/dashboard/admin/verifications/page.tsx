"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  FileText,
  User,
  Plus,
  Trash2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  AlertCircle,
  Building2,
  MapPin,
  Check,
  Award,
  Sparkles,
} from "lucide-react";
import {
  useGetPropertyVerificationsQuery,
  useGetPropertyVerificationDossierQuery,
  useReviewPropertyVerificationMutation,
  useVerifyIndividualDocumentMutation,
  useUploadVerificationDocumentMutation,
  useAssignVerificationOfficerMutation,
} from "@/lib/features/verification/verificationApi";
import { useGetAdminUsersQuery } from "@/lib/features/admin/adminApi";
import {
  PropertyVerificationItem,
  CadastralVerificationStatus,
  CadastralRiskLevel,
  PropertyDocumentType,
} from "@/types/verification";

export default function AdminVerificationsPage() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [riskFilter, setRiskFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  // Selected Property for Dossier Drawer
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // Review Verdict Modal inside Drawer
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<"VERIFIED" | "FLAGGED" | "REJECTED">("VERIFIED");
  const [reviewRisk, setReviewRisk] = useState<CadastralRiskLevel>("LOW");
  const [reviewRemarks, setReviewRemarks] = useState("");

  // Upload Document State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [docType, setDocType] = useState<PropertyDocumentType>("C_OF_O");
  const [docNumber, setDocNumber] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  // Feedback State
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Queries
  const {
    data: verificationsData,
    isLoading,
    isError,
    refetch,
  } = useGetPropertyVerificationsQuery({
    page,
    limit: 10,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
    riskLevel: riskFilter !== "ALL" ? riskFilter : undefined,
    search: search.trim() || undefined,
  });

  const {
    data: dossierData,
    isLoading: isDossierLoading,
    refetch: refetchDossier,
  } = useGetPropertyVerificationDossierQuery(selectedPropertyId!, {
    skip: !selectedPropertyId,
  });

  const { data: officersData } = useGetAdminUsersQuery({
    role: "ADMIN",
    status: "ACTIVE",
  });

  // Mutations
  const [reviewVerification, { isLoading: isReviewing }] =
    useReviewPropertyVerificationMutation();
  const [verifyDoc, { isLoading: isVerifyingDoc }] =
    useVerifyIndividualDocumentMutation();
  const [uploadDoc, { isLoading: isUploadingDoc }] =
    useUploadVerificationDocumentMutation();
  const [assignOfficer, { isLoading: isAssigning }] =
    useAssignVerificationOfficerMutation();

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPropertyId) return;

    try {
      setFeedback(null);
      await reviewVerification({
        propertyId: selectedPropertyId,
        body: {
          status: reviewStatus,
          riskLevel: reviewRisk,
          remarks: reviewRemarks.trim(),
        },
      }).unwrap();

      setFeedback({ type: "success", text: "Legal verification verdict recorded successfully!" });
      setIsReviewOpen(false);
      refetch();
      refetchDossier();
    } catch (err: any) {
      setFeedback({ type: "error", text: err?.data?.message || "Failed to record verdict." });
    }
  };

  const handleDocumentStatus = async (
    docId: string,
    status: "VERIFIED" | "FLAGGED" | "REJECTED"
  ) => {
    if (!selectedPropertyId) return;

    try {
      setFeedback(null);
      await verifyDoc({
        propertyId: selectedPropertyId,
        documentId: docId,
        body: {
          status,
          remarks: `Updated to ${status} by compliance governance desk.`,
        },
      }).unwrap();

      setFeedback({ type: "success", text: `Document marked as ${status}.` });
      refetchDossier();
    } catch (err: any) {
      setFeedback({ type: "error", text: err?.data?.message || "Failed to update document." });
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPropertyId || !fileUrl.trim()) return;

    try {
      setFeedback(null);
      await uploadDoc({
        propertyId: selectedPropertyId,
        body: {
          documentType: docType,
          documentNumber: docNumber.trim() || undefined,
          fileUrl: fileUrl.trim(),
          storageKey: `documents/${selectedPropertyId}/${Date.now()}-${docType}.pdf`,
        },
      }).unwrap();

      setFeedback({ type: "success", text: "Legal title document attached to vault." });
      setIsUploadOpen(false);
      setDocNumber("");
      setFileUrl("");
      refetchDossier();
    } catch (err: any) {
      setFeedback({ type: "error", text: err?.data?.message || "Failed to upload document." });
    }
  };

  const formatDate = (isoString?: string | null) => {
    if (!isoString) return "N/A";
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* ======================================================== */}
      {/* 1. HEADER                                                */}
      {/* ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#8C8275] mb-1">
            <Link href="/dashboard/admin" className="hover:underline">
              Command Console
            </Link>
            <span>/</span>
            <span className="text-[#0A6033] font-semibold">Governance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            Cadastral Due Diligence & Title Clearance Vault
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Oversee land titling authentications, examine survey plans, and assign official cadastral risk ratings.
          </p>
        </div>

        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition self-start sm:self-auto"
        >
          <span>Refresh Vault</span>
        </button>
      </div>

      {/* Global feedback toast */}
      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn ${
            feedback.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-red-50 border border-red-200 text-red-800"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
          <button onClick={() => setFeedback(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. FILTERS & SEARCH TOOLBAR                              */}
      {/* ======================================================== */}
      <div className="bg-white rounded-xl p-4 border border-[#E2D9CC] shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: "All Verifications", value: "ALL" },
              { label: "Pending", value: "PENDING" },
              { label: "In Progress", value: "IN_PROGRESS" },
              { label: "Verified", value: "VERIFIED" },
              { label: "Flagged", value: "FLAGGED" },
              { label: "Rejected", value: "REJECTED" },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setStatusFilter(tab.value);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  statusFilter === tab.value
                    ? "bg-[#0A6033] text-white shadow-sm"
                    : "bg-[#FAF8F5] text-[#5C554B] hover:bg-[#E2D9CC]/50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8275]" />
            <input
              type="text"
              placeholder="Search verification code, parcel..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. VERIFICATIONS TABLE                                   */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-[#E2D9CC]/40 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-red-600 mx-auto" />
          <p className="text-sm font-semibold text-[#1C1916]">Failed to Load Verification Queue</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition"
          >
            Retry Connection
          </button>
        </div>
      ) : verificationsData?.data.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-[#E2D9CC] text-center space-y-3 shadow-sm">
          <ShieldCheck className="w-10 h-10 text-[#8C8275] mx-auto opacity-50" />
          <h3 className="text-base font-serif-display font-bold text-[#1C1916]">
            No Due Diligence Dossiers Found
          </h3>
          <p className="text-xs text-[#8C8275] max-w-sm mx-auto">
            All submitted land assets have been reviewed or no records match your filter criteria.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-[#E2D9CC] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F5] border-b border-[#E2D9CC] text-[#8C8275] uppercase text-[10px] font-bold tracking-wider">
                    <th className="py-3.5 px-4">Verification Code</th>
                    <th className="py-3.5 px-4">Property / Parcel</th>
                    <th className="py-3.5 px-4">Compliance Status</th>
                    <th className="py-3.5 px-4">Assessed Risk</th>
                    <th className="py-3.5 px-4">Assigned Officer</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2D9CC]/60 text-[#1C1916]">
                  {verificationsData?.data.map((item: PropertyVerificationItem) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#FAF8F5]/80 transition group"
                    >
                      {/* Code */}
                      <td className="py-3.5 px-4 font-mono font-bold text-[#0A6033]">
                        {item.verificationCode}
                      </td>

                      {/* Property */}
                      <td className="py-3.5 px-4">
                        <div className="space-y-0.5">
                          <span className="font-serif-display font-bold text-xs text-[#1C1916] line-clamp-1">
                            {item.property.title}
                          </span>
                          <span className="text-[10px] text-[#8C8275] flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#C9A84C]" />
                            <span>{item.property.city}, {item.property.state}</span>
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            item.status === "VERIFIED"
                              ? "bg-emerald-100 text-emerald-800"
                              : item.status === "PENDING"
                              ? "bg-amber-100 text-amber-800"
                              : item.status === "IN_PROGRESS"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      {/* Risk */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            item.riskLevel === "LOW"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : item.riskLevel === "MEDIUM"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-red-50 text-red-700 border border-red-200"
                          }`}
                        >
                          {item.riskLevel} Risk
                        </span>
                      </td>

                      {/* Assigned Officer */}
                      <td className="py-3.5 px-4 text-[#5C554B]">
                        {item.assignedTo ? (
                          <span className="font-semibold text-[#1C1916]">
                            {item.assignedTo.firstName} {item.assignedTo.lastName}
                          </span>
                        ) : (
                          <span className="text-[#8C8275] italic">Unassigned</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => setSelectedPropertyId(item.property.id)}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-sm"
                        >
                          Inspect Dossier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {verificationsData?.meta && verificationsData.meta.totalPages > 1 && (
              <div className="p-4 border-t border-[#E2D9CC] flex items-center justify-between text-xs text-[#5C554B] bg-[#FAF8F5]">
                <span>
                  Page {verificationsData.meta.page} of {verificationsData.meta.totalPages} ({verificationsData.meta.total} dossiers)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    disabled={!verificationsData.meta.hasPreviousPage}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-white transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled={!verificationsData.meta.hasNextPage}
                    onClick={() => setPage((p) => p + 1)}
                    className="p-1.5 rounded border border-[#E2D9CC] disabled:opacity-40 hover:bg-white transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. CADASTRAL DOSSIER & DOCUMENT VAULT DRAWER / MODAL     */}
      {/* ======================================================== */}
      {selectedPropertyId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E2D9CC] p-6 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-[#E2D9CC]">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#0A6033] uppercase">
                  Due Diligence Dossier • {dossierData?.property?.propertyCode}
                </span>
                <h2 className="text-xl font-serif-display font-bold text-[#1C1916]">
                  {dossierData?.property?.title || "Loading Dossier..."}
                </h2>
                <p className="text-xs text-[#5C554B]">
                  {dossierData?.property?.address}, {dossierData?.property?.city}, {dossierData?.property?.state}
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedPropertyId(null);
                  setIsReviewOpen(false);
                  setIsUploadOpen(false);
                }}
                className="p-2 rounded-full hover:bg-[#FAF8F5] text-[#8C8275]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isDossierLoading ? (
              <div className="space-y-4 py-8 animate-pulse">
                <div className="h-24 bg-[#E2D9CC]/40 rounded-xl" />
                <div className="h-40 bg-[#E2D9CC]/30 rounded-xl" />
              </div>
            ) : dossierData ? (
              <div className="space-y-6 text-xs">
                {/* 1. Legal Status Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC]">
                  <div>
                    <span className="text-[10px] font-bold text-[#8C8275] uppercase block">
                      Compliance Verdict
                    </span>
                    <span className="font-bold text-sm text-[#0A6033]">
                      {dossierData.verification?.status || "NOT_SUBMITTED"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#8C8275] uppercase block">
                      Risk Rating
                    </span>
                    <span className="font-bold text-sm text-emerald-700">
                      {dossierData.verification?.riskLevel || "LOW"} Risk
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#8C8275] uppercase block">
                      Documents Attached
                    </span>
                    <span className="font-bold text-sm text-[#1C1916]">
                      {dossierData.documents.length} Files
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#8C8275] uppercase block">
                      Assigned Legal Officer
                    </span>
                    <span className="font-bold text-xs text-[#1C1916]">
                      {dossierData.verification?.assignedTo
                        ? `${dossierData.verification.assignedTo.firstName} ${dossierData.verification.assignedTo.lastName}`
                        : "Unassigned"}
                    </span>
                  </div>
                </div>

                {/* Remarks if any */}
                {dossierData.verification?.remarks && (
                  <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200/60">
                    <span className="font-bold text-blue-900 block mb-0.5">
                      Reviewer Legal Remarks:
                    </span>
                    <p className="text-blue-950 italic">
                      &ldquo;{dossierData.verification.remarks}&rdquo;
                    </p>
                  </div>
                )}

                {/* 2. Uploaded Title Documents Vault */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-display font-bold text-sm text-[#1C1916] flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#0A6033]" />
                      <span>Cadastral Documents & Land Registry Scans</span>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsUploadOpen(!isUploadOpen)}
                      className="px-3 py-1 rounded-lg text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Upload Title Document</span>
                    </button>
                  </div>

                  {/* Upload Document Form */}
                  {isUploadOpen && (
                    <form
                      onSubmit={handleUploadSubmit}
                      className="p-4 rounded-xl border border-[#C9A84C]/40 bg-[#FAF8F5] space-y-3 animate-fadeIn"
                    >
                      <h4 className="font-bold text-[#1C1916]">
                        Attach Legal Document to Vault
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block font-bold mb-1">Document Category</label>
                          <select
                            value={docType}
                            onChange={(e) => setDocType(e.target.value as PropertyDocumentType)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#E2D9CC] bg-white text-xs"
                          >
                            <option value="C_OF_O">Certificate of Occupancy (C of O)</option>
                            <option value="GOVERNORS_CONSENT">Governor&apos;s Consent</option>
                            <option value="GAZETTE">Government Gazette</option>
                            <option value="EXCISION">Excision Record</option>
                            <option value="DEED_OF_ASSIGNMENT">Deed of Assignment</option>
                            <option value="SURVEY_PLAN">Registered Survey Plan</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-bold mb-1">Document / Volume No.</label>
                          <input
                            type="text"
                            placeholder="e.g. AGIS/2026/0491"
                            value={docNumber}
                            onChange={(e) => setDocNumber(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#E2D9CC] text-xs"
                          />
                        </div>
                        <div>
                          <label className="block font-bold mb-1">File Access URL (PDF / Scan)</label>
                          <input
                            type="url"
                            required
                            placeholder="https://..."
                            value={fileUrl}
                            onChange={(e) => setFileUrl(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#E2D9CC] text-xs"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setIsUploadOpen(false)}
                          className="px-3 py-1 rounded-lg border border-[#E2D9CC]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isUploadingDoc}
                          className="px-4 py-1 rounded-lg bg-[#0A6033] text-white font-bold"
                        >
                          {isUploadingDoc ? "Saving..." : "Save to Vault"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Documents List */}
                  {dossierData.documents.length === 0 ? (
                    <p className="text-xs text-[#8C8275] italic bg-[#FAF8F5] p-3 rounded-xl text-center">
                      No title deeds, survey plans, or certificates attached yet.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {dossierData.documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="p-3 rounded-xl border border-[#E2D9CC] bg-white flex items-center justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-[#1C1916]">
                                {doc.documentType.replace(/_/g, " ")}
                              </span>
                              {doc.documentNumber && (
                                <span className="font-mono text-[10px] text-[#8C8275]">
                                  No: {doc.documentNumber}
                                </span>
                              )}
                              <span
                                className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                  doc.status === "VERIFIED"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : doc.status === "FLAGGED"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {doc.status}
                              </span>
                            </div>
                            <a
                              href={doc.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] text-[#0A6033] hover:underline flex items-center gap-1 font-mono"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>View Document Scan</span>
                            </a>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {doc.status !== "VERIFIED" && (
                              <button
                                type="button"
                                onClick={() => handleDocumentStatus(doc.id, "VERIFIED")}
                                className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 transition"
                              >
                                Verify Authentic
                              </button>
                            )}
                            {doc.status !== "FLAGGED" && (
                              <button
                                type="button"
                                onClick={() => handleDocumentStatus(doc.id, "FLAGGED")}
                                className="px-2.5 py-1 rounded bg-red-50 text-red-700 font-bold hover:bg-red-100 transition"
                              >
                                Flag Discrepancy
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Review Verdict Action Section */}
                <div className="p-4 rounded-xl border border-[#C9A84C]/40 bg-[#FAF8F5] space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-[#1C1916]">
                        Final Cadastral Clearance Verdict
                      </h4>
                      <p className="text-[11px] text-[#8C8275]">
                        Issue an official legal clearance stamp and assign a public risk rating.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsReviewOpen(!isReviewOpen)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md"
                    >
                      {isReviewOpen ? "Close Review Form" : "Submit Legal Verdict"}
                    </button>
                  </div>

                  {isReviewOpen && (
                    <form
                      onSubmit={handleReviewSubmit}
                      className="space-y-3 pt-3 border-t border-[#E2D9CC] animate-fadeIn"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold mb-1">Compliance Verdict</label>
                          <select
                            value={reviewStatus}
                            onChange={(e) =>
                              setReviewStatus(
                                e.target.value as "VERIFIED" | "FLAGGED" | "REJECTED"
                              )
                            }
                            className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] bg-white text-xs font-bold"
                          >
                            <option value="VERIFIED">VERIFIED - Title confirmed clear</option>
                            <option value="FLAGGED">FLAGGED - Boundary overlap / registry discrepancy</option>
                            <option value="REJECTED">REJECTED - Counterfeit or disputed title</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-bold mb-1">Assessed Risk Score</label>
                          <select
                            value={reviewRisk}
                            onChange={(e) =>
                              setReviewRisk(e.target.value as CadastralRiskLevel)
                            }
                            className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] bg-white text-xs font-bold"
                          >
                            <option value="LOW">LOW Risk (Highest Institutional Grade)</option>
                            <option value="MEDIUM">MEDIUM Risk (Governor Consent in Progress)</option>
                            <option value="HIGH">HIGH Risk (Guarded / Caveat Emptor)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold mb-1">
                          Official Legal Remarks & Registry Audit Findings <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={reviewRemarks}
                          onChange={(e) => setReviewRemarks(e.target.value)}
                          placeholder="Record land registry volume/page verification, beacon pillar coordinates, surveyor confirmation, and legal endorsement..."
                          className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs"
                        />
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setIsReviewOpen(false)}
                          className="px-4 py-2 rounded-xl text-xs font-bold border border-[#E2D9CC]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isReviewing}
                          className="px-6 py-2 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] shadow-md"
                        >
                          {isReviewing ? "Submitting Verdict..." : "Confirm & Stamp Verdict"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            ) : null}

            <div className="pt-4 border-t border-[#E2D9CC] flex justify-end">
              <button
                onClick={() => setSelectedPropertyId(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
              >
                Close Vault Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

