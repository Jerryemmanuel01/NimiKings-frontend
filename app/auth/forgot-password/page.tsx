"use client";

import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  ArrowLeft,
  KeyRound,
} from "lucide-react";
import { useForgotPasswordForm } from "@/hooks/useForgotPasswordForm";

export default function ForgotPasswordPage() {
  const {
    form: {
      register,
      handleSubmit,
      formState: { errors },
    },
    submittedEmail,
    errorMessage,
    isLoading,
    onSubmit,
  } = useForgotPasswordForm();

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 sm:p-9 shadow-sm">
      {submittedEmail ? (
        <div className="text-center py-4 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#0A6033] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif-display text-2xl text-[#1C1916]">
            Recovery Code Dispatched
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5651] max-w-sm mx-auto leading-relaxed">
            If an active account exists for{" "}
            <strong className="text-[#1C1916]">{submittedEmail}</strong>, a
            security reset code (e.g.{" "}
            <code className="font-mono font-bold text-[#0A6033]">NK-XXXXXX</code>
            ) has been sent to your inbox.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={`/auth/reset-password?email=${encodeURIComponent(
                submittedEmail
              )}`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors shadow-sm"
            >
              <KeyRound className="w-4 h-4 text-[#C9A84C]" />
              <span>Enter Reset Code Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs border border-[#E8E4DC] text-[#5A5651] hover:text-[#1C1916] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Sign In</span>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A5651] hover:text-[#0A6033] mb-4 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
            <span className="eyebrow block text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
              Account Recovery
            </span>
            <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
              Reset Your Password
            </h1>
            <p className="text-xs sm:text-sm text-[#5A5651] font-sans">
              Enter your registered business or customer email address. We will dispatch a one-time security reset token (valid for 15 minutes).
            </p>
          </div>

          {errorMessage && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>
                {isLoading ? "Sending Reset Code..." : "Send Security Reset Code"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-[#E8E4DC] text-center space-y-2">
            <p className="text-xs text-[#5A5651]">
              Already received your{" "}
              <code className="font-mono text-[#0A6033]">NK-XXXXXX</code> code?{" "}
              <Link
                href="/auth/reset-password"
                className="font-bold text-[#0A6033] hover:underline"
              >
                Enter Reset Code
              </Link>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
