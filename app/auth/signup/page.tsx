"use client";

import React from "react";
import Link from "next/link";
import { User, Mail, Phone, Lock, Eye, EyeOff, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useSignupForm } from "@/hooks/useSignupForm";

export default function SignupPage() {
  const {
    form: {
      register,
      handleSubmit,
      formState: { errors },
    },
    showPassword,
    toggleShowPassword,
    showConfirmPassword,
    toggleShowConfirmPassword,
    errorMessage,
    isLoading,
    onSubmit,
  } = useSignupForm();

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 sm:p-9 shadow-sm">
      {/* Title */}
      <div className="mb-6">
        <span className="eyebrow block text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
          Customer Portal
        </span>
        <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
          Create Your Account
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5651] font-sans">
          Register to unlock instant land inspection bookings, title verification tracking, and deed documentation.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
              First Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Chidi"
                {...register("firstName")}
                className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                  errors.firstName ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
                }`}
              />
            </div>
            {errors.firstName && (
              <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.firstName.message}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
              Last Name
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="e.g. Okonkwo"
                {...register("lastName")}
                className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                  errors.lastName ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
                }`}
              />
            </div>
            {errors.lastName && (
              <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.lastName.message}
              </span>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              placeholder="you@email.com"
              {...register("email")}
              className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                errors.email ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
            />
          </div>
          {errors.email && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
            Phone / WhatsApp Number
          </label>
          <div className="relative">
            <input
              type="tel"
              placeholder="+234 801 234 5678"
              {...register("phone")}
              className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                errors.phone ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
            />
          </div>
          {errors.phone && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.phone.message}
            </span>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] font-sans">
              Password
            </label>
            <span className="text-[11px] text-[#9B9490]">
              Min 8 chars, uppercase, lowercase, number & symbol
            </span>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password")}
              className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 pr-10 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                errors.password ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
            />
            <button
              type="button"
              onClick={toggleShowPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916] transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("confirmPassword")}
              className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 pr-10 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                errors.confirmPassword ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
            />
            <button
              type="button"
              onClick={toggleShowConfirmPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916] transition-colors"
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        {/* Terms */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              {...register("termsAccepted")}
              className="mt-0.5 w-4 h-4 rounded text-[#0A6033] focus:ring-[#C9A84C] border-[#E8E4DC]"
            />
            <span className="text-xs text-[#5A5651] leading-relaxed">
              I agree to the NIMI KINGS{" "}
              <Link href="/about" className="font-semibold text-[#0A6033] hover:underline">
                Terms of Service
              </Link>{" "}
              and Privacy Policy for verified property acquisition.
            </span>
          </label>
          {errors.termsAccepted && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.termsAccepted.message}
            </span>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>{isLoading ? "Creating Account..." : "Create Customer Account"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Alternative */}
      <div className="mt-7 pt-6 border-t border-[#E8E4DC] text-center space-y-2">
        <p className="text-xs text-[#5A5651]">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-bold text-[#0A6033] hover:underline">
            Sign In to Portal
          </Link>
        </p>
        <p className="text-xs text-[#5A5651]">
          Are you a real estate agent?{" "}
          <Link href="/auth/register-agent" className="font-bold text-[#C9A84C] hover:underline">
            Register for Agent Brokerage
          </Link>
        </p>
      </div>
    </div>
  );
}