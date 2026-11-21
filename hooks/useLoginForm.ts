"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "@/lib/features/auth/authApi";
import { setCredentials } from "@/lib/features/auth/authSlice";
import { RoleType } from "@/types/auth";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export interface UseLoginFormReturn {
  form: UseFormReturn<LoginFormData>;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  toggleShowPassword: () => void;
  loginError: string | null;
  unverifiedEmail: string | null;
  isLoading: boolean;
  onSubmit: (data: LoginFormData) => Promise<void>;
  setDemoPersona: (role: "customer" | "agent" | "admin") => void;
  launchDemoSession: (role: "customer" | "agent" | "admin") => void;
}

/**
 * Custom hook encapsulating login form state, validation, RTK Query mutation,
 * unverified email detection, and routing.
 */
export function useLoginForm(): UseLoginFormReturn {
  const router = useRouter();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const onSubmit = async (data: LoginFormData) => {
    setLoginError(null);
    setUnverifiedEmail(null);
    try {
      const res = await login({
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe,
      }).unwrap();

      const userRole = (res.user.roles[0] || "CUSTOMER") as RoleType;

      if (userRole === "ADMIN" || userRole === "SUPER_ADMIN") {
        router.push("/dashboard/admin");
      } else if (userRole === "AGENT") {
        router.push("/dashboard/agent");
      } else {
        router.push("/dashboard/customer");
      }
    } catch (err: any) {
      const msg = Array.isArray(err?.data?.message)
        ? err.data.message.join(". ")
        : err?.data?.message ||
          err?.message ||
          "Invalid credentials. Please verify your email and password.";

      setLoginError(msg);

      if (
        typeof msg === "string" &&
        (msg.toLowerCase().includes("not been verified") ||
          msg.toLowerCase().includes("verification code"))
      ) {
        setUnverifiedEmail(data.email.toLowerCase().trim());
      }
    }
  };

  const setDemoPersona = (role: "customer" | "agent" | "admin") => {
    if (role === "customer") {
      form.setValue("email", "customer@nimikingsltd.com");
      form.setValue("password", "Pass1234!");
    } else if (role === "agent") {
      form.setValue("email", "agent@nimikingsltd.com");
      form.setValue("password", "Pass1234!");
    } else {
      form.setValue("email", "admin@nimikingsltd.com");
      form.setValue("password", "Pass1234!");
    }
  };

  const launchDemoSession = (role: "customer" | "agent" | "admin") => {
    const demoProfiles = {
      customer: {
        id: "usr-demo-cust-001",
        firstName: "Chidi",
        lastName: "Okonkwo",
        email: "customer@nimikingsltd.com",
        phone: "+2348012345678",
        roles: ["CUSTOMER" as const],
      },
      agent: {
        id: "usr-demo-agent-001",
        firstName: "Amina",
        lastName: "Bello",
        email: "agent@nimikingsltd.com",
        phone: "+2348098765432",
        roles: ["AGENT" as const],
        agencyName: "Apex Corridors Realty",
      },
      admin: {
        id: "usr-demo-admin-001",
        firstName: "Attah",
        lastName: "Johnpaul",
        email: "admin@nimikingsltd.com",
        phone: "+2349049653231",
        roles: ["ADMIN" as const],
      },
    };

    const target = demoProfiles[role];
    dispatch(
      setCredentials({
        user: target,
        tokens: {
          accessToken: `demo-access-${role}-${Date.now()}`,
          refreshToken: `demo-refresh-${Date.now()}`,
          expiresIn: 3600,
        },
        rememberMe: true,
      })
    );

    if (role === "admin") router.push("/dashboard/admin");
    else if (role === "agent") router.push("/dashboard/agent");
    else router.push("/dashboard/customer");
  };

  return {
    form,
    showPassword,
    setShowPassword,
    toggleShowPassword,
    loginError,
    unverifiedEmail,
    isLoading,
    onSubmit,
    setDemoPersona,
    launchDemoSession,
  };
}
