"use client";

import React from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  FileCheck2,
  Lock,
  CheckCircle2,
  AlertCircle,
  X,
  UploadCloud,
  Sparkles,
} from "lucide-react";
import { useCustomerKyc } from "@/hooks/useCustomerKyc";
import { IdDocumentType } from "@/types/customer";

export default function CustomerKycPage() {
  const {
    kycStatus,
    kycData,
    isLoading,
    idType,
    setIdType,
    idNumber,
    setIdNumber,
    idDocumentUrl,
    setIdDocumentUrl,
    proofOfAddressUrl,
    setProofOfAddressUrl,
    handleSubmitKyc,
    isSubmitting,
    feedback,
    clearFeedback,
  } = useCustomerKyc();

  const isVerified = kycStatus === "VERIFIED";

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. COMPLIANCE HEADER BANNER                              */}
      {/* ======================================================== */}
      <div className="bg-green text-white rounded-2xl p-6 sm:p-8 border border-gold/30 shadow-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-light text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Regulatory & Title Compliance</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-white">
            Client Identity & KYC Verification
          </h1>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            In accordance with Nigerian real estate regulatory standards and FCDA/State land registry protocols, Nimi Kings verifies the identity of all prospective title holders prior to Deed of Assignment execution.
          </p>
        </div>

        {/* Status Card */}
        <div className="lg:w-72 rounded-2xl bg-green-mid/90 border border-white/15 p-5 space-y-2 shrink-0">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold block">
            Current Compliance Status
          </span>
          <div className="flex items-center gap-2.5">
            {kycStatus === "VERIFIED" ? (
              <ShieldCheck className="w-6 h-6 text-gold" />
            ) : kycStatus === "PENDING" ? (
              <Clock className="w-6 h-6 text-amber-300" />
            ) : kycStatus === "REJECTED" ? (
              <ShieldAlert className="w-6 h-6 text-red-300" />
            ) : (
              <Sparkles className="w-6 h-6 text-gold" />
            )}
            <span className="font-serif-display text-xl text-white">
              {kycStatus.replace("_", " ")}
            </span>
          </div>
          {kycData?.kycSubmittedAt && (
            <p className="text-[11px] text-white/75">
              Submitted:{" "}
              {new Date(kycData.kycSubmittedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          )}
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs font-medium ${
            feedback.type === "success"
              ? "bg-green/10 border-green/25 text-green"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
          <button onClick={clearFeedback}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {kycStatus === "REJECTED" && kycData?.kycRejectionReason && (
        <div className="p-5 rounded-2xl bg-red-50 border border-red-200 text-red-800 space-y-1">
          <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span>Compliance Review Feedback — Action Required</span>
          </div>
          <p className="text-xs leading-relaxed">
            {kycData.kycRejectionReason}
          </p>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. TWO-COLUMN KYC SUBMISSION & BENEFITS                  */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT (7 Cols): KYC Form */}
        <div className="lg:col-span-7 bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="border-b border-bg-elevated pb-4 mb-6">
            <h2 className="font-serif-display text-xl text-text-primary">
              {isVerified
                ? "Verified Identity Credentials"
                : "Submit Government-Issued Identification"}
            </h2>
            <p className="text-xs text-text-secondary mt-1">
              Provide your official identification details and document URLs for compliance attestation.
            </p>
          </div>

          {isLoading ? (
            <div className="h-64 animate-pulse bg-surface rounded-xl" />
          ) : (
            <form onSubmit={handleSubmitKyc} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-text-primary mb-2">
                  Select Government Identity Document Type *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { key: "NIN", label: "National Identity (NIN)" },
                      {
                        key: "INTERNATIONAL_PASSPORT",
                        label: "International Passport",
                      },
                      { key: "DRIVERS_LICENSE", label: "Driver's License" },
                      { key: "VOTERS_CARD", label: "Permanent Voter's Card" },
                    ] as { key: IdDocumentType; label: string }[]
                  ).map((doc) => (
                    <button
                      key={doc.key}
                      type="button"
                      disabled={isVerified}
                      onClick={() => setIdType(doc.key)}
                      className={`p-3.5 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                        idType === doc.key
                          ? "bg-green text-white border-green"
                          : "bg-surface text-text-secondary border-border-light hover:border-green"
                      } disabled:opacity-70`}
                    >
                      <span>{doc.label}</span>
                      {idType === doc.key && (
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Official Identification Number *
                </label>
                <input
                  type="text"
                  required
                  disabled={isVerified}
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="Enter your 11-digit NIN or Document Number"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Identity Document Scan / Slip URL *
                </label>
                <div className="relative">
                  <UploadCloud className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    required
                    disabled={isVerified}
                    value={idDocumentUrl}
                    onChange={(e) => setIdDocumentUrl(e.target.value)}
                    placeholder="https://storage.nimikingsltd.com/kyc/id-document.pdf"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green disabled:opacity-60"
                  />
                </div>
                <p className="text-[10px] text-text-muted mt-1">
                  Provide the secure document URL of your clear front/data-page scan.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Proof of Address / Utility Bill URL (Optional)
                </label>
                <div className="relative">
                  <FileCheck2 className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    disabled={isVerified}
                    value={proofOfAddressUrl}
                    onChange={(e) => setProofOfAddressUrl(e.target.value)}
                    placeholder="https://storage.nimikingsltd.com/kyc/utility-bill.pdf"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green disabled:opacity-60"
                  />
                </div>
              </div>

              {!isVerified && (
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors shadow-sm disabled:opacity-50"
                  >
                    {isSubmitting
                      ? "Submitting to Compliance Desk..."
                      : kycStatus === "PENDING" || kycStatus === "REJECTED"
                      ? "Update & Re-Submit KYC Credentials"
                      : "Submit KYC for Compliance Review"}
                  </button>
                </div>
              )}
            </form>
          )}
        </div>

        {/* RIGHT (5 Cols): Institutional Privileges & Encryption Notice */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs space-y-4">
            <h3 className="font-serif-display text-lg text-text-primary">
              Why Verify Your Investor Identity?
            </h3>
            <ul className="space-y-3 text-xs text-text-secondary">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-text-primary">
                    Priority Cadastral Dossier Access:
                  </strong>{" "}
                  Unlock unredacted survey plans, FCDA Right of Occupancy (R-of-O), and Certificate of Occupancy (C-of-O) archives.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-text-primary">
                    Expedited Deed Preparation:
                  </strong>{" "}
                  Your verified full name and residential address are pre-validated for Contract of Sale and Deed of Assignment drafting.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-text-primary">
                    VIP Corridor Escort:
                  </strong>{" "}
                  Verified private clients receive priority scheduling with senior Nimi Kings field directors.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-gold-pale border border-gold/40 rounded-2xl p-5 flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#8A6D1F] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <h4 className="font-bold text-text-primary">
                NDPR & Bank-Grade Data Confidentiality
              </h4>
              <p className="text-text-secondary leading-relaxed">
                All submitted KYC records are strictly restricted to authorized Nimi Kings Compliance Officers under Nigeria Data Protection Regulation (NDPR) guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

