export type RoleType =
  | "CUSTOMER"
  | "AGENT"
  | "ADMIN"
  | "SUPER_ADMIN"
  | "PROPERTY_MANAGER"
  | "VERIFICATION_OFFICER";

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  status?: string;
  roles: RoleType[];
  agencyName?: string;
  avatarUrl?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType?: string;
  expiresIn?: number | string;
}

export interface AuthResponse {
  user: AuthUser;
  tokens: AuthTokens;
  message?: string;
}

export interface RegisterResponse {
  message: string;
  user: AuthUser;
  tokens?: AuthTokens;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword?: string;
  role?: RoleType;
  termsAccepted: boolean;
}

export interface AgentRegisterPayload extends RegisterPayload {
  agencyName: string;
  operatingState: string;
  specialization: string;
  licenseNumber?: string;
}

export interface VerifyEmailPayload {
  email: string;
  code: string;
}

export interface ResendVerificationPayload {
  email: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword?: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}

export interface ActiveSessionItem {
  id: string;
  device: string;
  ipAddress: string;
  createdAt: string;
  lastUsedAt: string;
  expiresAt: string;
}

export interface ActiveSessionsResponse {
  count: number;
  data: ActiveSessionItem[];
}
