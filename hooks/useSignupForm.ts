"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRegisterMutation } from "@/lib/features/auth/authApi";
import { strongPasswordSchema } from "@/lib/validation/password";

export const signupSchema = z
  .object({
    firstName: z.string().min(2, "First name is required."),
    lastName: z.string().min(2, "Last name is required."),
    email: z.string().email("Please provide a valid email address."),
    phone: z.string().min(10, "Please provide a valid phone or WhatsApp number."),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password."),
    termsAccepted: z
      .boolean()
      .refine((val) => val === true, {
        message: "You must agree to the Terms of Service.",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

export interface UseSignupFormReturn {
  form: UseFormReturn<SignupFormData>;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  toggleShowPassword: () => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (show: boolean) => void;
  toggleShowConfirmPassword: () => void;
  errorMessage: string | null;
  isLoading: boolean;
  onSubmit: (data: SignupFormData) => Promise<void>;
}

/**
 * Custom hook managing customer registration state, validation, and RTK Query mutation.
 */
export function useSignupForm(): UseSignupFormReturn {
  const router = useRouter();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false as unknown as true,
    },
  });

  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const toggleShowConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const onSubmit = async (data: SignupFormData) => {
    setErrorMessage(null);
    try {
      const res = await registerUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: "CUSTOMER",
        termsAccepted: true,
      }).unwrap();

      if (res?.tokens) {
        router.push("/dashboard/customer");
      } else {
        router.push(
          `/auth/verify-email?email=${encodeURIComponent(
            data.email.toLowerCase().trim()
          )}`
        );
      }
    } catch (err: any) {
      const msg = Array.isArray(err?.data?.message)
        ? err.data.message.join(". ")
        : err?.data?.message ||
          err?.message ||
          "Registration failed. An account with this email may already exist.";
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
    errorMessage,
    isLoading,
    onSubmit,
  };
}
