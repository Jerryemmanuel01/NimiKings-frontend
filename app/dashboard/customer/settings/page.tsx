"use client";

import React from "react";
import {
  Settings,
  User,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  X,
  Save,
  Lock,
  Eye,
  EyeOff,
  Laptop,
  Trash2,
  RefreshCw,
  LogOut,
} from "lucide-react";
import {
  useCustomerSettings,
  SettingsSectionTab,
} from "@/hooks/useCustomerSettings";

export default function CustomerSettingsPage() {
  const {
    activeTab,
    setActiveTab,
    profile,
    isLoading,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phone,
    setPhone,
    dateOfBirth,
    setDateOfBirth,
    occupation,
    setOccupation,
    address,
    setAddress,
    city,
    setCity,
    state,
    setState,
    country,
    setCountry,
    profileImage,
    setProfileImage,
    handleSaveProfile,
    isUpdating,
    // Password
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmNewPassword,
    setConfirmNewPassword,
    showCurrentPassword,
    toggleShowCurrentPassword,
    showNewPassword,
    toggleShowNewPassword,
    showConfirmNewPassword,
    toggleShowConfirmNewPassword,
    passwordError,
    handleChangePassword,
    isChangingPassword,
    // Sessions
    activeSessions,
    sessionsCount,
    isLoadingSessions,
    refetchSessions,
    handleRevokeSession,
    isRevokingSession,
    handleRevokeOtherSessions,
    isRevokingOthers,
    // Deactivate
    isDeactivateModalOpen,
    setIsDeactivateModalOpen,
    deactivatePassword,
    setDeactivatePassword,
    deactivateReason,
    setDeactivateReason,
    handleDeactivateSubmit,
    isDeactivating,
    feedback,
    clearFeedback,
  } = useCustomerSettings();

  return (
    <div className="space-y-6">
      {/* ======================================================== */}
      {/* 1. HEADER & SECTION TABS                                 */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <Settings className="w-4 h-4 text-gold" />
            <span>Account Governance & Security</span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-text-primary mt-1">
            Profile, Security & Active Sessions
          </h1>
          <p className="text-xs text-text-secondary mt-1 max-w-2xl">
            Manage your legal correspondence details, update account passwords, and audit active device sessions.
          </p>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 bg-surface p-1.5 rounded-xl border border-border-light shrink-0">
          {(
            [
              { key: "PROFILE", label: "Personal Profile" },
              { key: "SECURITY", label: "Change Password" },
              { key: "SESSIONS", label: `Active Devices (${sessionsCount})` },
            ] as { key: SettingsSectionTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === tab.key
                  ? "bg-green text-white shadow-xs"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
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

      {/* ======================================================== */}
      {/* 2. MAIN CONTENT & TELEMETRY SIDEBAR                      */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT (8 Cols) */}
        <div className="lg:col-span-8">
          {/* TAB 1: PERSONAL PROFILE */}
          {activeTab === "PROFILE" && (
            <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-xs">
              <div className="border-b border-bg-elevated pb-4 mb-6">
                <h2 className="font-serif-display text-xl text-text-primary">
                  Investor Identity & Correspondence Details
                </h2>
                <p className="text-xs text-text-secondary mt-0.5">
                  Registered Email:{" "}
                  <strong className="text-text-primary">{profile?.email}</strong>
                </p>
              </div>

              {isLoading ? (
                <div className="h-80 animate-pulse bg-surface rounded-xl" />
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Legal First Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Legal Last Name / Surname *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Phone Number (International Format)
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+2348030000000"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Date of Birth
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Occupation / Profession
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={occupation}
                          onChange={(e) => setOccupation(e.target.value)}
                          placeholder="e.g. Corporate Executive / Investor"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Avatar Image URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={profileImage}
                        onChange={(e) => setProfileImage(e.target.value)}
                        placeholder="https://cdn.nimikingsltd.com/avatars/user.jpg"
                        className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-text-primary mb-1.5">
                      Residential / Deed Correspondence Address
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-text-muted absolute left-3.5 top-3" />
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Plot 104, Nelson Mandela Street, Asokoro"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Abuja"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        State / Region
                      </label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="FCT"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-text-primary mb-1.5">
                        Country
                      </label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Nigeria"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex justify-end">
                    <button
                      type="submit"
                      disabled={isUpdating}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors shadow-xs disabled:opacity-50"
                    >
                      <Save className="w-4 h-4 text-gold" />
                      <span>
                        {isUpdating
                          ? "Saving Changes..."
                          : "Save Profile Changes"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: SECURITY & CHANGE PASSWORD */}
          {activeTab === "SECURITY" && (
            <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-xs">
              <div className="border-b border-bg-elevated pb-4 mb-6">
                <h2 className="font-serif-display text-xl text-text-primary">
                  Change Account Password
                </h2>
                <p className="text-xs text-text-secondary mt-0.5">
                  Requires your current password. New password must contain at least 8 characters, uppercase, lowercase, a number, and a special character.
                </p>
              </div>

              {passwordError && (
                <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    Current Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                    />
                    <button
                      type="button"
                      onClick={toggleShowCurrentPassword}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    New Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showNewPassword ? "text" : "password"}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                    />
                    <button
                      type="button"
                      onClick={toggleShowNewPassword}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-primary mb-1.5">
                    Confirm New Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showConfirmNewPassword ? "text" : "password"}
                      required
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
                    />
                    <button
                      type="button"
                      onClick={toggleShowConfirmNewPassword}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
                    >
                      {showConfirmNewPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    type="submit"
                    disabled={isChangingPassword}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-green hover:bg-green-light text-white transition-colors shadow-xs disabled:opacity-50"
                  >
                    <Lock className="w-4 h-4 text-gold" />
                    <span>
                      {isChangingPassword
                        ? "Updating Password..."
                        : "Update Account Password"}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: ACTIVE SESSIONS & DEVICES */}
          {activeTab === "SESSIONS" && (
            <div className="bg-white border border-border-light rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="border-b border-bg-elevated pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif-display text-xl text-text-primary">
                    Active Device Sessions ({sessionsCount})
                  </h2>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Audit devices currently signed into your Nimi Kings account and revoke unrecognized sessions.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => refetchSessions()}
                    className="p-2 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary"
                    title="Refresh sessions"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  {activeSessions.length > 1 && (
                    <button
                      onClick={handleRevokeOtherSessions}
                      disabled={isRevokingOthers}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Revoke All Sessions</span>
                    </button>
                  )}
                </div>
              </div>

              {isLoadingSessions ? (
                <div className="h-48 animate-pulse bg-surface rounded-xl" />
              ) : activeSessions.length === 0 ? (
                <div className="p-8 text-center text-xs text-text-secondary">
                  No active refresh token sessions found.
                </div>
              ) : (
                <div className="space-y-3">
                  {activeSessions.map((session) => (
                    <div
                      key={session.id}
                      className="p-4 rounded-xl bg-surface border border-border-light flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-green text-gold flex items-center justify-center shrink-0">
                          <Laptop className="w-4 h-4" />
                        </div>
                        <div className="space-y-1 min-w-0">
                          <p className="text-xs font-bold text-text-primary line-clamp-1">
                            {session.device}
                          </p>
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-text-secondary">
                            <span>IP: {session.ipAddress}</span>
                            <span>•</span>
                            <span>
                              Last active:{" "}
                              {new Date(session.lastUsedAt).toLocaleString(
                                "en-GB",
                                {
                                  day: "numeric",
                                  month: "short",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRevokeSession(session.id)}
                        disabled={isRevokingSession}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Revoke</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT (4 Cols): Account Telemetry & Deactivation */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs space-y-3">
            <h3 className="font-serif-display text-lg text-text-primary">
              Account Telemetry
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-2 border-b border-bg-elevated">
                <span className="text-text-secondary">Account Status</span>
                <span className="font-bold text-green">
                  {profile?.status || "ACTIVE"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-bg-elevated">
                <span className="text-text-secondary">Email Verified</span>
                <span className="font-semibold text-text-primary">
                  {profile?.emailVerifiedAt ? "Verified" : "Pending"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-bg-elevated">
                <span className="text-text-secondary">Member Since</span>
                <span className="font-semibold text-text-primary">
                  {profile?.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString("en-GB", {
                        month: "short",
                        year: "numeric",
                      })
                    : "—"}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-text-secondary">Assigned Roles</span>
                <span className="font-mono font-bold text-text-primary">
                  {profile?.roles?.join(", ") || "CUSTOMER"}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-red-700 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>Danger Zone</span>
            </div>
            <p className="text-xs text-[#6E6961] leading-relaxed">
              Deactivating your account immediately revokes all active login sessions and suspends market alerts.
            </p>
            <button
              type="button"
              onClick={() => setIsDeactivateModalOpen(true)}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
            >
              Deactivate Account
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODAL: DEACTIVATE ACCOUNT CONFIRMATION                   */}
      {/* ======================================================== */}
      {isDeactivateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E6E2D8] max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-red-900 text-white flex items-center justify-between">
              <h3 className="font-serif-display text-lg">
                Confirm Account Deactivation
              </h3>
              <button
                onClick={() => setIsDeactivateModalOpen(false)}
                className="text-white/70 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleDeactivateSubmit} className="p-6 space-y-4">
              <p className="text-xs text-[#5A5651] leading-relaxed">
                Please enter your current password to confirm self-service account deactivation.
              </p>

              <div>
                <label className="block text-xs font-bold text-[#141311] mb-1.5">
                  Current Password *
                </label>
                <input
                  type="password"
                  required
                  value={deactivatePassword}
                  onChange={(e) => setDeactivatePassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] text-xs text-[#141311]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#141311] mb-1.5">
                  Reason for Deactivating (Optional)
                </label>
                <textarea
                  rows={2}
                  value={deactivateReason}
                  onChange={(e) => setDeactivateReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E2D8] bg-[#F8F7F4] text-xs text-[#141311]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsDeactivateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5A5651] hover:bg-[#F8F7F4]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isDeactivating}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {isDeactivating ? "Deactivating..." : "Deactivate Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
