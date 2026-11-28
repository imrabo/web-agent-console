import { apiClient } from "@/lib/api/client";
import type { Conversation, CreateConversationInput, UpdateConversationInput } from "../types/conversation.types";
export const conversationsService = {
  list: () => apiClient.get<Conversation[]>("/conversations"),
  get: (id: number) => apiClient.get<Conversation>(`/conversations/${id}`),
  create: (data: CreateConversationInput) => apiClient.post<Conversation>("/conversations", data),
  update: (id: number, data: UpdateConversationInput) => apiClient.patch<Conversation>(`/conversations/${id}`, data),
  remove: (id: number) => apiClient.delete<void>(`/conversations/${id}`),
};
