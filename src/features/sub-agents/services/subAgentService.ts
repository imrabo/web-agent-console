import { apiClient } from "@/lib/api/client";
import type { CreateSubAgentInput, SubAgent, UpdateSubAgentInput } from "../types/subAgent.types";

const BASE = "/sub-agents/agents";
export const subAgentService = {
  list: () => apiClient.get<SubAgent[]>(BASE),
  get: (id: number) => apiClient.get<SubAgent>(`${BASE}/${id}`),
  create: (data: CreateSubAgentInput) => apiClient.post<SubAgent>(BASE, data),
  update: (id: number, data: UpdateSubAgentInput) => apiClient.patch<SubAgent>(`${BASE}/${id}`, data),
  remove: (id: number) => apiClient.delete<void>(`${BASE}/${id}`),
};
