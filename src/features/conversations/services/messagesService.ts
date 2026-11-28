import { apiClient } from "@/lib/api/client";
import type { ChatMessageRecord, CreateMessageInput, UpdateMessageInput } from "../types/message.types";
export const messagesService = {
  list: () => apiClient.get<ChatMessageRecord[]>("/messages"),
  listForConversation: async (conversationId: number) => (await apiClient.get<ChatMessageRecord[]>("/messages")).filter(message => message.conversation_id === conversationId),
  get: (id: number) => apiClient.get<ChatMessageRecord>(`/messages/${id}`),
  create: (data: CreateMessageInput) => apiClient.post<ChatMessageRecord>("/messages", data),
  update: (id: number, data: UpdateMessageInput) => apiClient.patch<ChatMessageRecord>(`/messages/${id}`, data),
  remove: (id: number) => apiClient.delete<void>(`/messages/${id}`),
};
