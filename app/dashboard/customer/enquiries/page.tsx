"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Search,
  Plus,
  RefreshCw,
  MessageSquare,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  X,
  Eye,
  Building2,
  Bookmark,
  ShieldCheck,
  FileCheck,
} from "lucide-react";
import {
  useCustomerEnquiries,
  EnquiryFilterTab,
} from "@/hooks/useCustomerEnquiries";
import { EnquiryType } from "@/types/customer";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { CadastralVerificationModal } from "@/components/ui/CadastralVerificationModal";

const ENQUIRY_TYPE_OPTIONS: { value: EnquiryType; label: string; badge?: string }[] = [
  {
    value: "GENERAL_ENQUIRY",
    label: "General Property Enquiry",
    badge: "Advisory",
  },
  {
    value: "PURCHASE_REQUEST",
    label: "Formal Purchase / Acquisition Request",
    badge: "Acquisition",
  },
  {
    value: "VERIFICATION_REQUEST",
    label: "Title & Cadastral Verification Request",
    badge: "Due Diligence",
  },
  {
    value: "INSPECTION_REQUEST",
    label: "Site Inspection & Boundary Visit Request",
    badge: "Field",
  },
  {
    value: "RENTAL_REQUEST",
    label: "Commercial Lease / Rental Request",
    badge: "Lease",
  },
];

