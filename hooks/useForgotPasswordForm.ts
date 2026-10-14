"use client";

import { useState } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForgotPasswordMutation } from "@/lib/features/auth/authApi";

export const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export type ForgotFormData = z.infer<typeof forgotSchema>;

export interface UseForgotPasswordFormReturn {
  form: UseFormReturn<ForgotFormData>;
  submittedEmail: string | null;
  errorMessage: string | null;
  isLoading: boolean;
  onSubmit: (data: ForgotFormData) => Promise<void>;
  resetFormState: () => void;
}

/**
 * Custom hook encapsulating password recovery request, state, and mutation.
 */
export function useForgotPasswordForm(): UseForgotPasswordFormReturn {
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
    mode: "onTouched",
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotFormData) => {
    setErrorMessage(null);
    try {
      await forgotPassword({ email: data.email }).unwrap();
      setSubmittedEmail(data.email);
    } catch (err: any) {
      setErrorMessage(
        err?.data?.message || err?.message || "Failed to process request. Please try again."
      );
    }
  };

  const resetFormState = () => {
    setSubmittedEmail(null);
    setErrorMessage(null);
    form.reset();
  };

  return {
    form,
    submittedEmail,
    errorMessage,
    isLoading,
    onSubmit,
    resetFormState,
  };
}
