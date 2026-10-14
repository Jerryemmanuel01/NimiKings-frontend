"use client";

import React from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Building,
  Briefcase,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  Award,
} from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { useRegisterAgentForm } from "@/hooks/useRegisterAgentForm";

export default function RegisterAgentPage() {
  const {
    form: {
      register,
      handleSubmit,
      setValue,
      formState: { errors },
    },
    showPassword,
    toggleShowPassword,
    showConfirmPassword,
    toggleShowConfirmPassword,
    errorMessage,
    isLoading,
    selectedState,
    selectedSpec,
    onSubmit,
    stateOptions,
    specializationOptions,
  } = useRegisterAgentForm();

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
              {...register("firstName")}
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
              {...register("lastName")}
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
              Brokerage / Agency Name
            </label>
            <input
              type="text"
              placeholder="e.g. Apex Corridors Realty"
              {...register("agencyName")}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.agencyName && (
              <span className="text-[11px] text-red-500">{errors.agencyName.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#C9A84C]" />
              License / REDAN No. (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. REDAN/2026/894"
              {...register("licenseNumber")}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
          </div>
        </div>

        {/* Operating State & Specialization Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <CustomSelect
              label="Primary State Corridor"
              options={stateOptions}
              value={selectedState}
              onChange={(val) => setValue("operatingState", val, { shouldValidate: true })}
              error={errors.operatingState?.message}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <CustomSelect
              label="Real Estate Specialization"
              options={specializationOptions}
              value={selectedSpec}
              onChange={(val) => setValue("specialization", val, { shouldValidate: true })}
              error={errors.specialization?.message}
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#C9A84C]" />
              Business Email
            </label>
            <input
              type="email"
              placeholder="agent@brokerage.com"
              {...register("email")}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.email && (
              <span className="text-[11px] text-red-500">{errors.email.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
              Official Phone / WhatsApp
            </label>
            <input
              type="tel"
              placeholder="+234 809 876 5432"
              {...register("phone")}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.phone && (
              <span className="text-[11px] text-red-500">{errors.phone.message}</span>
            )}
          </div>
        </div>

        {/* Password Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1C1916]">Password</label>
              <span className="text-[10px] text-[#9B9490]">Min 8 chars, A-Z, a-z, 0-9 & symbol</span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                {...register("password")}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 pr-10 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <span className="text-[11px] text-red-500">{errors.password.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#1C1916]">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                {...register("confirmPassword")}
                className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 pr-10 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
              />
              <button
                type="button"
                onClick={toggleShowConfirmPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916]"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="text-[11px] text-red-500">{errors.confirmPassword.message}</span>
            )}
          </div>
        </div>

        {/* Partnership Terms */}
        <div className="pt-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              {...register("termsAccepted")}
              className="mt-0.5 w-4 h-4 rounded text-[#0A6033] focus:ring-[#C9A84C] border-[#E8E4DC]"
            />
            <span className="text-xs text-[#5A5651] leading-relaxed">
              I agree to the NIMI KINGS{" "}
              <strong className="text-[#1C1916]">Agent Partnership Agreement</strong>, acknowledging that all land listings are subjected to title validation before publication.
            </span>
          </label>
          {errors.termsAccepted && (
            <span className="text-[11px] text-red-500 block mt-1">
              {errors.termsAccepted.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-3 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>{isLoading ? "Submitting Application..." : "Submit Agent Application"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Alternative */}
      <div className="mt-7 pt-6 border-t border-[#E8E4DC] text-center space-y-2">
        <p className="text-xs text-[#5A5651]">
          Already registered as an agent?{" "}
          <Link href="/auth/login" className="font-bold text-[#0A6033] hover:underline">
            Sign In to Workspace
          </Link>
        </p>
        <p className="text-xs text-[#5A5651]">
          Looking to purchase property instead?{" "}
          <Link href="/auth/signup" className="font-bold text-[#C9A84C] hover:underline">
            Register as Customer
          </Link>
        </p>
      </div>
    </div>
  );
}
