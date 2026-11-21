"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useResetPasswordMutation } from "@/lib/features/auth/authApi";
import { strongPasswordSchema } from "@/lib/validation/password";

export const resetSchema = z
  .object({
    token: z
      .string()
      .trim()
      .min(4, "Please enter the security reset code sent to your email (e.g. NK-123456)."),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type ResetFormData = z.infer<typeof resetSchema>;

export interface UseResetPasswordFormReturn {
  form: UseFormReturn<ResetFormData>;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  toggleShowPassword: () => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (show: boolean) => void;
  toggleShowConfirmPassword: () => void;
  success: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  onSubmit: (data: ResetFormData) => Promise<void>;
  token: string;
}

/**
 * Custom hook encapsulating token password reset, validation, mutation, and redirect.
 */
export function useResetPasswordForm(): UseResetPasswordFormReturn {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlToken = searchParams.get("token") || "";

  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
    mode: "onTouched",
    defaultValues: {
      token: urlToken,
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (urlToken) {
      form.setValue("token", urlToken);
    }
  }, [urlToken, form]);

  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const toggleShowConfirmPassword = () =>
    setShowConfirmPassword((prev) => !prev);

  const onSubmit = async (data: ResetFormData) => {
    setErrorMessage(null);
    try {
      await resetPassword({
        token: data.token.trim(),
        password: data.password,
        confirmPassword: data.confirmPassword,
      }).unwrap();

      setSuccess(true);
      setTimeout(() => {
        router.push("/auth/login");
      }, 2500);
    } catch (err: any) {
      const msg = Array.isArray(err?.data?.message)
        ? err.data.message.join(". ")
        : err?.data?.message ||
          err?.message ||
          "Password reset token is invalid or expired.";
      setErrorMessage(msg);
    }
  };

  return {
    form,
    showPassword,
    setShowPassword,
    toggleShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    toggleShowConfirmPassword,
    success,
    isLoading,
    errorMessage,
    onSubmit,
    token: urlToken,
  };
}
