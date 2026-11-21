"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CustomSelectOption } from "@/components/ui/CustomSelect";
import { useRegisterAgentMutation } from "@/lib/features/auth/authApi";
import { strongPasswordSchema } from "@/lib/validation/password";

export const stateOptions: CustomSelectOption[] = [
  { value: "Abuja FCT", label: "Abuja (FCT)" },
  { value: "Nasarawa", label: "Nasarawa State (Karu/Keffi Corridor)" },
  { value: "Kogi", label: "Kogi State (Lokoja/Ajaokuta Axis)" },
  { value: "Lagos", label: "Lagos State (Ibeju-Lekki/Epe Corridor)" },
  { value: "Other", label: "Other States" },
];

export const specializationOptions: CustomSelectOption[] = [
  { value: "Land Sourcing & Title Verification", label: "Land Sourcing & Title Verification" },
  { value: "Residential Estate Sales", label: "Residential Estate Sales" },
  { value: "Commercial & Industrial Development", label: "Commercial & Industrial Development" },
  { value: "Agricultural Farmland Activation", label: "Agricultural Farmland Activation" },
];

export const agentSchema = z
  .object({
    firstName: z.string().min(2, "First name is required."),
    lastName: z.string().min(2, "Last name is required."),
    email: z.string().email("Please provide a valid business email."),
    phone: z.string().min(10, "Please provide a valid phone or WhatsApp number."),
    agencyName: z.string().min(2, "Agency or Brokerage name is required."),
    operatingState: z.string().min(1, "Please select an operating state."),
    specialization: z.string().min(1, "Please select a specialization."),
    licenseNumber: z.string().optional(),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, "Please confirm password."),
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: "You must agree to the Agent Partnership Agreement.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type AgentFormData = z.infer<typeof agentSchema>;

export interface UseRegisterAgentFormReturn {
  form: UseFormReturn<AgentFormData>;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  toggleShowPassword: () => void;
  showConfirmPassword: boolean;
  setShowConfirmPassword: (show: boolean) => void;
  toggleShowConfirmPassword: () => void;
  errorMessage: string | null;
  isLoading: boolean;
  selectedState: string;
  selectedSpec: string;
  onSubmit: (data: AgentFormData) => Promise<void>;
  stateOptions: CustomSelectOption[];
  specializationOptions: CustomSelectOption[];
}

/**
 * Custom hook managing broker & agent onboarding state, validation, dropdown selection,
 * and RTK Query mutation.
 */
export function useRegisterAgentForm(): UseRegisterAgentFormReturn {
  const router = useRouter();
  const [registerAgent, { isLoading }] = useRegisterAgentMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<AgentFormData>({
    resolver: zodResolver(agentSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      agencyName: "",
      operatingState: "Abuja FCT",
      specialization: "Land Sourcing & Title Verification",
      licenseNumber: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false as unknown as true,
    },
  });

  const selectedState = form.watch("operatingState");
  const selectedSpec = form.watch("specialization");

  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const toggleShowConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const onSubmit = async (data: AgentFormData) => {
    setErrorMessage(null);
    try {
      const res = await registerAgent({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        agencyName: data.agencyName,
        operatingState: data.operatingState,
        specialization: data.specialization,
        licenseNumber: data.licenseNumber,
        password: data.password,
        termsAccepted: true,
      }).unwrap();

      if (res?.tokens) {
        router.push("/dashboard/agent");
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
          "Agent onboarding failed. Please check your details.";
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
    selectedState,
    selectedSpec,
    onSubmit,
    stateOptions,
    specializationOptions,
  };
}
