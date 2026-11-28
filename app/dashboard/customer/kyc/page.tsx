"use client";

import React from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  Lock,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
  Loader2,
} from "lucide-react";
import { useCustomerKyc } from "@/hooks/useCustomerKyc";
import { IdDocumentType } from "@/types/customer";
import { FileUpload } from "@/components/ui/FileUpload";
import { CustomSelect, CustomSelectOption } from "@/components/ui/CustomSelect";

const DOCUMENT_TYPE_OPTIONS: CustomSelectOption[] = [
  {
    value: "NIN",
    label: "National Identity Number (NIN / Slip)",
    badge: "NIMC",
  },
  {
    value: "INTERNATIONAL_PASSPORT",
    label: "International Passport",
    badge: "NIS",
  },
  {
    value: "DRIVERS_LICENSE",
    label: "Federal Driver's License",
    badge: "FRSC",
  },
  {
    value: "VOTERS_CARD",
    label: "Permanent Voter's Card (PVC)",
    badge: "INEC",
  },
];

export default function CustomerKycPage() {
  const {
    kycStatus,
    kycData,
    isLoading,
    isVerified,
    isPending,
    isLocked,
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
            In accordance with Nigerian real estate regulatory standards and
            FCDA/State land registry protocols, Nimi Kings verifies the identity
            of all prospective title holders prior to Deed of Assignment
            execution.
          </p>
        </div>

        {/* Status Card */}
        <div className="lg:w-72 rounded-2xl bg-green-mid/90 border border-white/15 p-5 space-y-2 shrink-0">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold block">
            Current Compliance Status
          </span>
          {isLoading ? (
            <div className="flex items-center gap-2.5 py-1 text-white">
              <Loader2 className="w-5 h-5 animate-spin text-gold" />
              <span className="text-xs font-semibold text-white/90">
                Checking compliance status...
              </span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                {isVerified ? (
                  <ShieldCheck className="w-6 h-6 text-gold" />
                ) : isPending ? (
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
                  {new Date(kycData.kycSubmittedAt).toLocaleDateString(
                    "en-GB",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </p>
              )}
            </>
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
          <button
            onClick={clearFeedback}
            className="p-1 hover:bg-black/5 rounded cursor-pointer"
          >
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
          {isLoading ? (
            /* Dedicated Loading State: Avoids flashing default data */
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-green/10 border border-green/20 flex items-center justify-center text-green shadow-xs">
                <Loader2 className="w-6 h-6 animate-spin text-gold" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif-display text-base text-text-primary">
                  Retrieving KYC Credentials
                </h3>
                <p className="text-xs text-text-secondary max-w-sm">
                  Connecting to land compliance records and checking document
                  verification status...
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Form Card Header */}
              <div className="border-b border-bg-elevated pb-4 mb-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-serif-display text-xl text-text-primary">
                    {isVerified
                      ? "Certified Legal Identification"
                      : isPending
                      ? "KYC Dossier Under Review"
                      : kycStatus === "REJECTED"
                      ? "Update & Re-Submit KYC Credentials"
                      : "Submit Government-Issued Identification"}
                  </h2>
                  {isLocked && (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        isVerified
                          ? "bg-green/10 text-green border border-green/20"
                          : "bg-amber-100 text-amber-800 border border-amber-300"
                      }`}
                    >
                      <Lock className="w-3 h-3" />
                      <span>
                        {isVerified ? "Certified & Locked" : "Locked for Review"}
                      </span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary mt-1">
                  {isVerified
                    ? "Your government identification credentials have been authenticated for official land title and Deed of Assignment execution."
                    : isPending
                    ? "Your submitted credentials are currently undergoing compliance due diligence. Document modifications are temporarily disabled."
                    : "Provide your official identification details and document uploads for statutory compliance verification."}
                </p>
              </div>

              {/* Informational Status Callouts for Locked Records */}
              {isVerified && (
                <div className="mb-5 p-4 rounded-xl bg-green/10 border border-green/20 text-green flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-xs">
                    <span className="font-bold block">
                      Verified Legal Investor
                    </span>
                    <p className="text-text-secondary leading-relaxed">
                      Your government identity credentials and residential proof
                      have been officially certified. Credentials are locked to
                      preserve legal conveyance audit trails.
                    </p>
                  </div>
                </div>
              )}

              {isPending && (
                <div className="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-xs">
                    <span className="font-bold block">
                      Verification In Progress
                    </span>
                    <p className="text-amber-800 leading-relaxed">
                      Your identity dossier was submitted
                      {kycData?.kycSubmittedAt
                        ? ` on ${new Date(
                            kycData.kycSubmittedAt
                          ).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}`
                        : ""}{" "}
                      and is currently being reviewed by our Compliance Desk.
                      Changes are locked while verification is ongoing.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmitKyc} className="space-y-5">
                {/* 1. Custom Select for Document Type */}
                <CustomSelect
                  id="kyc-document-type"
                  label="Select Government Identity Document Type *"
                  value={idType}
                  onChange={(val) => setIdType(val as IdDocumentType)}
                  options={DOCUMENT_TYPE_OPTIONS}
                  placeholder="Select official document type..."
                  disabled={isLocked}
                />

                {/* 2. Official ID Number */}
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    Official Identification Number *
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isLocked}
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder="Enter your 11-digit NIN or Document Number"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green disabled:opacity-60 disabled:cursor-not-allowed font-mono"
                  />
                </div>

                {/* 3. Identity Document Scan */}
                <FileUpload
                  label="Government Identity Document Scan / Slip"
                  description={
                    isLocked
                      ? "Official identification scan on record."
                      : "Upload a clear front scan of your selected government identity document (PDF, PNG, JPG, or WebP)."
                  }
                  required
                  disabled={isLocked}
                  value={idDocumentUrl}
                  onChange={setIdDocumentUrl}
                  folder="nimi_kings/kyc"
                  allowedExtensions={[
                    ".pdf",
                    ".jpg",
                    ".jpeg",
                    ".png",
                    ".webp",
                  ]}
                  maxSizeBytes={10 * 1024 * 1024}
                />

                {/* 4. Proof of Address */}
                <FileUpload
                  label="Proof of Residential Address / Utility Bill (Optional)"
                  description={
                    isLocked
                      ? "Proof of residential address on record."
                      : "Upload an official utility bill (electricity, water, or waste) or bank statement dated within the last 3 months."
                  }
                  disabled={isLocked}
                  value={proofOfAddressUrl}
                  onChange={setProofOfAddressUrl}
                  folder="nimi_kings/kyc"
                  allowedExtensions={[
                    ".pdf",
                    ".jpg",
                    ".jpeg",
                    ".png",
                    ".webp",
                  ]}
                  maxSizeBytes={10 * 1024 * 1024}
                />

                {/* 5. Submit Button or Locked Indicator */}
                {isLocked ? (
                  <div className="pt-2">
                    <div
                      className={`py-3.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold ${
                        isVerified
                          ? "bg-green/10 border-green/20 text-green"
                          : "bg-amber-50 border-amber-200 text-amber-800"
                      }`}
                    >
                      {isVerified ? (
                        <>
                          <ShieldCheck className="w-4 h-4 text-gold" />
                          <span>
                            Identity Authenticated & Fully Certified
                          </span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-4 h-4 text-amber-600" />
                          <span>
                            Dossier Submitted — Compliance Review In Progress
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting
                        ? "Submitting to Compliance Desk..."
                        : kycStatus === "REJECTED"
                        ? "Update & Re-Submit KYC Credentials"
                        : "Submit KYC for Compliance Review"}
                    </button>
                  </div>
                )}
              </form>
            </>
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
                  Unlock unredacted survey plans, FCDA Right of Occupancy
                  (R-of-O), and Certificate of Occupancy (C-of-O) archives.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-text-primary">
                    Expedited Deed Preparation:
                  </strong>{" "}
                  Your verified full name and residential address are
                  pre-validated for Contract of Sale and Deed of Assignment
                  drafting.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-text-primary">
                    VIP Corridor Escort:
                  </strong>{" "}
                  Verified private clients receive priority scheduling with
                  senior Nimi Kings field directors.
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
                All submitted KYC records are strictly restricted to authorized
                Nimi Kings Compliance Officers under Nigeria Data Protection
                Regulation (NDPR) guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
