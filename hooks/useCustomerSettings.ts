"use client";

import { useState, useEffect } from "react";
import { useAuthSession } from "./useAuthSession";
import {
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
  useDeactivateAccountMutation,
} from "@/lib/features/customer/customerApi";
import {
  useChangePasswordMutation,
  useGetActiveSessionsQuery,
  useRevokeSessionMutation,
  useRevokeOtherSessionsMutation,
} from "@/lib/features/auth/authApi";
import { strongPasswordSchema } from "@/lib/validation/password";

export type SettingsSectionTab = "PROFILE" | "SECURITY" | "SESSIONS";

export function useCustomerSettings() {
  const { logout } = useAuthSession();
  const [activeTab, setActiveTab] = useState<SettingsSectionTab>("PROFILE");

  const { data: profile, isLoading, refetch } = useGetUserProfileQuery();
  const {
    data: sessionsData,
    isLoading: isLoadingSessions,
    refetch: refetchSessions,
  } = useGetActiveSessionsQuery();

  const [updateProfile, { isLoading: isUpdating }] =
    useUpdateUserProfileMutation();
  const [changePassword, { isLoading: isChangingPassword }] =
    useChangePasswordMutation();
  const [revokeSession, { isLoading: isRevokingSession }] =
    useRevokeSessionMutation();
  const [revokeOtherSessions, { isLoading: isRevokingOthers }] =
    useRevokeOtherSessionsMutation();
  const [deactivateAccount, { isLoading: isDeactivating }] =
    useDeactivateAccountMutation();

  // Profile fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [occupation, setOccupation] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [profileImage, setProfileImage] = useState("");

  // Change Password fields & independent eye toggles
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Deactivation Modal state
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
  const [deactivatePassword, setDeactivatePassword] = useState("");
  const [deactivateReason, setDeactivateReason] = useState("");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName || "");
      setLastName(profile.lastName || "");
      setPhone(profile.phone || "");
      const cp = profile.customerProfile;
      if (cp) {
        setDateOfBirth(cp.dateOfBirth ? cp.dateOfBirth.slice(0, 10) : "");
        setOccupation(cp.occupation || "");
        setAddress(cp.address || "");
        setCity(cp.city || "");
        setState(cp.state || "");
        setCountry(cp.country || "Nigeria");
        setProfileImage(cp.profileImage || "");
      }
    }
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    try {
      await updateProfile({
        firstName: firstName.trim() || undefined,
        lastName: lastName.trim() || undefined,
        phone: phone.trim() || undefined,
        dateOfBirth: dateOfBirth || undefined,
        occupation: occupation.trim() || undefined,
        address: address.trim() || undefined,
        city: city.trim() || undefined,
        state: state.trim() || undefined,
        country: country.trim() || undefined,
        profileImage: profileImage.trim() || undefined,
      }).unwrap();

      setFeedback({
        type: "success",
        text: "Your personal investor profile and correspondence details have been updated.",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        text:
          err?.data?.message ||
          "Could not update profile. Check that your phone number is valid (10–15 digits).",
      });
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setPasswordError(null);

    const parsed = strongPasswordSchema.safeParse(newPassword);
    if (!parsed.success) {
      setPasswordError(parsed.error.issues[0]?.message || "Invalid new password.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    try {
      const res = await changePassword({
        currentPassword,
        newPassword,
      }).unwrap();

      setFeedback({
        type: "success",
        text:
          res.message ||
          "Password updated successfully. All previous refresh sessions have been invalidated.",
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (err: any) {
      const msg = Array.isArray(err?.data?.message)
        ? err.data.message.join(". ")
        : err?.data?.message ||
          "Failed to change password. Verify your current password.";
      setPasswordError(msg);
    }
  };

  const handleRevokeSession = async (sessionId: string) => {
    setFeedback(null);
    try {
      const res = await revokeSession(sessionId).unwrap();
      setFeedback({
        type: "success",
        text: res.message || "Device session revoked.",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to revoke session.",
      });
    }
  };

  const handleRevokeOtherSessions = async () => {
    setFeedback(null);
    try {
      const res = await revokeOtherSessions().unwrap();
      setFeedback({
        type: "success",
        text: res.message || "All other sessions have been revoked.",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: err?.data?.message || "Failed to revoke sessions.",
      });
    }
  };

  const handleDeactivateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deactivatePassword) return;
    setFeedback(null);

    try {
      await deactivateAccount({
        password: deactivatePassword,
        reason: deactivateReason.trim() || undefined,
      }).unwrap();
      setIsDeactivateModalOpen(false);
      await logout();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text:
          err?.data?.message ||
          "Deactivation failed. Please verify your current password.",
      });
    }
  };

  return {
    activeTab,
    setActiveTab,
    profile,
    isLoading,
    refetch,
    // Profile state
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
    // Password state
    currentPassword,
    setCurrentPassword,
    newPassword,
    setNewPassword,
    confirmNewPassword,
    setConfirmNewPassword,
    showCurrentPassword,
    toggleShowCurrentPassword: () => setShowCurrentPassword((p) => !p),
    showNewPassword,
    toggleShowNewPassword: () => setShowNewPassword((p) => !p),
    showConfirmNewPassword,
    toggleShowConfirmNewPassword: () => setShowConfirmNewPassword((p) => !p),
    passwordError,
    handleChangePassword,
    isChangingPassword,
    // Sessions state
    activeSessions: sessionsData?.data || [],
    sessionsCount: sessionsData?.count || 0,
    isLoadingSessions,
    refetchSessions,
    handleRevokeSession,
    isRevokingSession,
    handleRevokeOtherSessions,
    isRevokingOthers,
    // Deactivate state
    isDeactivateModalOpen,
    setIsDeactivateModalOpen,
    deactivatePassword,
    setDeactivatePassword,
    deactivateReason,
    setDeactivateReason,
    handleDeactivateSubmit,
    isDeactivating,
    feedback,
    clearFeedback: () => setFeedback(null),
  };
}
