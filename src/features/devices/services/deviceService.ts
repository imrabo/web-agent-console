import { apiClient } from "@/lib/api/client";
import type { CreateDeviceInput, Device, UpdateDeviceInput } from "../types/device.types";
const BASE = "/devices";
export const deviceService = {
  list: () => apiClient.get<Device[]>(BASE),
  get: (id: string) => apiClient.get<Device>(`${BASE}/${encodeURIComponent(id)}`),
  register: (data: CreateDeviceInput) => apiClient.post<Device>(BASE, data),
  update: (id: string, data: UpdateDeviceInput) => apiClient.patch<Device>(`${BASE}/${encodeURIComponent(id)}`, data),
  revoke: (id: string) => apiClient.delete<void>(`${BASE}/${encodeURIComponent(id)}`),
};
