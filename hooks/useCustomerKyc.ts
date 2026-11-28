"use client";

import { useState, useEffect } from "react";
import {
  useGetKycStatusQuery,
  useSubmitKycMutation,
} from "@/lib/features/customer/customerApi";
import { IdDocumentType } from "@/types/customer";

export function useCustomerKyc() {
  const {
    data: kycData,
    isLoading,
    isFetching,
    refetch,
  } = useGetKycStatusQuery();

  const [submitKyc, { isLoading: isSubmitting }] = useSubmitKycMutation();

  const [idType, setIdType] = useState<IdDocumentType>("NIN");
  const [idNumber, setIdNumber] = useState("");
  const [idDocumentUrl, setIdDocumentUrl] = useState("");
  const [proofOfAddressUrl, setProofOfAddressUrl] = useState("");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (kycData) {
      if (kycData.idType) setIdType(kycData.idType);
      if (kycData.idNumberFull) setIdNumber(kycData.idNumberFull);
      if (kycData.idDocumentUrl) setIdDocumentUrl(kycData.idDocumentUrl);
      if (kycData.proofOfAddressUrl)
        setProofOfAddressUrl(kycData.proofOfAddressUrl);
    }
  }, [kycData]);

  const isVerified = kycData?.kycStatus === "VERIFIED";
  const isPending = kycData?.kycStatus === "PENDING";
  const isLocked = isVerified || isPending;

  const handleSubmitKyc = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    // Guard against changes when status is already verified or pending review
    if (isLocked) {
      setFeedback({
        type: "error",
        text: isVerified
          ? "Your identity is already verified. Documents are locked for legal title compliance."
          : "Your KYC application is currently under compliance review. Document modifications are disabled.",
      });
      return;
    }

    if (!idNumber.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter your official identification document number.",
      });
      return;
    }

    if (!idDocumentUrl.trim()) {
      setFeedback({
        type: "error",
        text: "Please upload your official identity document scan or slip before submitting.",
      });
      return;
    }

    try {
      const res = await submitKyc({
        idType,
        idNumber: idNumber.trim(),
        idDocumentUrl: idDocumentUrl.trim(),
        proofOfAddressUrl: proofOfAddressUrl.trim() || undefined,
      }).unwrap();

      setFeedback({
        type: "success",
        text:
          res.message ||
          "KYC identity credentials submitted successfully for compliance verification.",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        text:
          err?.data?.message ||
          "Unable to submit KYC documents. Please verify all fields.",
      });
    }
  };

  return {
    kycStatus: kycData?.kycStatus || "NOT_SUBMITTED",
    kycData,
    isLoading,
    isFetching,
    isVerified,
    isPending,
    isLocked,
    refetch,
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
    clearFeedback: () => setFeedback(null),
  };
}

