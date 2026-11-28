import { apiClient, setAccessToken } from "@/lib/api/client";
import type { UserType } from "@/features/users";
import type { RegistrationRequest, LoginRequest, AuthResponse } from "../types/auth.types";

type BackendUser = {
  id: number | string;
  name: string;
  email: string;
  phone_number?: string | null;
  created_at: string;
  updated_at?: string;
};
type TokenResponse = { access_token: string; token_type: string };
type MessageResponse = { message: string; email?: string; requires_email_verification?: boolean };

const mapUser = (user: BackendUser): UserType => ({
  id: String(user.id), fullName: user.name, email: user.email,
  mobileNo: user.phone_number ?? "", membershipType: "FREE" as UserType["membershipType"],
  isActive: true, isExpert: false, status: "ACTIVE" as UserType["status"],
  gender: "OTHER" as UserType["gender"], dateOfBirth: new Date(0),
  createdAt: new Date(user.created_at),
});

async function login(data: LoginRequest): Promise<AuthResponse> {
  const tokens = await apiClient.post<TokenResponse>("/auth-user/login", {
    email: data.email.trim(), password: data.password,
  });
  setAccessToken(tokens.access_token);
  try {
    const user = await apiClient.get<BackendUser>("/auth-user/me");
    return { user: mapUser(user), accessToken: tokens.access_token };
  } catch (error) {
    setAccessToken(null);
    throw error;
  }
}

export const authService = {
  async register(data: RegistrationRequest): Promise<MessageResponse> {
    return apiClient.post<MessageResponse>("/auth-user/register", {
      name: data.fullName.trim(),
      email: data.email.trim(),
      password: data.password,
      phone_number: data.mobileNo.trim() || null,
    });
  },
  login,
  async verifyEmail(email: string, otp: string) {
    return apiClient.post<MessageResponse>("/auth-user/verify-email", { email: email.trim(), otp });
  },
  async resendVerification(email: string) {
    return apiClient.post<MessageResponse>("/auth-user/resend-verification", { email: email.trim() });
  },
  async forgotPassword(email: string) {
    return apiClient.post<MessageResponse>("/auth-user/forgot-password", { email: email.trim() });
  },
  async resetPassword(email: string, otp: string, newPassword: string) {
    return apiClient.post<MessageResponse>("/auth-user/reset-password", {
      email: email.trim(), otp, new_password: newPassword,
    });
  },
  async initialize() {
    const token = await apiClient.refreshSession();
    if (!token) return null;
    return mapUser(await apiClient.get<BackendUser>("/auth-user/me"));
  },
  async logout() {
    try { await apiClient.post("/auth-user/logout", {}); }
    finally { setAccessToken(null); }
  },
  async logoutAll() {
    try { await apiClient.post("/auth-user/logout-all", {}); }
    finally { setAccessToken(null); }
  },
  async getCurrentUser() {
    return mapUser(await apiClient.get<BackendUser>("/auth-user/me"));
  },
};
