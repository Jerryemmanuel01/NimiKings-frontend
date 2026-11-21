"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthSession } from "@/hooks/useAuthSession";

export default function DashboardIndexPage() {
  const router = useRouter();
  const { isAuthenticated, portalHref } = useAuthSession();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/auth/login");
    } else {
      router.replace(portalHref);
    }
  }, [isAuthenticated, portalHref, router]);

  return (
    <div className="min-h-[400px] flex items-center justify-center text-xs text-[#5A5651]">
      Redirecting to your authorized workspace...
    </div>
  );
}
