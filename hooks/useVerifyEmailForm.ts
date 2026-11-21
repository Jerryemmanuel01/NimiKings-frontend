"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  useVerifyEmailMutation,
  useResendVerificationMutation,
} from "@/lib/features/auth/authApi";
import { RoleType } from "@/types/auth";

export const verifyEmailSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Verification code must be an exact 6-digit number."),
});

export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;

export interface UseVerifyEmailFormReturn {
  form: UseFormReturn<VerifyEmailFormData>;
  isLoading: boolean;
  isResending: boolean;
  errorMessage: string | null;
  successMessage: string | null;
  resendCooldown: number;
  onSubmit: (data: VerifyEmailFormData) => Promise<void>;
  handleResendCode: () => Promise<void>;
}

export function useVerifyEmailForm(): UseVerifyEmailFormReturn {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  const initialCode = searchParams.get("code") || "";

  const [verifyEmail, { isLoading }] = useVerifyEmailMutation();
  const [resendVerification, { isLoading: isResending }] =
    useResendVerificationMutation();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [resendCooldown, setResendCooldown] = useState(0);

  const form = useForm<VerifyEmailFormData>({
    resolver: zodResolver(verifyEmailSchema),
    mode: "onTouched",
    defaultValues: {
      email: initialEmail,
      code: initialCode,
    },
  });

  useEffect(() => {
    if (initialEmail) {
      form.setValue("email", initialEmail);
    }
    if (initialCode) {
      form.setValue("code", initialCode);
    }
  }, [initialEmail, initialCode, form]);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const onSubmit = async (data: VerifyEmailFormData) => {
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await verifyEmail({
        email: data.email,
        code: data.code,
      }).unwrap();

      setSuccessMessage(
        res.message || "Email verified! Activating your portal workspace..."
      );

      if (res.tokens && res.user) {
        const userRole = (res.user.roles?.[0] || "CUSTOMER") as RoleType;
        setTimeout(() => {
          if (userRole === "ADMIN" || userRole === "SUPER_ADMIN") {
            router.push("/dashboard/admin");
          } else if (userRole === "AGENT") {
            router.push("/dashboard/agent");
          } else {
            router.push("/dashboard/customer");
          }
        }, 800);
      } else {
        setTimeout(() => {
          router.push("/auth/login");
        }, 1200);
      }
    } catch (err: any) {
      const msg = Array.isArray(err?.data?.message)
        ? err.data.message.join(". ")
        : err?.data?.message ||
          err?.message ||
          "Invalid or expired 6-digit verification code.";
      setErrorMessage(msg);
    }
  };

  const handleResendCode = async () => {
    const email = form.getValues("email")?.trim();
    if (!email || !email.includes("@")) {
      form.setError("email", {
        type: "manual",
        message: "Enter your registered email address first to resend the code.",
      });
      return;
    }

    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await resendVerification({ email }).unwrap();
      setSuccessMessage(
        res.message ||
          "A fresh 6-digit verification code has been dispatched to your email."
      );
      setResendCooldown(60);
    } catch (err: any) {
      const msg = Array.isArray(err?.data?.message)
        ? err.data.message.join(". ")
        : err?.data?.message || "Failed to resend verification code.";
      setErrorMessage(msg);
    }
  };

  return {
    form,
    isLoading,
    isResending,
    errorMessage,
    successMessage,
    resendCooldown,
    onSubmit,
    handleResendCode,
  };
}

