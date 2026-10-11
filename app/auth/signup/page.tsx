"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { User, Mail, Phone, Lock, Eye, EyeOff, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useRegisterMutation } from "@/services/api/authApi";

const signupSchema = z
  .object({
    firstName: z.string().min(2, "First name is required."),
    lastName: z.string().min(2, "Last name is required."),
    email: z.string().email("Please provide a valid email address."),
    phone: z.string().min(10, "Please provide a valid phone or WhatsApp number."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Please confirm your password."),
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

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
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

  const onSubmit = async (data: SignupFormData) => {
    setErrorMessage(null);
    try {
      await registerUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: "CUSTOMER",
        termsAccepted: true,
      }).unwrap();

      router.push("/dashboard/customer");
    } catch (err: any) {
      setErrorMessage(
        err?.data?.message || err?.message || "Registration failed. An account with this email may already exist."
      );
    }
  };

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
          Track property inspections, download verification audits, and explore verified plots with confidence.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Signup Form */}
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
              placeholder="e.g. Chidi"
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
              placeholder="e.g. Okonkwo"
              {...register("lastName", { required: "Last name is required" })}
              className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
            />
            {errors.lastName && (
              <span className="text-[11px] text-red-500">{errors.lastName.message}</span>
            )}
          </div>
        </div>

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
            className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
          />
          {errors.email && (
            <span className="text-[11px] text-red-500">{errors.email.message}</span>
          )}
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            placeholder="+234 800 000 0000"
            {...register("phone", { required: "Phone number is required" })}
            className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none"
          />
          {errors.phone && (
            <span className="text-[11px] text-red-500">{errors.phone.message}</span>
          )}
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
            <Link href="/terms" className="text-[#0A6033] font-semibold underline">
              Terms of Service
            </Link>{" "}
            and acknowledge NIMI KINGS verified due diligence standards.
          </label>
        </div>
        {errors.termsAccepted && (
          <span className="text-[11px] text-red-500 block">{errors.termsAccepted.message}</span>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-3 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <span>{isLoading ? "Creating Account..." : "Register Customer Account"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Alternative Links */}
      <div className="mt-8 pt-6 border-t border-[#E8E4DC] space-y-3 text-center">
        <p className="text-xs text-[#5A5651]">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-bold text-[#0A6033] hover:underline">
            Sign In here
          </Link>
        </p>

        <p className="text-xs text-[#5A5651]">
          Are you a certified broker or surveyor?{" "}
          <Link href="/auth/register-agent" className="font-bold text-[#C9A84C] hover:underline">
            Register as Certified Agent
          </Link>
        </p>
      </div>
    </div>
  );
}