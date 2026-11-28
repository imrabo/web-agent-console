import { apiClient } from "@/lib/api/client";
import type { CreateUserFormValues, EditUserFormValues } from "../schemas";
import type { UserType } from "../types";

type BackendUser = {
  id: number | string;
  name: string;
  email: string;
  phone_number: string | null;
  created_at: string;
  updated_at: string;
};

const mapUser = (user: BackendUser): UserType => ({
  id: String(user.id),
  fullName: user.name,
  email: user.email,
  mobileNo: user.phone_number ?? "",
  membershipType: "FREE" as UserType["membershipType"],
  isActive: true,
  isExpert: false,
  status: "ACTIVE" as UserType["status"],
  gender: "OTHER" as UserType["gender"],
  dateOfBirth: new Date(0),
  createdAt: new Date(user.created_at),
});

export const usersService = {
  async fetchUsers(params?: { skip?: number; limit?: number }) {
    return (await apiClient.get<BackendUser[]>("/users", { skip: params?.skip ?? 0, limit: params?.limit ?? 50 })).map(mapUser);
  },
  async fetchUserById(id: string) {
    return mapUser(await apiClient.get<BackendUser>(`/users/${encodeURIComponent(id)}`));
  },
  async createUser(data: CreateUserFormValues) {
    return mapUser(await apiClient.post<BackendUser>("/users", {
      name: data.fullName,
      email: data.email,
      phone_number: data.mobileNo || null,
    }));
  },
  async updateUser(id: string, data: Partial<EditUserFormValues>) {
    const payload: Record<string, unknown> = {};
    if (data.fullName !== undefined) payload.name = data.fullName;
    if (data.email !== undefined) payload.email = data.email;
    if (data.mobileNo !== undefined) payload.phone_number = data.mobileNo || null;
    return mapUser(await apiClient.patch<BackendUser>(`/users/${encodeURIComponent(id)}`, payload));
  },
  deleteUser(id: string) {
    return apiClient.delete<void>(`/users/${encodeURIComponent(id)}`);
  },
  async updateUserStatus(
    id: string,
    status: UserType["status"],
    adminDetails: { adminId: string; adminName: string; reason?: string },
  ): Promise<UserType> {
    // Keep the frontend mutation contract typed while refusing to call an
    // endpoint that is not present in the backend OpenAPI specification.
    void id;
    void status;
    void adminDetails;
    throw new Error("User suspension/status updates are not exposed by the current backend OpenAPI contract.");
  },
  updateUserPreferences() {
    throw new Error("User preferences are not exposed by the current backend OpenAPI contract.");
  },
  updateUserChildren() {
    throw new Error("User children are not exposed by the current backend OpenAPI contract.");
  },
  updateCoinBalance() {
    throw new Error("Coin balance operations are not exposed by the current backend OpenAPI contract.");
  },
};
export default usersService;
