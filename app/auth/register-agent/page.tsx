"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  User,
  Mail,
  Phone,
  Building,
  Briefcase,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  Award,
} from "lucide-react";
import { CustomSelect, CustomSelectOption } from "@/components/ui/CustomSelect";
import { useRegisterAgentMutation } from "@/services/api/authApi";

const stateOptions: CustomSelectOption[] = [
  { value: "Abuja FCT", label: "Abuja (FCT)" },
  { value: "Nasarawa", label: "Nasarawa State (Karu/Keffi Corridor)" },
  { value: "Kogi", label: "Kogi State (Lokoja/Ajaokuta Axis)" },
  { value: "Lagos", label: "Lagos State (Ibeju-Lekki/Epe Corridor)" },
  { value: "Other", label: "Other States" },
];

const specializationOptions: CustomSelectOption[] = [
  { value: "Land Sourcing & Title Verification", label: "Land Sourcing & Title Verification" },
  { value: "Residential Estate Sales", label: "Residential Estate Sales" },
  { value: "Commercial & Industrial Development", label: "Commercial & Industrial Development" },
  { value: "Agricultural Farmland Activation", label: "Agricultural Farmland Activation" },
];

const agentSchema = z
  .object({
    firstName: z.string().min(2, "First name is required."),
    lastName: z.string().min(2, "Last name is required."),
    email: z.string().email("Please provide a valid business email."),
    phone: z.string().min(10, "Please provide a valid phone or WhatsApp number."),
    agencyName: z.string().min(2, "Agency or Brokerage name is required."),
    operatingState: z.string().min(1, "Please select an operating state."),
    specialization: z.string().min(1, "Please select a specialization."),
    licenseNumber: z.string().optional(),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Please confirm password."),
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: "You must agree to the Agent Partnership Agreement.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type AgentFormData = z.infer<typeof agentSchema>;

export default function RegisterAgentPage() {
  const router = useRouter();
  const [registerAgent, { isLoading }] = useRegisterAgentMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AgentFormData>({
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

  const selectedState = watch("operatingState");
  const selectedSpec = watch("specialization");

  const onSubmit = async (data: AgentFormData) => {
    setErrorMessage(null);
    try {
      await registerAgent({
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

      router.push("/dashboard/agent");
    } catch (err: any) {
      setErrorMessage(
        err?.data?.message || err?.message || "Agent onboarding failed. Please check your details."
      );
    }
  };

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 sm:p-9 shadow-sm">
      {/* Title */}
      <div className="mb-6">
        <span className="eyebrow block text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
          Partner Network
        </span>
        <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
          Agent & Broker Onboarding
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5651] font-sans">
          List verified land parcels, manage client inspections, and earn transparent commission on pre-vetted deals.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Name Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#C9A84C]" />
              First Name
            </label>
            <input
              type="text"
              placeholder="e.g. Amina"
              {...register("firstName", { required: "First name is required" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.firstName && (
              <span className="text-[11px] text-red-500">{errors.firstName.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916]">
              Last Name
            </label>
            <input
              type="text"
              placeholder="e.g. Bello"
              {...register("lastName", { required: "Last name is required" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.lastName && (
              <span className="text-[11px] text-red-500">{errors.lastName.message}</span>
            )}
          </div>
        </div>

        {/* Agency & License */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-[#C9A84C]" />
              Agency / Firm Name
            </label>
            <input
              type="text"
              placeholder="e.g. Apex Corridors Realty"
              {...register("agencyName", { required: "Agency name is required" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.agencyName && (
              <span className="text-[11px] text-red-500">{errors.agencyName.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#C9A84C]" />
              License / Accreditation ID (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. ESVARBON / NIESV Reg"
              {...register("licenseNumber")}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
          </div>
        </div>

        {/* Operating State & Specialization (Using CustomSelect) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <CustomSelect
            label="Primary Operating State"
            value={selectedState}
            onChange={(val) => setValue("operatingState", val, { shouldValidate: true })}
            options={stateOptions}
          />

          <CustomSelect
            label="Primary Specialization"
            value={selectedSpec}
            onChange={(val) => setValue("specialization", val, { shouldValidate: true })}
            options={specializationOptions}
          />
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#C9A84C]" />
              Business Email
            </label>
            <input
              type="email"
              placeholder="agent@agency.com"
              {...register("email", { required: "Business email is required" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.email && (
              <span className="text-[11px] text-red-500">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
              WhatsApp Contact Number
            </label>
            <input
              type="tel"
              placeholder="+234 800 000 0000"
              {...register("phone", { required: "WhatsApp number is required" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.phone && (
              <span className="text-[11px] text-red-500">{errors.phone.message}</span>
            )}
          </div>
        </div>

        {/* Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#C9A84C]" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Min 8 characters"
                {...register("password", { required: "Password is required" })}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 pr-9 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9B9490]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <span className="text-[11px] text-red-500">{errors.password.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916]">
              Confirm Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm password"
              {...register("confirmPassword", { required: "Please confirm password" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.confirmPassword && (
              <span className="text-[11px] text-red-500">{errors.confirmPassword.message}</span>
            )}
          </div>
        </div>

        {/* Terms */}
        <div className="pt-1 flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            {...register("termsAccepted")}
            className="w-4 h-4 accent-[#0A6033] mt-0.5 rounded cursor-pointer"
          />
          <label htmlFor="terms" className="text-xs text-[#5A5651] cursor-pointer leading-normal">
            I agree to the{" "}
            <Link href="/agent-agreement" className="text-[#0A6033] font-semibold underline">
              NIMI KINGS Agent Partnership Agreement
            </Link>{" "}
            and verify that all listings submitted will comply with title authenticity audits.
          </label>
        </div>
        {errors.termsAccepted && (
          <span className="text-[11px] text-red-500 block">{errors.termsAccepted.message}</span>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-3 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>{isLoading ? "Submitting Application..." : "Complete Agent Onboarding"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Back to Login */}
      <div className="mt-8 pt-6 border-t border-[#E8E4DC] text-center">
        <p className="text-xs text-[#5A5651]">
          Already registered as an agent?{" "}
          <Link href="/auth/login" className="font-bold text-[#0A6033] hover:underline">
            Sign In to Agent Workspace
          </Link>
        </p>
      </div>
    </div>
  );
}
