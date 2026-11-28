"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  User,
  Building2,
  Phone,
  Mail,
  MapPin,
  FileText,
  Star,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
  Save,
  Tag,
  X,
  BadgeCheck,
} from "lucide-react";
import {
  useGetAgentProfileQuery,
  useUpdateAgentProfileMutation,
} from "@/lib/features/agent/agentApi";

const POPULAR_SPECIALTIES = [
  "Corridor Land Acreage",
  "Waterfront Parcels",
  "Commercial Logistics Plots",
  "Residential Off-Plan",
  "Survey & Cadastral Diligence",
  "Mixed-Use Urban Layouts",
  "High-Yield Agricultural Land",
  "Escrow Deal Structuring",
];

export default function AgentProfilePage() {
  const { data: profileData, isLoading, isError, refetch } = useGetAgentProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateAgentProfileMutation();

  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState<number>(5);
  const [officeAddress, setOfficeAddress] = useState("");
  const [bio, setBio] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [newSpecialtyInput, setNewSpecialtyInput] = useState("");

  // Feedback states
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync form when profile data loads
  useEffect(() => {
    if (profileData?.agent) {
      const ag = profileData.agent;
      setFirstName(ag.firstName || "");
      setLastName(ag.lastName || "");
      setPhone(ag.phone || "");
      setAgencyName(ag.agencyName || "NIMI KINGS LTD");
      setLicenseNumber(ag.licenseNumber || "");
      setYearsOfExperience(ag.yearsOfExperience ?? 5);
      setOfficeAddress(ag.officeAddress || "");
      setBio(ag.bio || "");

      if (Array.isArray(ag.specialties)) {
        setSpecialties(ag.specialties);
      } else if (typeof ag.specialties === "string") {
        try {
          const parsed = JSON.parse(ag.specialties);
          setSpecialties(Array.isArray(parsed) ? parsed : [ag.specialties]);
        } catch {
          setSpecialties(
            (ag.specialties as string)
              .split(",")
              .map((s: string) => s.trim())
              .filter(Boolean)
          );
        }
      } else {
        setSpecialties([
          "Corridor Land Acreage",
          "Survey & Cadastral Diligence",
          "Waterfront Parcels",
        ]);
      }
    }
  }, [profileData]);

  const handleAddSpecialty = (item: string) => {
    const trimmed = item.trim();
    if (trimmed && !specialties.includes(trimmed)) {
      setSpecialties([...specialties, trimmed]);
      setNewSpecialtyInput("");
    }
  };

  const handleRemoveSpecialty = (item: string) => {
    setSpecialties(specialties.filter((s) => s !== item));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setActionSuccess(null);

    try {
      await updateProfile({
        firstName,
        lastName,
        phone,
        agencyName,
        licenseNumber,
        yearsOfExperience: Number(yearsOfExperience),
        officeAddress,
        bio,
        specialties,
      }).unwrap();

      setActionSuccess("Broker profile and credentials saved successfully!");
      setTimeout(() => setActionSuccess(null), 5000);
    } catch (err: any) {
      setActionError(
        err?.data?.message || "Failed to update profile. Please check inputs and retry."
      );
    }
  };

  const copyPublicLink = () => {
    if (typeof window === "undefined" || !profileData?.agent?.agentCode) return;
    const url = `${window.location.origin}/agents/${profileData.agent.agentCode}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-44 bg-[#E2D9CC]/40 rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 h-96 bg-[#E2D9CC]/30 rounded-2xl" />
          <div className="lg:col-span-5 h-96 bg-[#E2D9CC]/30 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (isError || !profileData) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-red-200 text-center space-y-4 max-w-xl mx-auto my-12 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
          Unable to Load Broker Accreditation
        </h2>
        <p className="text-xs text-[#5C554B]">
          There was an issue fetching your professional broker credentials. Please retry.
        </p>
        <button
          onClick={() => refetch()}
          className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  const { agent, metrics, verification } = profileData;

  return (
    <div className="space-y-8 pb-12">
      {/* ======================================================== */}
      {/* 1. HEADER                                                */}
      {/* ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#8A6F27] text-xs font-bold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Institutional Accreditation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            Broker Accreditation & Digital Showcase
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Maintain your professional license records, specify corridor competencies, and publish your verified digital business card.
          </p>
        </div>

        <button
          onClick={copyPublicLink}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-white border border-[#E2D9CC] text-[#1C1916] hover:bg-[#FAF8F5] transition shadow-sm self-start sm:self-auto"
        >
          {copiedLink ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700">Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#C9A84C]" />
              <span>Share Digital Business Card</span>
            </>
          )}
        </button>
      </div>

      {/* Notifications / Banners */}
      {actionSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)}>
            <X className="w-4 h-4 text-emerald-600" />
          </button>
        </div>
      )}

      {actionError && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{actionError}</span>
          </div>
          <button onClick={() => setActionError(null)}>
            <X className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. SPLIT VIEW: CONFIG FORM + DIGITAL CARD PREVIEW        */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (7 cols): Configuration Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2D9CC] p-6 shadow-sm space-y-6">
          <div className="pb-4 border-b border-[#E2D9CC]">
            <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
              Professional Credentials & Profile
            </h2>
            <p className="text-xs text-[#8C8275]">
              These credentials are cited on your client inspection reports and public showcase card.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>
            </div>

            {/* Direct Phone */}
            <div>
              <label className="block text-[#1C1916] font-bold mb-1">
                Direct Mobile / WhatsApp Hotline
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 803 123 4567"
                className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
              />
            </div>

            {/* Agency & License */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Agency or Brokerage Name
                </label>
                <input
                  type="text"
                  value={agencyName}
                  onChange={(e) => setAgencyName(e.target.value)}
                  placeholder="NIMI KINGS LTD Prime Advisory"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Broker License Number (REDAN / State)
                </label>
                <input
                  type="text"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  placeholder="REDAN/LAG/2026/0892"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>
            </div>

            {/* Experience & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Years of Experience
                </label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={yearsOfExperience}
                  onChange={(e) => setYearsOfExperience(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Office / Branch Address
                </label>
                <input
                  type="text"
                  value={officeAddress}
                  onChange={(e) => setOfficeAddress(e.target.value)}
                  placeholder="Suite 4B, Admiralty Way, Lekki Phase 1, Lagos"
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>
            </div>

            {/* Specialties Tag Manager */}
            <div className="space-y-2">
              <label className="block text-[#1C1916] font-bold">
                Corridor Competencies & Specialties
              </label>

              {/* Active tags */}
              <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg bg-[#FAF8F5] border border-[#E2D9CC]/80 min-h-[42px]">
                {specialties.length === 0 ? (
                  <span className="text-[#8C8275] italic text-[11px]">
                    No specialties selected. Choose from suggested tags below or type your own.
                  </span>
                ) : (
                  specialties.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0A6033]/10 text-[#0A6033] font-semibold text-[11px]"
                    >
                      <span>{spec}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSpecialty(spec)}
                        className="hover:text-red-600 transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))
                )}
              </div>

              {/* Input for custom tag */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add custom specialization..."
                  value={newSpecialtyInput}
                  onChange={(e) => setNewSpecialtyInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSpecialty(newSpecialtyInput);
                    }
                  }}
                  className="flex-1 px-3 py-1.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
                <button
                  type="button"
                  onClick={() => handleAddSpecialty(newSpecialtyInput)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50"
                >
                  Add
                </button>
              </div>

              {/* Suggested Tags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] text-[#8C8275] font-semibold">Suggested:</span>
                {POPULAR_SPECIALTIES.filter((s) => !specialties.includes(s)).slice(0, 4).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleAddSpecialty(tag)}
                    className="text-[10px] px-2 py-0.5 rounded border border-[#E2D9CC] text-[#5C554B] hover:border-[#0A6033] hover:text-[#0A6033] transition"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Professional Bio */}
            <div>
              <label className="block text-[#1C1916] font-bold mb-1">
                Professional Biography & Advisory Approach
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Highlight your experience navigating Nigerian land titling, C of O verification, Governor's Consent, and investor boundary walkthroughs..."
                className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-[#E2D9CC] flex justify-end">
              <button
                type="submit"
                disabled={isUpdating}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md disabled:opacity-50 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isUpdating ? "Saving Changes..." : "Save Accreditation Profile"}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column (5 cols): Digital Card Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#8C8275] uppercase tracking-wider">
              Live Showcase Preview
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              Interactive Card
            </span>
          </div>

          {/* Digital Business Card */}
          <div className="bg-gradient-to-br from-[#071F11] via-[#0A6033] to-[#071F11] rounded-2xl p-6 text-white shadow-xl border border-[#C9A84C]/40 relative overflow-hidden space-y-5">
            {/* Background luxury watermarks */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-radial from-[#C9A84C]/15 to-transparent pointer-events-none" />

            <div className="flex items-start justify-between relative z-10">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] text-[10px] font-bold uppercase tracking-wider inline-block">
                  Corridor Broker
                </span>
                <h3 className="font-serif-display font-bold text-xl text-white">
                  {firstName || "Broker"} {lastName || "Name"}
                </h3>
                <p className="text-xs text-[#C9A84C] font-mono tracking-wider">
                  {agent.agentCode}
                </p>
              </div>

              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-serif-display font-bold text-lg">
                {(firstName?.charAt(0) || "B") + (lastName?.charAt(0) || "K")}
              </div>
            </div>

            {/* Accreditation details */}
            <div className="space-y-1.5 text-xs text-white/80 relative z-10 pt-2 border-t border-white/10">
              <p className="font-semibold text-white">
                {agencyName || "NIMI KINGS LTD Prime Advisory"}
              </p>
              {licenseNumber && (
                <p className="text-[11px] font-mono text-white/70">
                  License: {licenseNumber}
                </p>
              )}
              {officeAddress && (
                <p className="text-[11px] text-white/70 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-[#C9A84C] shrink-0" />
                  <span>{officeAddress}</span>
                </p>
              )}
            </div>

            {/* Specialties preview pills */}
            <div className="space-y-1.5 relative z-10">
              <p className="text-[10px] uppercase font-bold text-[#C9A84C] tracking-wider">
                Specializations
              </p>
              <div className="flex flex-wrap gap-1">
                {specialties.slice(0, 4).map((spec) => (
                  <span
                    key={spec}
                    className="text-[9px] px-2 py-0.5 rounded bg-white/10 text-white/90 border border-white/10 font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics preview */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center relative z-10">
              <div className="bg-white/5 p-2 rounded-lg">
                <p className="text-[9px] text-white/60 uppercase">Portfolio</p>
                <p className="text-sm font-serif-display font-bold text-white">
                  {metrics.totalAssignedProperties}
                </p>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <p className="text-[9px] text-white/60 uppercase">Visits</p>
                <p className="text-sm font-serif-display font-bold text-[#C9A84C]">
                  {metrics.totalInspectionsConducted}
                </p>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <p className="text-[9px] text-white/60 uppercase">Rating</p>
                <p className="text-sm font-serif-display font-bold text-white flex items-center justify-center gap-0.5">
                  <Star className="w-3 h-3 fill-[#C9A84C] text-[#C9A84C]" />
                  <span>{metrics.averageRating?.toFixed(1) || "5.0"}</span>
                </p>
              </div>
            </div>

            {/* Copy link button */}
            <div className="pt-2 relative z-10">
              <button
                type="button"
                onClick={copyPublicLink}
                className="w-full py-2 rounded-xl text-xs font-bold bg-[#C9A84C] text-[#1C1916] hover:bg-[#d8b75b] transition shadow-md flex items-center justify-center gap-1.5"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied Direct URL</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Showcase Card URL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Verification Dossier Summary */}
          <div className="bg-white rounded-xl border border-[#E2D9CC] p-4 text-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#1C1916]">Broker Compliance Dossier</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                {verification.agentStatus}
              </span>
            </div>
            <p className="text-[#5C554B]">
              Your institutional broker status is verified under NIMI KINGS compliance governance. All client site debriefs are archived for transaction audits.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

