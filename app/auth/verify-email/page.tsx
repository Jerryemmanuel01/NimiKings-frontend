"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  KeyRound,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import { useVerifyEmailForm } from "@/hooks/useVerifyEmailForm";

function VerifyEmailFormContent() {
  const {
    form: {
      register,
      handleSubmit,
      formState: { errors },
    },
    isLoading,
    isResending,
    errorMessage,
    successMessage,
    resendCooldown,
    onSubmit,
    handleResendCode,
  } = useVerifyEmailForm();

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 sm:p-9 shadow-sm">
      <div className="mb-6">
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A5651] hover:text-[#0A6033] mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sign In</span>
        </Link>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A6033]/10 text-[#0A6033] text-[10px] font-bold uppercase tracking-widest mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Account Activation</span>
        </div>

        <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
          Verify Your Email Address
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5651] font-sans leading-relaxed">
          Enter the 6-digit verification code sent to your email inbox to activate your Nimi Kings portal account and sign in automatically.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-[#0A6033] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#0A6033] shrink-0 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
            Registered Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#9B9490] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              placeholder="you@email.com"
              {...register("email")}
              className={`w-full bg-[#FAF9F5] border rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                errors.email
                  ? "border-red-400"
                  : "border-[#E8E4DC] focus:border-[#C9A84C]"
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

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] font-sans">
              6-Digit Verification Code
            </label>
            <span className="text-[11px] text-[#9B9490]">
              Valid for 24 hours
            </span>
          </div>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-[#9B9490] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              {...register("code")}
              className={`w-full bg-[#FAF9F5] border rounded-xl pl-10 pr-3.5 py-3 text-base font-mono tracking-[0.35em] font-bold text-[#1C1916] focus:outline-none transition-colors ${
                errors.code
                  ? "border-red-400"
                  : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
            />
          </div>
          {errors.code && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.code.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>
            {isLoading
              ? "Verifying & Activating..."
              : "Verify Email & Enter Portal"}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-[#E8E4DC] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="text-[#5A5651]">
          Didn&apos;t receive the 6-digit code?
        </span>
        <button
          type="button"
          onClick={handleResendCode}
          disabled={isResending || resendCooldown > 0}
          className="inline-flex items-center gap-1.5 font-bold text-[#0A6033] hover:underline disabled:opacity-50"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isResending ? "animate-spin" : ""}`}
          />
          <span>
            {resendCooldown > 0
              ? `Resend available in ${resendCooldown}s`
              : isResending
              ? "Sending New Code..."
              : "Resend Verification Code"}
          </span>
        </button>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-xs text-[#5A5651]">
          Loading email verification...
        </div>
      }
    >
      <VerifyEmailFormContent />
    </Suspense>
  );
}

