"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft, LogIn, Compass } from "lucide-react";
import { useAppSelector } from "@/lib/store";

export default function UnauthorizedPage() {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1C1916] flex flex-col items-center justify-center p-6 sm:p-10">
      <div className="max-w-md w-full bg-white border border-[#E8E4DC] rounded-2xl p-8 sm:p-10 shadow-lg text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-8 h-8 text-[#C9A84C]" />
        </div>

        <div>
          <span className="eyebrow block text-xs font-bold uppercase tracking-widest text-[#C9A84C] mb-1">
            Access Restricted
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl text-[#1C1916] mb-2">
            Permissions Required
          </h1>
          <p className="text-xs sm:text-sm text-[#5A5651] leading-relaxed">
            The workspace or resource you requested requires specific permissions
            {user ? ` that are not granted to your current role (${user.roles.join(", ")}).` : " or an active authenticated session."}
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-3">
          <Link
            href="/auth/login"
            className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Different Account</span>
          </Link>

          <Link
            href="/properties"
            className="w-full py-2.5 rounded-xl font-semibold text-xs text-[#0A6033] bg-[#FAF9F5] hover:bg-[#E8E4DC] border border-[#E8E4DC] transition-colors flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Properties Network</span>
          </Link>

          <Link
            href="/"
            className="text-xs font-semibold text-[#9B9490] hover:text-[#1C1916] pt-1"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
