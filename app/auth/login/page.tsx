"use client";

import React from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  UserCheck,
  ShieldCheck,
} from "lucide-react";
import { useLoginForm } from "@/hooks/useLoginForm";

export default function LoginPage() {
  const {
    form: {
      register,
      handleSubmit,
      formState: { errors },
    },
    showPassword,
    toggleShowPassword,
    loginError,
    unverifiedEmail,
    isLoading,
    onSubmit,
    setDemoPersona,
    launchDemoSession,
  } = useLoginForm();

  return (
    <div className="bg-white border border-[#E8E4DC] rounded-2xl p-7 sm:p-9 shadow-sm">
      {/* Title */}
      <div className="mb-6">
        <span className="eyebrow block text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
          Welcome Back
        </span>
        <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
          Sign In to Portal
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5651] font-sans">
          Access your saved properties, inspections, document verifications, and workspace.
        </p>
      </div>

      {/* Demo Credentials Quick Switcher */}
      <div className="mb-6 p-3 bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#5A5651] uppercase tracking-wider mb-2">
          <UserCheck className="w-3.5 h-3.5 text-[#0A6033]" />
          <span>Quick Persona Test</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#5A5651] font-semibold">Fill:</span>
            <button
              type="button"
              onClick={() => setDemoPersona("customer")}
              className="px-2 py-0.5 text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded text-[#1C1916] transition-colors"
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => setDemoPersona("agent")}
              className="px-2 py-0.5 text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded text-[#1C1916] transition-colors"
            >
              Agent
            </button>
            <button
              type="button"
              onClick={() => setDemoPersona("admin")}
              className="px-2 py-0.5 text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded text-[#1C1916] transition-colors"
            >
              Admin
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-[#0A6033] font-semibold">Demo:</span>
            <button
              type="button"
              onClick={() => launchDemoSession("customer")}
              className="px-2 py-0.5 text-xs font-semibold bg-[#0A6033]/10 text-[#0A6033] hover:bg-[#0A6033] hover:text-white rounded transition-colors"
              title="Direct preview for Customer Workspace"
            >
              Cust
            </button>
            <button
              type="button"
              onClick={() => launchDemoSession("agent")}
              className="px-2 py-0.5 text-xs font-semibold bg-[#0A6033]/10 text-[#0A6033] hover:bg-[#0A6033] hover:text-white rounded transition-colors"
              title="Direct preview for Agent Workspace"
            >
              Agent
            </button>
            <button
              type="button"
              onClick={() => launchDemoSession("admin")}
              className="px-2 py-0.5 text-xs font-semibold bg-[#0A6033]/10 text-[#0A6033] hover:bg-[#0A6033] hover:text-white rounded transition-colors"
              title="Direct preview for Admin Workspace"
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {loginError && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 space-y-2.5">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span>{loginError}</span>
          </div>

          {unverifiedEmail && (
            <div className="pt-1 pl-6">
              <Link
                href={`/auth/verify-email?email=${encodeURIComponent(
                  unverifiedEmail
                )}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0A6033] text-white font-bold text-xs hover:bg-[#147A43] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verify Email with 6-Digit Code</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5A5651] font-sans">
              Password
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-xs font-semibold text-[#0A6033] hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password")}
              className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 pr-10 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                errors.password
                  ? "border-red-400"
                  : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
            />
            <button
              type="button"
              onClick={toggleShowPassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5651] hover:text-[#1C1916] transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <span className="text-[11px] text-red-500 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Remember Me */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="rememberMe"
              {...register("rememberMe")}
              className="w-4 h-4 rounded text-[#0A6033] focus:ring-[#C9A84C] border-[#E8E4DC]"
            />
            <label
              htmlFor="rememberMe"
              className="text-xs text-[#5A5651] font-medium cursor-pointer"
            >
              Remember me on this trusted device
            </label>
          </div>

          <Link
            href="/auth/verify-email"
            className="text-xs font-semibold text-[#C9A84C] hover:underline"
          >
            Have a 6-digit code?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>{isLoading ? "Authenticating..." : "Login"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Alternative Links */}
      <div className="mt-7 pt-6 border-t border-[#E8E4DC] text-center space-y-2">
        <p className="text-xs text-[#5A5651]">
          Don&apos;t have an account yet?{" "}
          <Link
            href="/auth/signup"
            className="font-bold text-[#0A6033] hover:underline"
          >
            Register as Customer
          </Link>
        </p>
        <p className="text-xs text-[#5A5651]">
          Are you a certified broker or land surveyor?{" "}
          <Link
            href="/auth/register-agent"
            className="font-bold text-[#C9A84C] hover:underline"
          >
            Apply as Verified Agent
          </Link>
        </p>
      </div>
    </div>
  );
}
