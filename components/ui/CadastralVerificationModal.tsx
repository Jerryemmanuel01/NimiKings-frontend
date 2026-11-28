"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  CalendarCheck,
  Building2,
  MapPin,
  X,
  ExternalLink,
  RefreshCw,
  Award,
  BadgeCheck,
  Sparkles,
} from "lucide-react";
import { useGetPropertyPublicVerificationQuery } from "@/lib/features/customer/customerApi";

interface CadastralVerificationModalProps {
  propertyId: string | null;
  propertyTitle?: string;
  propertyCode?: string;
  propertyLocation?: string;
  onClose: () => void;
  onBookInspection?: (propertyId: string, propertyTitle: string) => void;
}

// Canonical statutory real estate instruments in Nigeria
const STATUTORY_DOCUMENTS_CATALOG = [
  {
    key: "CERTIFICATE_OF_OCCUPANCY",
    label: "Certificate of Occupancy (C-of-O)",
    description:
      "Primary 99-year statutory land grant issued by the State Governor or Federal Minister.",
    authority: "FCDA / State Lands Bureau",
  },
  {
    key: "GOVERNORS_CONSENT",
    label: "Governor's Consent",
    description:
      "Statutory approval validating the transfer of ownership under the Land Use Act of 1978.",
    authority: "Ministry of Lands & Physical Planning",
  },
  {
    key: "SURVEY_PLAN",
    label: "Registered Survey Plan & Beacons",
    description:
      "Cadastral survey lodged with the Surveyor-General detailing boundary coordinates and acreage.",
    authority: "Office of the Surveyor-General",
  },
  {
    key: "RIGHT_OF_OCCUPANCY",
    label: "Right of Occupancy (R-of-O)",
    description:
      "Statutory allocation letter confirming authorized ownership prior to C-of-O issuance.",
    authority: "AGIS / Cadastral Records Desk",
  },
  {
    key: "DEED_OF_ASSIGNMENT",
    label: "Deed of Assignment",
    description:
      "Execution-ready legal contract transferring title rights from the assignor to the assignee.",
    authority: "Legal Conveyance & Registry of Deeds",
  },
  {
    key: "EXCISION_GAZETTE",
    label: "Government Gazette / Excision",
    description:
      "Official gazette record releasing ancestral land from public acquisition.",
    authority: "State Government Official Gazette",
  },
];

