"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Receipt,
  CreditCard,
  Building2,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Search,
  Filter,
  RefreshCw,
  ExternalLink,
  Printer,
  Copy,
  Check,
  X,
  FileCheck,
  ArrowUpRight,
  Landmark,
  UserCheck,
} from "lucide-react";
import {
  useCustomerTransactions,
  TransactionFilterTab,
} from "@/hooks/useCustomerTransactions";
import { useAuthSession } from "@/hooks/useAuthSession";
import { CustomSelect, CustomSelectOption } from "@/components/ui/CustomSelect";
import { CustomerTransactionRecord } from "@/types/customer";

const TYPE_OPTIONS: CustomSelectOption[] = [
  { value: "ALL", label: "All Settlement Categories" },
  { value: "PROPERTY_PURCHASE", label: "Outright Property Purchase" },
  { value: "PROPERTY_BOOKING", label: "Plot Reservation & Escrow Deposit" },
  { value: "PROPERTY_RENTAL", label: "Commercial / Residential Lease" },
  { value: "SERVICE_PAYMENT", label: "Advisory & Conveyancing Services" },
  { value: "OTHER", label: "Other Capital Settlements" },
];

export default function CustomerTransactionsPage() {
  const { user } = useAuthSession();
  const {
    transactions,
    totalCount,
    summary,
    isLoading,
    isFetching,
    refetch,
    page,
    setPage,
    statusFilter,
    setStatusFilter,
    typeFilter,
    setTypeFilter,
    searchQuery,
    setSearchQuery,
    selectedTransaction,
    openReceipt,
    closeReceipt,
    handlePrintReceipt,
    formatCurrency,
  } = useCustomerTransactions();

  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  const handleCopyReference = (ref: string) => {
    navigator.clipboard.writeText(ref);
    setCopiedRef(ref);
    setTimeout(() => setCopiedRef(null), 2500);
  };

  // Keyboard accessibility: Escape closes receipt modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedTransaction) {
        closeReceipt();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedTransaction, closeReceipt]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "SUCCESSFUL":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-green/10 text-green border border-green/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
            Settled & Confirmed
          </span>
        );
      case "PROCESSING":
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-gold/15 text-gold-darker border border-gold/30">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Escrow Pending
          </span>
        );
      case "FAILED":
      case "CANCELLED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            Failed / Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-surface text-text-secondary border border-border-light">
            {status}
          </span>
        );
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "PROPERTY_PURCHASE":
        return "Property Purchase";
      case "PROPERTY_BOOKING":
        return "Reservation Deposit";
      case "PROPERTY_RENTAL":
        return "Lease Settlement";
      case "SERVICE_PAYMENT":
        return "Advisory Service";
      default:
        return type.replace(/_/g, " ");
    }
  };

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. PAGE HEADER                                           */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <Receipt className="w-4 h-4 text-gold" />
            <span>Financial Ledger & Capital Escrow Audit</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-text-primary mt-1">
            Transactions & Payment Receipts
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Audit verified reservation deposits, property acquisition installments, and download official institutional tax receipts backed by banking partners.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="p-2.5 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary transition-colors cursor-pointer"
            title="Refresh transactions ledger"
          >
            <RefreshCw
              className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
            />
          </button>

          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors cursor-pointer shadow-xs"
          >
            <span>Explore Properties</span>
            <ArrowUpRight className="w-4 h-4 text-gold" />
          </Link>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. EXECUTIVE TELEMETRY KPI CARDS                         */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Capital Settled */}
        <div className="bg-white border border-border-light rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Settled Capital
            </span>
            <div className="w-8 h-8 rounded-xl bg-green/10 flex items-center justify-center text-green">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-serif-display text-2xl text-text-primary font-bold">
              {formatCurrency(summary.totalSuccessfulVolume)}
            </div>
            <p className="text-[11px] text-text-secondary mt-0.5">
              Total cleared institutional funds
            </p>
          </div>
        </div>

        {/* Metric 2: Completed Settlements */}
        <div className="bg-white border border-border-light rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Cleared Settlements
            </span>
            <div className="w-8 h-8 rounded-xl bg-gold/15 flex items-center justify-center text-gold">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-serif-display text-2xl text-text-primary font-bold">
              {summary.successfulCount}
            </div>
            <p className="text-[11px] text-text-secondary mt-0.5">
              Confirmed acquisition transactions
            </p>
          </div>
        </div>

        {/* Metric 3: Pending Escrow Clearance */}
        <div className="bg-white border border-border-light rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Escrow in Clearance
            </span>
            <div className="w-8 h-8 rounded-xl bg-surface flex items-center justify-center text-gold">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-serif-display text-2xl text-text-primary font-bold">
              {summary.pendingCount}
            </div>
            <p className="text-[11px] text-text-secondary mt-0.5">
              Bank wire or payment confirmation
            </p>
          </div>
        </div>

        {/* Metric 4: Receipts Available */}
        <div className="bg-white border border-border-light rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
              Official Receipts
            </span>
            <div className="w-8 h-8 rounded-xl bg-green/10 flex items-center justify-center text-green">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="font-serif-display text-2xl text-text-primary font-bold">
              {summary.successfulCount} Ready
            </div>
            <p className="text-[11px] text-text-secondary mt-0.5">
              Statutory verification documentation
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. FILTERS & SEARCH CONTROLS                             */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-4 shadow-xs space-y-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-light/60 pb-3">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(
              [
                { id: "ALL", label: "All Records" },
                { id: "SUCCESSFUL", label: "Settled" },
                { id: "PENDING", label: "Pending Escrow" },
                { id: "FAILED", label: "Cancelled / Failed" },
              ] as { id: TransactionFilterTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setStatusFilter(tab.id);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === tab.id
                    ? "bg-green text-white shadow-xs"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-text-muted">
            Total ledger entries: <strong>{totalCount}</strong>
          </span>
        </div>

        {/* Search & Category Filter */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-8 relative">
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by reference (e.g. TX-), property title, corridor or consultant..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border-light bg-surface text-xs text-text-primary focus:outline-none focus:border-green"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="sm:col-span-4">
            <CustomSelect
              value={typeFilter}
              onChange={(val) => {
                setTypeFilter(val);
                setPage(1);
              }}
              options={TYPE_OPTIONS}
              compact
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 4. TRANSACTIONS LEDGER TABLE                             */}
      {/* ======================================================== */}
      {isLoading ? (
        <div className="bg-white border border-border-light rounded-2xl p-8 space-y-4 shadow-xs">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-16 rounded-xl bg-surface animate-pulse"
            />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="bg-white border border-border-light rounded-2xl p-12 text-center shadow-xs space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-surface border border-border-light flex items-center justify-center mx-auto text-green">
            <Receipt className="w-6 h-6 text-gold" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif-display text-xl text-text-primary">
              No Transaction Records Found
            </h3>
            <p className="text-xs text-text-secondary max-w-md mx-auto">
              {searchQuery || statusFilter !== "ALL" || typeFilter !== "ALL"
                ? "No settlement records matched your current query or filter parameters. Try clearing your filters."
                : "You do not have any property reservation deposits or capital transaction records in the ledger yet. Payments made toward verified properties or off-plan milestones will appear here with printable receipts."}
            </p>
          </div>
          {(searchQuery || statusFilter !== "ALL" || typeFilter !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("ALL");
                setTypeFilter("ALL");
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light cursor-pointer shadow-xs"
            >
              Clear All Filters
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white border border-border-light rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-surface border-b border-border-light text-[10px] font-bold uppercase tracking-wider text-text-muted">
                  <th className="py-3 px-4">Transaction Ref</th>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4 min-w-[240px]">Property / Asset</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-right">Settled Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light text-xs">
                {transactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-surface/50 transition-colors group"
                  >
                    {/* Reference */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-text-primary">
                        <span>{tx.transactionReference}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyReference(tx.transactionReference)}
                          className="text-text-muted hover:text-green transition-colors cursor-pointer"
                          title="Copy reference code"
                        >
                          {copiedRef === tx.transactionReference ? (
                            <Check className="w-3.5 h-3.5 text-green" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-text-secondary whitespace-nowrap">
                      <div>
                        {new Date(tx.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                      <span className="text-[10px] text-text-muted">
                        {new Date(tx.createdAt).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </td>

                    {/* Property */}
                    <td className="py-3.5 px-4">
                      {tx.property ? (
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-green shrink-0">
                            {tx.property.primaryMedia?.url ? (
                              <Image
                                src={tx.property.primaryMedia.url}
                                alt={tx.property.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gold/40">
                                <Building2 className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="font-mono text-[9px] text-text-muted uppercase tracking-wider block">
                              {tx.property.propertyCode}
                            </span>
                            <span className="font-serif-display font-semibold text-text-primary truncate block max-w-[200px]">
                              {tx.property.title}
                            </span>
                            <span className="text-[10px] text-text-secondary flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-gold" />
                              {tx.property.city}, {tx.property.state}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-text-muted italic">
                          General Real Estate Escrow
                        </span>
                      )}
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-surface border border-border-light text-[10px] font-semibold text-text-primary uppercase tracking-wide">
                        {getTypeLabel(tx.type)}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 text-right">
                      <strong className="font-mono text-sm font-bold text-green">
                        {formatCurrency(tx.amount, tx.currency)}
                      </strong>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {getStatusBadge(tx.status)}
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => openReceipt(tx)}
                        className="p-2 rounded-xl border border-border-light bg-surface hover:bg-gold/15 hover:border-gold/40 text-text-secondary hover:text-green transition-colors cursor-pointer"
                        title="View Official Receipt Dossier"
                      >
                        <FileCheck className="w-4 h-4 text-gold" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. OFFICIAL TRANSACTION & PAYMENT RECEIPT MODAL          */}
      {/* ======================================================== */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-border-light max-w-xl w-full overflow-hidden shadow-2xl my-8">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-green text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-gold" />
                <h3 className="font-serif-display text-lg">
                  Official Capital Settlement Receipt
                </h3>
              </div>
              <button
                onClick={closeReceipt}
                className="text-white/75 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Printable Receipt Canvas */}
            <div id="nimi-kings-receipt" className="p-6 sm:p-8 space-y-6">
              {/* Receipt Header Banner */}
              <div className="flex items-start justify-between border-b border-border-light pb-4">
                <div>
                  <h2 className="font-serif-display text-xl font-bold text-green">
                    NIMI KINGS LUXURY REAL ESTATE
                  </h2>
                  <p className="text-[10px] text-text-muted uppercase tracking-wider font-semibold">
                    RC No: 1849204 • FCDA / Statutory Regulatory Registration
                  </p>
                  <p className="text-[10px] text-text-secondary mt-0.5">
                    Plot 1042, Maitama Diplomatic Corridor, Abuja FCT, Nigeria
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-text-muted block">
                    TRANSACTION RECEIPT
                  </span>
                  <strong className="text-xs font-mono font-bold text-text-primary block">
                    {selectedTransaction.transactionReference}
                  </strong>
                  <span className="text-[10px] text-text-secondary block mt-0.5">
                    {new Date(selectedTransaction.createdAt).toLocaleDateString(
                      "en-GB",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>
              </div>

              {/* Status Pill */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface border border-border-light">
                <span className="text-xs text-text-secondary">
                  Settlement Verification State:
                </span>
                <div>{getStatusBadge(selectedTransaction.status)}</div>
              </div>

              {/* Particulars Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-text-muted block">
                    Investor / Depositor
                  </span>
                  <strong className="text-text-primary block mt-0.5">
                    {user
                      ? `${user.firstName} ${user.lastName}`.trim()
                      : "Verified Nimi Kings Client"}
                  </strong>
                  <span className="text-[11px] text-text-secondary block">
                    {user?.email}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-text-muted block">
                    Transaction Class
                  </span>
                  <strong className="text-text-primary block mt-0.5">
                    {getTypeLabel(selectedTransaction.type)}
                  </strong>
                  <span className="text-[11px] text-green font-semibold block">
                    Secured via Institutional Escrow
                  </span>
                </div>
              </div>

              {/* Property Details If Linked */}
              {selectedTransaction.property && (
                <div className="p-4 rounded-xl bg-surface border border-border-light space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-gold-darker block">
                    Target Property & Cadastral Parcel
                  </span>
                  <h4 className="font-serif-display text-sm font-bold text-text-primary">
                    {selectedTransaction.property.title}
                  </h4>
                  <p className="text-xs text-text-secondary flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>
                      {selectedTransaction.property.address
                        ? `${selectedTransaction.property.address}, `
                        : ""}
                      {selectedTransaction.property.city},{" "}
                      {selectedTransaction.property.state}
                    </span>
                  </p>
                  <span className="inline-block text-[10px] font-mono text-text-muted mt-1">
                    Cadastral Code: {selectedTransaction.property.propertyCode}
                  </span>
                </div>
              )}

              {/* Financial Ledger Breakdown */}
              <div className="border border-border-light rounded-xl overflow-hidden">
                <div className="bg-surface px-4 py-2 border-b border-border-light flex items-center justify-between text-[11px] font-bold uppercase text-text-muted">
                  <span>Ledger Item</span>
                  <span>Amount ({selectedTransaction.currency})</span>
                </div>
                <div className="p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-text-secondary">
                      Settlement Capital Allocation:
                    </span>
                    <strong className="text-text-primary font-mono">
                      {formatCurrency(
                        selectedTransaction.amount,
                        selectedTransaction.currency
                      )}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-text-muted">
                    <span>Statutory Escrow Processing Fee:</span>
                    <span className="font-mono">₦0.00 (Waived)</span>
                  </div>
                  <div className="flex items-center justify-between text-text-muted">
                    <span>Statutory Deed Stamp Duty:</span>
                    <span className="font-mono">₦0.00 (Inclusive)</span>
                  </div>
                  <div className="pt-2 border-t border-border-light flex items-center justify-between text-sm">
                    <strong className="text-text-primary">
                      Total Cleared Volume:
                    </strong>
                    <strong className="font-mono font-bold text-base text-green">
                      {formatCurrency(
                        selectedTransaction.amount,
                        selectedTransaction.currency
                      )}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Payment Gateway Details */}
              {selectedTransaction.payments.length > 0 && (
                <div className="text-[11px] text-text-muted border-t border-border-light/60 pt-3 flex items-center justify-between">
                  <span>
                    Gateway:{" "}
                    <strong className="text-text-primary uppercase">
                      {selectedTransaction.payments[0].provider}
                    </strong>{" "}
                    • Ref:{" "}
                    <span className="font-mono text-text-secondary">
                      {selectedTransaction.payments[0].providerReference}
                    </span>
                  </span>
                  <span>
                    Method:{" "}
                    <strong className="text-text-primary uppercase">
                      {selectedTransaction.payments[0].paymentMethod || "Bank Transfer"}
                    </strong>
                  </span>
                </div>
              )}

              {/* Statutory Legal Disclaimer */}
              <p className="text-[10px] text-text-muted leading-relaxed italic border-t border-border-light/60 pt-3">
                This digital receipt is generated pursuant to the Nigerian Land Use Act of 1978 and verifies formal capital settlement into Nimi Kings escrow custody. Retain this document for Deed of Assignment execution.
              </p>
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 bg-surface border-t border-border-light flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handlePrintReceipt}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white border border-border-light hover:border-gold text-text-primary transition-colors cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5 text-gold" />
                <span>Print Official Receipt</span>
              </button>
              <button
                type="button"
                onClick={closeReceipt}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-green text-white hover:bg-green-light transition-colors cursor-pointer shadow-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
