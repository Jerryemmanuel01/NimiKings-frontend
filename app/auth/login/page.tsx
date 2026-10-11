"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight, UserCheck } from "lucide-react";
import { useLoginMutation } from "@/services/api/authApi";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
  rememberMe: z.boolean().optional(),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [login, { isLoading, error }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoginError(null);
    try {
      const res = await login({
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe,
      }).unwrap();

      const userRole = res.user.roles[0] || "CUSTOMER";

      // Redirect to the appropriate workspace or catalog
      if (userRole === "ADMIN") {
        router.push("/dashboard/admin");
      } else if (userRole === "AGENT") {
        router.push("/dashboard/agent");
      } else {
        router.push("/dashboard/customer");
      }
    } catch (err: any) {
      setLoginError(
        err?.data?.message || err?.message || "Invalid credentials. Please verify your email and password."
      );
    }
  };

  // Helper for quick testing of personas
  const setDemoPersona = (role: "customer" | "agent" | "admin") => {
    if (role === "customer") {
      setValue("email", "customer@nimikingsltd.com");
      setValue("password", "Pass1234!");
    } else if (role === "agent") {
      setValue("email", "agent@nimikingsltd.com");
      setValue("password", "Pass1234!");
    } else {
      setValue("email", "admin@nimikingsltd.com");
      setValue("password", "Pass1234!");
    }
  };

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
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDemoPersona("customer")}
            className="px-2.5 py-1 text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-lg text-[#1C1916] transition-colors"
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setDemoPersona("agent")}
            className="px-2.5 py-1 text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-lg text-[#1C1916] transition-colors"
          >
            Agent
          </button>
          <button
            type="button"
            onClick={() => setDemoPersona("admin")}
            className="px-2.5 py-1 text-xs font-semibold bg-white border border-[#E8E4DC] hover:border-[#0A6033] rounded-lg text-[#1C1916] transition-colors"
          >
            Admin
          </button>
        </div>
      </div>

      {loginError && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{loginError}</span>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#C9A84C]" />
            Email Address
          </label>
          <input
            type="email"
            placeholder="you@email.com"
            {...register("email", { required: "Email is required" })}
            className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${errors.email ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
              }`}
          />
          {errors.email && (
            <span className="text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#C9A84C]" />
              Password
            </label>
            <Link
              href="/auth/forgot-password"
              className="text-xs font-semibold text-[#0A6033] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password", { required: "Password is required" })}
              className={`w-full bg-[#FAF9F5] border rounded-xl px-3.5 py-2.5 pr-10 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${errors.password ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
                }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B9490] hover:text-[#1C1916]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <span className="text-[11px] text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Remember Me */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="rememberMe"
            {...register("rememberMe")}
            className="w-4 h-4 accent-[#0A6033] rounded"
          />
          <label htmlFor="rememberMe" className="text-xs text-[#5A5651] select-none cursor-pointer">
            Remember this session on this device
          </label>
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

      {/* Alternative Onboarding Links */}
      <div className="mt-8 pt-6 border-t border-[#E8E4DC] space-y-3 text-center">
        <p className="text-xs text-[#5A5651]">
          Don&apos;t have an account yet?{" "}
          <Link href="/auth/signup" className="font-bold text-[#0A6033] hover:underline">
            Register as Customer
          </Link>
        </p>
        <p className="text-xs text-[#5A5651]">
          Are you a certified broker or land surveyor?{" "}
          <Link href="/auth/register-agent" className="font-bold text-[#C9A84C] hover:underline">
            Join as Verified Agent
          </Link>
        </p>
      </div>
    </div>
  );
}