export default function CustomerEnquiriesPage() {
  const [isCadastralModalOpen, setIsCadastralModalOpen] = useState(false);

  const {
    enquiries,
    savedProperties,
    selectableProperties,
    counts,
    filterTab,
    setFilterTab,
    searchTerm,
    setSearchTerm,
    selectedEnquiry,
    setSelectedEnquiry,
    verificationData,
    isLoadingVerification,
    isLoading,
    isFetching,
    refetch,
    isNewModalOpen,
    openNewEnquiryModal,
    closeNewEnquiryModal,
    propertyId,
    setPropertyId,
    enquiryType,
    setEnquiryType,
    message,
    setMessage,
    handleCreateEnquiry,
    isCreating,
    handleChatWithAgent,
    isStartingChat,
    actionMessage,
    clearActionMessage,
    modalError,
    clearModalError,
  } = useCustomerEnquiries();

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. PAGE HEADER                                           */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <FileText className="w-4 h-4 text-gold" />
            <span>Deal Desk & Due Diligence</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-text-primary mt-1">
            Property Enquiries & Acquisition Pipeline
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Track your formal property enquiries, title document requests, and commercial price negotiations routed to Nimi Kings field advisors.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2.5 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary transition-colors"
            title="Refresh pipeline"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>

          <button
            onClick={openNewEnquiryModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>Submit New Enquiry</span>
          </button>
        </div>
      </div>

      {/* Action Feedback (Page-Level) */}
      {actionMessage && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs font-medium ${
            actionMessage.type === "success"
              ? "bg-green/10 border-green/25 text-green"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          <div className="flex items-center gap-2">
            {actionMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{actionMessage.text}</span>
          </div>
          <button onClick={clearActionMessage}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. FILTER BAR                                            */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {(
            [
              { key: "ALL", label: `All Dossiers (${counts.all})` },
              { key: "ACTIVE", label: `Active Pipeline (${counts.active})` },
              { key: "RESOLVED", label: `Resolved / Closed (${counts.resolved})` },
            ] as { key: EnquiryFilterTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterTab(tab.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                filterTab === tab.key
                  ? "bg-green text-white"
                  : "bg-surface text-text-secondary hover:text-text-primary hover:bg-bg-elevated"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by property or message..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border-light text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-green"
          />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. ENQUIRIES EXECUTIVE TABLE                             */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="h-64 rounded-2xl bg-white border border-border-light animate-pulse" />
      ) : enquiries.length === 0 ? (
        <div className="bg-white border border-border-light rounded-2xl p-12 text-center shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto mb-4 text-green">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-serif-display text-xl text-text-primary">
            No Property Enquiries Found
          </h3>
          <p className="text-xs text-text-secondary max-w-md mx-auto mt-1.5 mb-6">
            Initiate a property enquiry to request FCDA/State title verification documents, discuss commercial terms, or connect with a dedicated corridor consultant.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={openNewEnquiryModal}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light"
            >
              Submit New Enquiry
            </button>
            <Link
              href="/properties"
              className="px-4 py-2.5 rounded-xl text-xs font-bold border border-border-light bg-surface text-text-primary hover:bg-bg-elevated"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="min-w-[1050px] w-full text-left text-xs">
              <thead className="bg-surface border-b border-border-light text-text-secondary uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-6 min-w-[320px] w-[35%]">
                    Property & Location
                  </th>
                  <th className="py-3.5 px-4 w-36 whitespace-nowrap">Category</th>
                  <th className="py-3.5 px-4 min-w-[200px] w-[25%]">
                    Enquiry Brief
                  </th>
                  <th className="py-3.5 px-4 w-44 whitespace-nowrap">
                    Assigned Consultant
                  </th>
                  <th className="py-3.5 px-4 w-32 whitespace-nowrap">
                    Pipeline Stage
                  </th>
                  <th className="py-3.5 px-4 w-28 whitespace-nowrap">Submitted</th>
                  <th className="py-3.5 px-6 text-right w-24 whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bg-elevated">
                {enquiries.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-surface transition-colors"
                  >
                    <td className="py-4 px-6 min-w-[320px]">
                      <span className="inline-block font-mono text-[10px] font-bold text-green bg-green/10 px-2 py-0.5 rounded mb-1">
                        {item.property?.propertyCode || "NK-PROP"}
                      </span>
                      <div className="font-serif-display text-sm font-semibold text-text-primary leading-snug">
                        {item.property?.title}
                      </div>
                      <div className="text-[11px] text-text-secondary flex items-center gap-1.5 mt-1 leading-relaxed">
                        <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                        <span>
                          {item.property?.address
                            ? `${item.property.address}, `
                            : ""}
                          {item.property?.city}, {item.property?.state}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-surface border border-border-light text-text-secondary whitespace-nowrap">
                        {item.type.replace(/_/g, " ")}
                      </span>
                    </td>

                    <td className="py-4 px-4 max-w-xs">
                      <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                        {item.message}
                      </p>
                    </td>

                    <td className="py-4 px-4">
                      {item.agent ? (
                        <div>
                          <span className="font-bold text-text-primary block">
                            {item.agent.firstName} {item.agent.lastName}
                          </span>
                          <span className="text-[10px] text-text-secondary">
                            {item.agent.email}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-text-muted italic">
                          Desk Routing...
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap ${
                          item.status === "RESOLVED" || item.status === "CLOSED"
                            ? "bg-green/10 text-green"
                            : item.status === "IN_PROGRESS" ||
                              item.status === "ASSIGNED"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-text-secondary whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedEnquiry(item)}
                          className="p-2 rounded-lg border border-border-light bg-surface hover:bg-bg-elevated text-text-primary"
                          title="Inspect Dossier"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {item.agent && (
                          <button
                            onClick={() => handleChatWithAgent(item.agent!.id)}
                            disabled={isStartingChat}
                            className="p-2 rounded-lg bg-green hover:bg-green-light text-gold"
                            title="Message Assigned Consultant"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* SLIDE-OVER DRAWER: ENQUIRY DOSSIER DETAILS               */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedEnquiry && (
          <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
            {/* Animated Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => setSelectedEnquiry(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Animated Slide-Over Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="relative z-10 bg-white w-full max-w-lg h-full shadow-2xl border-l border-border-light flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="p-6 bg-green text-white flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold block">
                      Enquiry Dossier • {selectedEnquiry.property?.propertyCode}
                    </span>
                    <h3 className="font-serif-display text-xl mt-0.5 text-white truncate">
                      {selectedEnquiry.property?.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedEnquiry(null)}
                    className="p-1.5 shrink-0 rounded-lg bg-white/10 text-white/80 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-surface border border-border-light">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-text-secondary block">
                        Pipeline Status
                      </span>
                      <span className="text-sm font-bold text-green">
                        {selectedEnquiry.status.replace("_", " ")}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-text-secondary block">
                        Submitted On
                      </span>
                      <span className="text-xs font-semibold text-text-primary">
                        {new Date(selectedEnquiry.createdAt).toLocaleString(
                          "en-GB"
                        )}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Your Submitted Message
                    </h4>
                    <div className="p-4 rounded-xl bg-surface border border-border-light text-xs text-text-primary leading-relaxed whitespace-pre-wrap">
                      {selectedEnquiry.message}
                    </div>
                  </div>

                  {/* Cadastral Title & Land Registry Status Section */}
                  <div className="p-4 rounded-xl border border-border-light bg-surface space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                        <span>Cadastral Title & Land Registry Status</span>
                      </span>
                      {verificationData?.verificationStatus && (
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            verificationData.verificationStatus === "VERIFIED"
                              ? "bg-green/10 text-green border border-green/20"
                              : "bg-amber-100 text-amber-800 border border-amber-300"
                          }`}
                        >
                          {verificationData.verificationStatus}
                        </span>
                      )}
                    </div>

                    {isLoadingVerification ? (
                      <p className="text-[11px] text-text-muted">
                        Checking verified title registry archives...
                      </p>
                    ) : verificationData ? (
                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-text-secondary">
                            Statutory Due Diligence Risk:
                          </span>
                          <span className="font-bold text-green">
                            {verificationData.riskLevel || "LOW"} RISK
                          </span>
                        </div>
                        {verificationData.verifiedDocuments?.length > 0 && (
                          <div className="pt-2 border-t border-border-light space-y-1">
                            <span className="text-[10px] text-text-muted block font-semibold">
                              Certified Title Instruments on Archive:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {verificationData.verifiedDocuments.map(
                                (doc: any, i: number) => (
                                  <span
                                    key={i}
                                    className="px-2 py-0.5 rounded-md bg-white border border-border-light text-[10px] font-semibold text-text-primary"
                                  >
                                    {doc.type?.replace(/_/g, " ") || doc.documentType?.replace(/_/g, " ")}
                                  </span>
                                )
                              )}
                            </div>
                          </div>
                        )}

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setIsCadastralModalOpen(true)}
                            className="w-full py-2 px-3 rounded-lg bg-white border border-border-light hover:border-gold/50 text-text-primary text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs hover:bg-gold/5 cursor-pointer"
                          >
                            <FileCheck className="w-3.5 h-3.5 text-green" />
                            <span>Inspect Full Cadastral Registry Dossier</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] text-text-muted">
                        No statutory title flags reported for this property.
                      </p>
                    )}
                  </div>

                  {selectedEnquiry.agent && (
                    <div className="p-4 rounded-xl border border-border-light space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green block">
                        Assigned Nimi Kings Consultant
                      </span>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-text-primary">
                            {selectedEnquiry.agent.firstName}{" "}
                            {selectedEnquiry.agent.lastName}
                          </p>
                          <p className="text-xs text-text-secondary">
                            {selectedEnquiry.agent.email}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {selectedEnquiry.agent.phone && (
                            <a
                              href={`tel:${selectedEnquiry.agent.phone}`}
                              className="p-2 rounded-lg border border-border-light text-green hover:bg-surface"
                            >
                              <Phone className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            onClick={() =>
                              handleChatWithAgent(selectedEnquiry.agent!.id)
                            }
                            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light flex items-center gap-1.5"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-gold" />
                            <span>Open Chat</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 border-t border-border-light bg-surface flex justify-end">
                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light transition-colors"
                >
                  Close Dossier
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL: SUBMIT NEW PROPERTY ENQUIRY                       */}
      {/* ======================================================== */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-border-light max-w-md w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold">
                  <Building2 className="w-4 h-4 shrink-0" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif-display text-lg leading-tight text-white">
                    Submit Property Enquiry
                  </h3>
                  <p className="text-[11px] text-white/75 mt-0.5">
                    Route a formal due-diligence or acquisition request to our advisors
                  </p>
                </div>
              </div>
              <button
                onClick={closeNewEnquiryModal}
                className="p-1.5 shrink-0 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateEnquiry}
              className="p-6 space-y-4 overflow-y-auto"
            >
              {/* In-Modal Error Alert */}
              {modalError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start justify-between gap-2.5 text-xs font-medium">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{modalError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearModalError}
                    className="text-red-500 hover:text-red-700 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-text-primary">
                  Select Target Property or Enter Property ID *
                </label>

                {selectableProperties.length > 0 && (
                  <CustomSelect
                    value={
                      selectableProperties.some((p) => p.id === propertyId)
                        ? propertyId
                        : ""
                    }
                    onChange={(val) => {
                      if (val) {
                        setPropertyId(val);
                      }
                    }}
                    placeholder="-- Choose from Saved or Verified Properties --"
                    options={selectableProperties.map((prop) => ({
                      value: prop.id,
                      label: `${prop.isSaved ? "★ " : ""}${prop.title} (${prop.location})`,
                      badge: prop.code,
                    }))}
                  />
                )}

                {savedProperties.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[11px] text-text-secondary flex items-center gap-1">
                      <Bookmark className="w-3 h-3 text-gold" />
                      Saved Portfolio Quick-Select:
                    </span>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {savedProperties.map((prop) => {
                        const isSelected =
                          propertyId === prop.id ||
                          propertyId === prop.propertyCode;
                        return (
                          <button
                            key={prop.id}
                            type="button"
                            onClick={() => setPropertyId(prop.id)}
                            className={`px-3 py-1.5 rounded-xl border text-left text-xs transition-all shrink-0 ${
                              isSelected
                                ? "bg-green text-white border-green shadow-xs"
                                : "bg-surface text-text-primary border-border-light hover:border-green/40"
                            }`}
                          >
                            <span className="block font-bold leading-tight truncate max-w-[180px]">
                              {prop.title}
                            </span>
                            <span
                              className={`block text-[10px] font-mono ${
                                isSelected ? "text-gold-light" : "text-text-muted"
                              }`}
                            >
                              {prop.propertyCode} • {prop.city}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  required
                  value={propertyId}
                  onChange={(e) => setPropertyId(e.target.value)}
                  placeholder="Or paste Property UUID / Code directly"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div>
                <CustomSelect
                  label="Enquiry Classification *"
                  value={enquiryType}
                  onChange={(val) => setEnquiryType(val as EnquiryType)}
                  options={ENQUIRY_TYPE_OPTIONS}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-primary mb-1.5">
                  Detailed Enquiry Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify your acquisition timeline, documentation requirements, or proposed commercial terms..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
                />
              </div>

              <div className="pt-2 border-t border-bg-elevated flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeNewEnquiryModal}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating || !propertyId.trim() || !message.trim()}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light disabled:opacity-50"
                >
                  {isCreating ? "Submitting..." : "Dispatch Enquiry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* CADASTRAL TITLE & LEGAL VERIFICATION DOSSIER MODAL       */}
      {/* ======================================================== */}
      {isCadastralModalOpen && selectedEnquiry?.property && (
        <CadastralVerificationModal
          propertyId={selectedEnquiry.property.id}
          propertyTitle={selectedEnquiry.property.title}
          propertyCode={selectedEnquiry.property.propertyCode}
          propertyLocation={`${selectedEnquiry.property.address}, ${selectedEnquiry.property.city}`}
          onClose={() => setIsCadastralModalOpen(false)}
        />
      )}
    </div>
  );
}