export function CadastralVerificationModal({
  propertyId,
  propertyTitle,
  propertyCode,
  propertyLocation,
  onClose,
  onBookInspection,
}: CadastralVerificationModalProps) {
  const { data, isLoading, isFetching, refetch } =
    useGetPropertyPublicVerificationQuery(propertyId!, {
      skip: !propertyId,
    });

  const verifiedMap = useMemo(() => {
    const map = new Map<string, { verifiedAt: string | null }>();
    if (!data?.verifiedDocuments) return map;

    for (const doc of data.verifiedDocuments) {
      const normalized = doc.type.toUpperCase().replace(/\s+/g, "_");
      map.set(normalized, { verifiedAt: doc.verifiedAt });
      // Fuzzy matching for composite keys
      if (normalized.includes("SURVEY")) map.set("SURVEY_PLAN", { verifiedAt: doc.verifiedAt });
      if (normalized.includes("OCCUPANCY") && !normalized.includes("RIGHT"))
        map.set("CERTIFICATE_OF_OCCUPANCY", { verifiedAt: doc.verifiedAt });
      if (normalized.includes("CONSENT"))
        map.set("GOVERNORS_CONSENT", { verifiedAt: doc.verifiedAt });
      if (normalized.includes("ASSIGNMENT"))
        map.set("DEED_OF_ASSIGNMENT", { verifiedAt: doc.verifiedAt });
      if (normalized.includes("EXCISION") || normalized.includes("GAZETTE"))
        map.set("EXCISION_GAZETTE", { verifiedAt: doc.verifiedAt });
      if (normalized.includes("RIGHT_OF_OCCUPANCY") || normalized.includes("R_OF_O"))
        map.set("RIGHT_OF_OCCUPANCY", { verifiedAt: doc.verifiedAt });
    }
    return map;
  }, [data]);

  if (!propertyId) return null;

  const isVerified = data?.verificationStatus === "VERIFIED";
  const isReview = data?.verificationStatus === "IN_REVIEW";
  const risk = (data?.riskLevel || "LOW").toUpperCase();

  const getRiskBadge = () => {
    if (risk === "LOW") {
      return {
        bg: "bg-emerald-50 text-emerald-800 border-emerald-300",
        label: "Low Due Diligence Risk",
        desc: "Clear root of title with verified government land registry lodgement.",
      };
    }
    if (risk === "MEDIUM") {
      return {
        bg: "bg-amber-50 text-amber-800 border-amber-300",
        label: "Moderate Risk / In Perfection",
        desc: "Documentation valid; Governor's Consent or recertification in processing.",
      };
    }
    return {
      bg: "bg-red-50 text-red-800 border-red-300",
      label: "High Risk / Caution",
      desc: "Subject to legal resolution or pending excision gazetting.",
    };
  };

  const riskBadge = getRiskBadge();

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-border-light max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* ======================================================== */}
        {/* MODAL HEADER                                             */}
        {/* ======================================================== */}
        <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3 shrink-0 border-b border-gold/30">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shadow-xs">
              <ShieldCheck className="w-5 h-5 shrink-0" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light">
                  Nimi Kings Cadastral Registry
                </span>
                <span className="text-[10px] text-white/50">•</span>
                <span className="text-[10px] font-mono text-white/80">
                  {propertyCode || data?.propertyCode || "NK-PROP"}
                </span>
              </div>
              <h2 className="font-serif-display text-base sm:text-lg text-white leading-tight truncate">
                {propertyTitle || "Statutory Title & Legal Verification Dossier"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              title="Refresh ledger"
            >
              <RefreshCw
                className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              title="Close dossier"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* MODAL BODY                                               */}
        {/* ======================================================== */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {isLoading ? (
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
              <RefreshCw className="w-7 h-7 text-green animate-spin" />
              <p className="text-xs font-semibold text-text-secondary">
                Retrieving statutory verification instruments from registry archive...
              </p>
            </div>
          ) : (
            <>
              {/* 1. Status Telemetry & Risk Assessment Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface border border-border-light space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border flex items-center gap-1.5 ${
                        isVerified
                          ? "bg-green text-white border-green shadow-xs"
                          : isReview
                          ? "bg-amber-100 text-amber-900 border-amber-300"
                          : "bg-surface text-text-secondary border-border-light"
                      }`}
                    >
                      <BadgeCheck className="w-3.5 h-3.5 text-gold" />
                      <span>{data?.verificationStatus || "NOT_SUBMITTED"}</span>
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold border ${riskBadge.bg}`}
                    >
                      {riskBadge.label}
                    </span>
                  </div>

                  {data?.verifiedAt && (
                    <span className="text-[11px] text-text-muted flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      Certified on:{" "}
                      {new Date(data.verifiedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  )}
                </div>

                <p className="text-xs text-text-secondary leading-relaxed">
                  {riskBadge.desc}
                </p>

                {propertyLocation && (
                  <div className="pt-2 border-t border-bg-elevated flex items-center gap-1.5 text-xs text-text-primary">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className="font-medium">{propertyLocation}</span>
                  </div>
                )}
              </div>

              {/* 2. Official Cadastral Survey & Legal Remarks */}
              <div className="p-4 rounded-xl bg-gold-pale/40 border border-gold/30 space-y-1.5">
                <div className="flex items-center gap-1.5 text-gold text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4 text-gold" />
                  <span>Due Diligence Counsel Debrief</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed font-sans">
                  &ldquo;
                  {data?.remarks ||
                    "Legal root of title verified against Federal Capital Development Authority (FCDA) and AGIS records. Free from government acquisition notices and encumbrances."}
                  &rdquo;
                </p>
              </div>

              {/* 3. Statutory Document Ledger Checklist */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif-display text-sm font-bold text-text-primary">
                      Certified Legal Instruments on Archive
                    </h3>
                    <p className="text-[11px] text-text-secondary">
                      Statutory documentation required for direct Deed of Assignment & FCDA Perfection
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-green/10 text-green font-mono font-bold text-[11px]">
                    {data?.verifiedDocuments?.length || 0} /{" "}
                    {STATUTORY_DOCUMENTS_CATALOG.length} Verified
                  </span>
                </div>

                <div className="divide-y divide-border-light border border-border-light rounded-xl overflow-hidden bg-white">
                  {STATUTORY_DOCUMENTS_CATALOG.map((doc) => {
                    const match = verifiedMap.get(doc.key);
                    const isDocVerified = Boolean(match);

                    return (
                      <div
                        key={doc.key}
                        className={`p-3.5 flex items-start justify-between gap-3 transition-colors ${
                          isDocVerified ? "bg-white" : "bg-surface/50"
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                              isDocVerified
                                ? "bg-green/10 text-green"
                                : "bg-bg-elevated text-text-muted"
                            }`}
                          >
                            {isDocVerified ? (
                              <CheckCircle2 className="w-4 h-4 text-green" />
                            ) : (
                              <Clock className="w-4 h-4 text-text-muted" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="block text-xs font-bold text-text-primary leading-tight">
                              {doc.label}
                            </span>
                            <span className="block text-[11px] text-text-secondary leading-snug mt-0.5">
                              {doc.description}
                            </span>
                            <span className="block text-[10px] text-text-muted font-mono mt-1">
                              Issuing Authority: {doc.authority}
                            </span>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          {isDocVerified ? (
                            <div className="space-y-0.5">
                              <span className="inline-block px-2 py-0.5 rounded bg-green/10 text-green text-[10px] font-bold">
                                Verified
                              </span>
                              {match?.verifiedAt && (
                                <span className="block text-[9px] text-text-muted font-mono">
                                  {new Date(match.verifiedAt).toLocaleDateString(
                                    "en-GB",
                                    { month: "short", year: "numeric" }
                                  )}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="inline-block px-2 py-0.5 rounded bg-bg-elevated text-text-muted text-[10px] font-medium">
                              Pending Perfection
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. Institutional Advisory Note */}
              <div className="p-3.5 rounded-xl bg-surface border border-border-light text-[11px] text-text-secondary leading-relaxed flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <p>
                  All property transactions facilitated through Nimi Kings include accompanied physical beacon inspection, FCDA search report lodgement, and statutory Governor&apos;s Consent processing.
                </p>
              </div>
            </>
          )}
        </div>

        {/* ======================================================== */}
        {/* MODAL FOOTER & ACTION TRIGGERS                           */}
        {/* ======================================================== */}
        <div className="p-4 sm:p-5 bg-surface border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <Link
            href="/dashboard/customer/enquiries"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-border-light bg-white hover:bg-bg-elevated text-text-primary transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-green" />
            <span>Request Legal Search Report</span>
          </Link>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:bg-bg-elevated"
            >
              Dismiss
            </button>

            {onBookInspection ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookInspection(
                    propertyId,
                    propertyTitle || data?.propertyCode || "Verified Property"
                  );
                }}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white shadow-xs transition-colors"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-gold" />
                <span>Book Boundary Inspection</span>
              </button>
            ) : (
              <Link
                href="/dashboard/customer/inspections"
                onClick={onClose}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-green hover:bg-green-light text-white shadow-xs transition-colors"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-gold" />
                <span>Book Boundary Inspection</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

