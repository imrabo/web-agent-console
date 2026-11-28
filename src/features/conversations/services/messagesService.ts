import { apiClient } from "@/lib/api/client";

export type MessageRole = "system" | "user" | "assistant" | "tool";
export type MessageStatus = "pending" | "completed" | "failed";
export interface ChatMessageRecord {
  id: number;
  conversation_id: number;
  workspace_id: number;
  role: MessageRole;
  content: string;
  status: MessageStatus;
  token_usage: Record<string, unknown>;
  metadata: Record<string, unknown>;
  created_at: string;
}
export interface CreateMessageInput {
  conversation_id: number;
  workspace_id: number;
  role: MessageRole;
  content: string;
  status?: MessageStatus;
  token_usage?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}
export type UpdateMessageInput = Partial<Pick<ChatMessageRecord, "content" | "status" | "token_usage" | "metadata">>;

export const messagesService = {
  list: () => apiClient.get<ChatMessageRecord[]>("/messages"),
  get: (id: number) => apiClient.get<ChatMessageRecord>(`/messages/${id}`),
  create: (data: CreateMessageInput) => apiClient.post<ChatMessageRecord>("/messages", data),
  update: (id: number, data: UpdateMessageInput) => apiClient.patch<ChatMessageRecord>(`/messages/${id}`, data),
  remove: (id: number) => apiClient.delete<void>(`/messages/${id}`),
};
