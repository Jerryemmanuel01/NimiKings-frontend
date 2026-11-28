"use client";

import { useState, useMemo } from "react";
import { useGetMyTransactionsQuery } from "@/lib/features/customer/customerApi";
import {
  CustomerTransactionRecord,
  TransactionStatusType,
  CustomerTransactionType,
} from "@/types/customer";

export type TransactionFilterTab = "ALL" | "SUCCESSFUL" | "PENDING" | "FAILED";

export function useCustomerTransactions() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<TransactionFilterTab>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal state for official payment receipt / transaction dossier
  const [selectedTransaction, setSelectedTransaction] =
    useState<CustomerTransactionRecord | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetMyTransactionsQuery({
    page,
    limit: 20,
    status: statusFilter === "ALL" ? undefined : statusFilter,
    type: typeFilter === "ALL" ? undefined : typeFilter,
  });

  const rawTransactions = useMemo(() => data?.data || [], [data]);

  // Client-side quick search filter
  const filteredTransactions = useMemo(() => {
    if (!searchQuery.trim()) return rawTransactions;
    const query = searchQuery.toLowerCase().trim();

    return rawTransactions.filter((tx) => {
      const refMatch = tx.transactionReference.toLowerCase().includes(query);
      const titleMatch = tx.property?.title.toLowerCase().includes(query);
      const codeMatch = tx.property?.propertyCode.toLowerCase().includes(query);
      const cityMatch = tx.property?.city.toLowerCase().includes(query);
      const agentMatch = `${tx.agent?.firstName || ""} ${tx.agent?.lastName || ""}`
        .toLowerCase()
        .includes(query);

      return refMatch || titleMatch || codeMatch || cityMatch || agentMatch;
    });
  }, [rawTransactions, searchQuery]);

  const summary = useMemo(
    () => ({
      totalSuccessfulVolume: data?.summary?.totalSuccessfulVolume || 0,
      successfulCount: data?.summary?.successfulCount || 0,
      pendingCount: data?.summary?.pendingCount || 0,
      failedCount: data?.summary?.failedCount || 0,
      currency: data?.summary?.currency || "NGN",
      totalPages: data?.totalPages || 1,
      totalCount: data?.count || 0,
    }),
    [data]
  );

  const formatCurrency = (
    val: number | string | null | undefined,
    currency = "NGN"
  ) => {
    if (val === null || val === undefined) return "₦0";
    const num = typeof val === "string" ? parseFloat(val) : val;
    if (isNaN(num)) return "₦0";
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: currency || "NGN",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const openReceipt = (tx: CustomerTransactionRecord) => {
    setSelectedTransaction(tx);
  };

  const closeReceipt = () => {
    setSelectedTransaction(null);
  };

  const handlePrintReceipt = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return {
    transactions: filteredTransactions,
    rawCount: rawTransactions.length,
    totalCount: summary.totalCount,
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
  };
}

