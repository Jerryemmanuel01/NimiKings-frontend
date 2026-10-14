"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { useResetPasswordForm } from "@/hooks/useResetPasswordForm";

function ResetPasswordForm() {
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
    success,
    isLoading,
    errorMessage,
    onSubmit,
  } = useResetPasswordForm();

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 sm:p-9 shadow-sm">
      {success ? (
        <div className="text-center py-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#0A6033] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif-display text-2xl text-[#1C1916]">
            Password Reset Complete
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5651] max-w-sm mx-auto leading-relaxed">
            Your credentials have been securely updated. Redirecting you to the portal login screen in a few seconds...
          </p>
          <div className="pt-2">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors"
            >
              <span>Sign In Immediately</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <span className="eyebrow block text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
              Security Update
            </span>
            <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
              Set New Password
            </h1>
            <p className="text-xs sm:text-sm text-[#5A5651] font-sans">
              Enter your new account password below. Ensure it is at least 8 characters long.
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
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] font-sans">
                  New Password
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916]"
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

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] mb-1.5 font-sans">
                Confirm New Password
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916]"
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>{isLoading ? "Updating Credentials..." : "Update Password"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-[#E8E4DC] text-center">
            <Link href="/auth/login" className="text-xs font-semibold text-[#5A5651] hover:text-[#0A6033]">
              Cancel and Return to Sign In
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-xs text-[#5A5651]">
          Loading secure password reset session...
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
