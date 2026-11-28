"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  UserPlus,
  ShieldCheck,
  Search,
  Filter,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Key,
  Lock,
  Mail,
  Phone,
  Building2,
  Award,
  MoreVertical,
  X,
  AlertCircle,
  Copy,
  Check,
  UserCheck,
  Shield,
} from "lucide-react";
import {
  useGetAdminUsersQuery,
  useUpdateUserStatusMutation,
  useUpdateUserRolesMutation,
  useCreateStaffUserMutation,
} from "@/lib/features/admin/adminApi";
import { AdminUserItem, UserStatusType } from "@/types/admin";
import { RoleType } from "@/types/auth";
import { CustomSelect } from "@/components/ui/CustomSelect";

const AVAILABLE_ROLES: { value: RoleType; label: string; desc: string }[] = [
  { value: "CUSTOMER", label: "Client / Investor", desc: "Browse properties, book inspections, submit KYC" },
  { value: "AGENT", label: "Licensed Broker", desc: "Manage assigned listings and host buyer inspections" },
  { value: "VERIFICATION_OFFICER", label: "Legal Verification Officer", desc: "Review titles and cadastral survey plans" },
  { value: "ADMIN", label: "System Administrator", desc: "Platform-wide governance and enterprise operations" },
];

export default function AdminUsersPage() {
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(handler);
  }, [search]);

  const { data, isLoading, isFetching, isError, refetch } =
    useGetAdminUsersQuery({
      page,
      limit,
      search: debouncedSearch || undefined,
      role: roleFilter !== "ALL" ? roleFilter : undefined,
      status: statusFilter !== "ALL" ? statusFilter : undefined,
    });

  // Modals state
  const [isProvisionOpen, setIsProvisionOpen] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<AdminUserItem | null>(null);

  // Provision Form State
  const [provRole, setProvRole] = useState<RoleType>("AGENT");
  const [provFirstName, setProvFirstName] = useState<string>("");
  const [provLastName, setProvLastName] = useState<string>("");
  const [provEmail, setProvEmail] = useState<string>("");
  const [provPhone, setProvPhone] = useState<string>("");
  const [provPassword, setProvPassword] = useState<string>("");
  const [provAgencyName, setProvAgencyName] = useState<string>("");
  const [provLicenseNumber, setProvLicenseNumber] = useState<string>("");
  const [provSpecialties, setProvSpecialties] = useState<string>("");
  const [provisionResult, setProvisionResult] = useState<{
    temporaryPassword?: string;
    message: string;
  } | null>(null);

  // Manage User State
  const [editStatus, setEditStatus] = useState<UserStatusType>("ACTIVE");
  const [editStatusReason, setEditStatusReason] = useState<string>("");
  const [editRoles, setEditRoles] = useState<RoleType[]>([]);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [copiedKey, setCopiedKey] = useState<boolean>(false);

  // Mutations
  const [createStaffUser, { isLoading: isCreatingStaff }] =
    useCreateStaffUserMutation();
  const [updateUserStatus, { isLoading: isUpdatingStatus }] =
    useUpdateUserStatusMutation();
  const [updateUserRoles, { isLoading: isUpdatingRoles }] =
    useUpdateUserRolesMutation();

  const handleOpenManageModal = (user: AdminUserItem) => {
    setSelectedUser(user);
    setEditStatus(user.status);
    setEditStatusReason("");
    setEditRoles([...user.roles]);
    setFeedback(null);
  };

  const handleToggleRole = (role: RoleType) => {
    if (editRoles.includes(role)) {
      if (editRoles.length === 1) {
        setFeedback({
          type: "error",
          text: "A user must retain at least one system role.",
        });
        return;
      }
      setEditRoles(editRoles.filter((r) => r !== role));
    } else {
      setEditRoles([...editRoles, role]);
    }
  };

  const handleSaveUserManagement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      setFeedback(null);
      // Status update if changed
      if (editStatus !== selectedUser.status) {
        await updateUserStatus({
          id: selectedUser.id,
          body: {
            status: editStatus,
            reason: editStatusReason.trim() || undefined,
          },
        }).unwrap();
      }

      // Roles update if changed
      const rolesChanged =
        editRoles.length !== selectedUser.roles.length ||
        editRoles.some((r) => !selectedUser.roles.includes(r));

      if (rolesChanged) {
        await updateUserRoles({
          id: selectedUser.id,
          body: { roles: editRoles },
        }).unwrap();
      }

      setFeedback({
        type: "success",
        text: "User profile, status, and system roles updated successfully.",
      });

      setTimeout(() => {
        setSelectedUser(null);
      }, 1400);
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to update user configuration.",
      });
    }
  };

  const handleProvisionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setFeedback(null);
      const res = await createStaffUser({
        firstName: provFirstName.trim(),
        lastName: provLastName.trim(),
        email: provEmail.trim(),
        phone: provPhone.trim() || undefined,
        role: provRole,
        password: provPassword.trim() || undefined,
        agencyName: provAgencyName.trim() || undefined,
        licenseNumber: provLicenseNumber.trim() || undefined,
        specialties: provSpecialties
          ? provSpecialties.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
      }).unwrap();

      setProvisionResult({
        temporaryPassword: res.temporaryPassword,
        message: res.message || "Account successfully provisioned.",
      });

      // Clear fields
      setProvFirstName("");
      setProvLastName("");
      setProvEmail("");
      setProvPhone("");
      setProvPassword("");
      setProvAgencyName("");
      setProvLicenseNumber("");
      setProvSpecialties("");
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to provision user.",
      });
    }
  };

  const handleCopyPassword = (pwd: string) => {
    navigator.clipboard.writeText(pwd);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusBadge = (status: UserStatusType) => {
    switch (status) {
      case "ACTIVE":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-[#0A6033]">
            <CheckCircle2 className="w-3 h-3" />
            <span>Active</span>
          </span>
        );
      case "SUSPENDED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800">
            <AlertTriangle className="w-3 h-3" />
            <span>Suspended</span>
          </span>
        );
      case "DEACTIVATED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-200 text-gray-800">
            <XCircle className="w-3 h-3" />
            <span>Deactivated</span>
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
            <span className="text-[#0A6033] font-semibold">Enterprise Directory</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916]">
            Enterprise User Directory & Staff Provisioning
          </h1>
          <p className="text-xs text-[#5A5651] mt-0.5">
            Institutional control of user accounts, role-based access delegation (RBAC), and internal staff or field broker onboarding.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setIsProvisionOpen(true);
              setProvisionResult(null);
              setFeedback(null);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md transition-all active:scale-95"
          >
            <UserPlus className="w-4 h-4 text-[#C9A84C]" />
            <span>Provision Staff or Broker</span>
          </button>

          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] transition-all shadow-sm"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#0A6033] ${isFetching ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. FILTER & SEARCH CONTROLS                              */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl p-4 shadow-sm space-y-4">
        {/* Role Tab Filter */}
        <div className="flex items-center gap-2 border-b border-[#E8E4DC] pb-3 overflow-x-auto">
          {[
            { value: "ALL", label: "All Users" },
            { value: "CUSTOMER", label: "Clients & Buyers" },
            { value: "AGENT", label: "Licensed Brokers" },
            { value: "ADMIN", label: "System Administrators" },
            { value: "VERIFICATION_OFFICER", label: "Verification Officers" },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setRoleFilter(tab.value);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                roleFilter === tab.value
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : "bg-[#FAF9F5] text-[#5A5651] hover:text-[#1C1916] border border-[#E8E4DC]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search & Account Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by user name, email, or telephone number..."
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
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(val);
                setPage(1);
              }}
              options={[
                { value: "ALL", label: "All Account Statuses" },
                { value: "ACTIVE", label: "Active Accounts" },
                { value: "SUSPENDED", label: "Suspended" },
                { value: "DEACTIVATED", label: "Deactivated" },
              ]}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. USER DIRECTORY TABLE                                  */}
      {/* ======================================================== */}
      <div className="bg-white border border-[#E8E4DC] rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-12 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#0A6033] animate-spin mx-auto" />
            <p className="text-xs text-[#5A5651]">Loading enterprise user directory...</p>
          </div>
        ) : isError ? (
          <div className="p-12 text-center space-y-3">
            <AlertTriangle className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-sm font-semibold text-red-700">
              Error fetching enterprise users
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
            <Users className="w-12 h-12 text-[#9B9490] mx-auto opacity-50" />
            <h3 className="font-serif-display text-lg text-[#1C1916]">
              No Users Found
            </h3>
            <p className="text-xs text-[#5A5651] max-w-sm mx-auto">
              No registered user accounts matched the selected query or filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F5] border-b border-[#E8E4DC] text-[#5A5651] uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">User Identity</th>
                  <th className="py-3.5 px-4">Telephone</th>
                  <th className="py-3.5 px-4">System Roles (RBAC)</th>
                  <th className="py-3.5 px-4">Accreditation / KYC</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Member Since</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC]">
                {data.data.map((userItem) => (
                  <tr
                    key={userItem.id}
                    className="hover:bg-[#FAF9F5]/70 transition-colors"
                  >
                    {/* User Identity */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0A6033]/10 text-[#0A6033] font-bold text-xs flex items-center justify-center shrink-0">
                          {userItem.firstName?.[0] || "U"}
                          {userItem.lastName?.[0] || ""}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-[#1C1916] truncate">
                            {userItem.firstName} {userItem.lastName}
                          </div>
                          <div className="text-[11px] text-[#9B9490] truncate">
                            {userItem.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Telephone */}
                    <td className="py-3.5 px-4 font-mono text-[11px] text-[#5A5651]">
                      {userItem.phone || "—"}
                    </td>

                    {/* System Roles */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap items-center gap-1">
                        {userItem.roles.map((role) => (
                          <span
                            key={role}
                            className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                              role === "ADMIN"
                                ? "bg-red-100 text-red-800"
                                : role === "AGENT"
                                ? "bg-[#C9A84C]/20 text-[#1C1916] border border-[#C9A84C]/40"
                                : role === "VERIFICATION_OFFICER"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {role.replace("_", " ")}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Accreditation / KYC */}
                    <td className="py-3.5 px-4">
                      {userItem.agentProfile ? (
                        <div className="text-[11px]">
                          <span className="font-bold text-[#1C1916]">
                            {userItem.agentProfile.agencyName || "Independent Broker"}
                          </span>
                          <div className="text-[10px] text-[#9B9490] font-mono">
                            {userItem.agentProfile.licenseNumber || "No REDAN recorded"}
                          </div>
                        </div>
                      ) : userItem.customerProfile ? (
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            userItem.customerProfile.kycStatus === "VERIFIED"
                              ? "bg-emerald-100 text-[#0A6033]"
                              : userItem.customerProfile.kycStatus === "PENDING"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          KYC: {userItem.customerProfile.kycStatus || "UNSUBMITTED"}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#9B9490]">—</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      {getStatusBadge(userItem.status)}
                    </td>

                    {/* Member Since */}
                    <td className="py-3.5 px-4 text-[#5A5651] whitespace-nowrap text-[11px]">
                      {formatDate(userItem.createdAt)}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenManageModal(userItem)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#FAF9F5] border border-[#E8E4DC] hover:border-[#0A6033] text-[#1C1916] hover:bg-white transition-all"
                      >
                        <Shield className="w-3.5 h-3.5 text-[#0A6033]" />
                        <span>Manage RBAC</span>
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
              {data.count} users)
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
      {/* 4. PROVISION STAFF / BROKER MODAL                        */}
      {/* ======================================================== */}
      {isProvisionOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#C9A84C]/30 my-8 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#071F11] to-[#0A6033] p-5 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
                  Personnel Provisioning
                </span>
                <h2 className="font-serif-display text-lg sm:text-xl text-white">
                  Provision Staff or Verified Broker
                </h2>
              </div>
              <button
                onClick={() => setIsProvisionOpen(false)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {provisionResult ? (
              <div className="p-6 space-y-4 text-xs">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-[#0A6033] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm">Account Successfully Provisioned</h3>
                    <p className="text-xs">{provisionResult.message}</p>
                  </div>
                </div>

                {provisionResult.temporaryPassword && (
                  <div className="p-4 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-2">
                    <span className="font-bold text-[#1C1916] uppercase text-[10px] tracking-wider block">
                      Initial Temporary Password
                    </span>
                    <div className="flex items-center justify-between bg-white border border-[#E8E4DC] p-2.5 rounded-lg font-mono text-sm text-[#0A6033]">
                      <span>{provisionResult.temporaryPassword}</span>
                      <button
                        onClick={() => handleCopyPassword(provisionResult.temporaryPassword!)}
                        className="p-1 hover:bg-gray-100 rounded text-[#5A5651]"
                        title="Copy Password"
                      >
                        {copiedKey ? <Check className="w-4 h-4 text-[#0A6033]" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-[11px] text-[#5A5651]">
                      Share this credential securely with the user. They will be prompted to reset their password upon initial sign-in.
                    </p>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      setIsProvisionOpen(false);
                      setProvisionResult(null);
                    }}
                    className="px-5 py-2 rounded-xl font-bold bg-[#0A6033] text-white hover:bg-[#147A43]"
                  >
                    Done & Return to Directory
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProvisionSubmit} className="p-6 space-y-4 text-xs">
                {feedback && (
                  <div className="p-3 rounded-lg bg-red-50 text-red-800 border border-red-200 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{feedback.text}</span>
                  </div>
                )}

                {/* Role selection */}
                <div className="space-y-1.5">
                  <label className="font-bold text-[#1C1916] block">
                    Account Classification / Role
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: "AGENT", label: "Field Broker" },
                      { value: "VERIFICATION_OFFICER", label: "Legal Officer" },
                      { value: "ADMIN", label: "Administrator" },
                    ].map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => setProvRole(r.value as RoleType)}
                        className={`py-2 px-3 rounded-xl border text-center font-bold text-xs transition-all ${
                          provRole === r.value
                            ? "bg-[#0A6033] text-white border-[#0A6033]"
                            : "bg-[#FAF9F5] border-[#E8E4DC] text-[#5A5651] hover:text-[#1C1916]"
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-[#1C1916]">First Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Babatunde"
                      value={provFirstName}
                      onChange={(e) => setProvFirstName(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] bg-[#FAF9F5]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-[#1C1916]">Last Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Adeleke"
                      value={provLastName}
                      onChange={(e) => setProvLastName(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] bg-[#FAF9F5]"
                    />
                  </div>
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-[#1C1916]">Email Address *</label>
                    <input
                      required
                      type="email"
                      placeholder="adeleke@nimikings.com"
                      value={provEmail}
                      onChange={(e) => setProvEmail(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] bg-[#FAF9F5]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-[#1C1916]">Telephone (Optional)</label>
                    <input
                      type="tel"
                      placeholder="+234 803 000 0000"
                      value={provPhone}
                      onChange={(e) => setProvPhone(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] bg-[#FAF9F5]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1">
                  <label className="font-bold text-[#1C1916]">
                    Initial Password (Leave blank to auto-generate)
                  </label>
                  <input
                    type="password"
                    placeholder="Auto-generated secure password if blank"
                    value={provPassword}
                    onChange={(e) => setProvPassword(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#E8E4DC] focus:outline-none focus:border-[#0A6033] bg-[#FAF9F5]"
                  />
                </div>

                {/* Broker specific fields */}
                {provRole === "AGENT" && (
                  <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E8E4DC] space-y-3">
                    <div className="text-[11px] font-bold text-[#0A6033] uppercase tracking-wider flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      <span>Broker Accreditation Details</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-semibold text-[#1C1916]">Agency Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Apex Corridors Realty"
                          value={provAgencyName}
                          onChange={(e) => setProvAgencyName(e.target.value)}
                          className="w-full p-2 rounded-lg border border-[#E8E4DC] bg-white focus:outline-none focus:border-[#0A6033]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-semibold text-[#1C1916]">REDAN / License No.</label>
                        <input
                          type="text"
                          placeholder="e.g. REDAN/ABJ/2026/894"
                          value={provLicenseNumber}
                          onChange={(e) => setProvLicenseNumber(e.target.value)}
                          className="w-full p-2 rounded-lg border border-[#E8E4DC] bg-white focus:outline-none focus:border-[#0A6033]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-[#1C1916]">
                        Corridor Specialties (comma-separated)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Karu Residential, Kubwa Industrial, Maitama Escrow"
                        value={provSpecialties}
                        onChange={(e) => setProvSpecialties(e.target.value)}
                        className="w-full p-2 rounded-lg border border-[#E8E4DC] bg-white focus:outline-none focus:border-[#0A6033]"
                      />
                    </div>
                  </div>
                )}

                <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#E8E4DC]">
                  <button
                    type="button"
                    onClick={() => setIsProvisionOpen(false)}
                    className="px-4 py-2 rounded-xl font-semibold text-[#5A5651] hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isCreatingStaff}
                    className="px-5 py-2 rounded-xl font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md disabled:opacity-50"
                  >
                    {isCreatingStaff ? "Provisioning..." : "Create Account"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. MANAGE USER RBAC & STATUS MODAL                       */}
      {/* ======================================================== */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#C9A84C]/30 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#071F11] to-[#0A6033] p-4 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A84C]">
                  Account Governance & RBAC
                </span>
                <h2 className="font-serif-display text-lg text-white">
                  Manage User Account
                </h2>
              </div>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUserManagement} className="p-5 space-y-4 text-xs">
              {feedback && (
                <div
                  className={`p-3 rounded-lg flex items-center gap-2 ${
                    feedback.type === "success"
                      ? "bg-emerald-50 text-[#0A6033] border border-emerald-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* User Snapshot */}
              <div className="p-3 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#1C1916] text-sm">
                    {selectedUser.firstName} {selectedUser.lastName}
                  </div>
                  <div className="text-[11px] text-[#5A5651]">{selectedUser.email}</div>
                </div>
                <div>{getStatusBadge(selectedUser.status)}</div>
              </div>

              {/* Account Status Control */}
              <div className="space-y-1.5">
                <label className="font-bold text-[#1C1916] block uppercase text-[10px] tracking-wider text-[#5A5651]">
                  Account Operational Status
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["ACTIVE", "SUSPENDED", "DEACTIVATED"] as UserStatusType[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setEditStatus(st)}
                      className={`py-2 px-2.5 rounded-lg border text-center font-bold text-xs transition-all ${
                        editStatus === st
                          ? st === "ACTIVE"
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-amber-600 text-white border-amber-600"
                          : "bg-[#FAF9F5] border-[#E8E4DC] text-[#5A5651] hover:text-[#1C1916]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {editStatus !== "ACTIVE" && (
                <div className="space-y-1">
                  <label className="font-bold text-[#1C1916]">
                    Administrative Reason for Status Change
                  </label>
                  <input
                    type="text"
                    value={editStatusReason}
                    onChange={(e) => setEditStatusReason(e.target.value)}
                    placeholder="e.g. License verification pending or regulatory audit"
                    className="w-full p-2.5 rounded-lg border border-[#E8E4DC] bg-[#FAF9F5] focus:outline-none focus:border-[#0A6033]"
                  />
                </div>
              )}

              {/* System Roles Delegation (RBAC) */}
              <div className="space-y-2 pt-2 border-t border-[#E8E4DC]">
                <label className="font-bold text-[#1C1916] block uppercase text-[10px] tracking-wider text-[#5A5651]">
                  System Role Delegation (RBAC)
                </label>
                <div className="space-y-2">
                  {AVAILABLE_ROLES.map((r) => {
                    const isChecked = editRoles.includes(r.value);
                    return (
                      <label
                        key={r.value}
                        onClick={() => handleToggleRole(r.value)}
                        className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                          isChecked
                            ? "bg-emerald-50/50 border-[#0A6033]"
                            : "bg-[#FAF9F5] border-[#E8E4DC] hover:bg-gray-50"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="font-bold text-[#1C1916]">{r.label}</div>
                          <div className="text-[10px] text-[#9B9490]">{r.desc}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="w-4 h-4 accent-[#0A6033]"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-[#E8E4DC]">
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  className="px-4 py-2 rounded-xl font-semibold text-[#5A5651] hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingStatus || isUpdatingRoles}
                  className="px-5 py-2 rounded-xl font-bold bg-[#0A6033] hover:bg-[#147A43] text-white shadow-md disabled:opacity-50"
                >
                  {isUpdatingStatus || isUpdatingRoles ? "Saving..." : "Save Configuration"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

