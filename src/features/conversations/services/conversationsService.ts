import { apiClient } from "@/lib/api/client";

export type ConversationStatus = "active" | "archived" | "deleted";
export interface Conversation {
  id: number;
  workspace_id: number;
  agent_id: number;
  title: string;
  summary: string;
  status: ConversationStatus;
  pinned: boolean;
  last_message_at: string;
  message_count: number;
  token_count: number;
  created_by: number;
  created_at: string;
  updated_at: string;
}
export interface CreateConversationInput {
  workspace_id: number;
  agent_id: number;
  created_by: number;
  title?: string;
  summary?: string;
  status?: ConversationStatus;
  pinned?: boolean;
}
export type UpdateConversationInput = Partial<Pick<Conversation, "agent_id" | "title" | "summary" | "status" | "pinned" | "last_message_at" | "message_count" | "token_count">>;

export const conversationsService = {
  list: () => apiClient.get<Conversation[]>("/conversations"),
  get: (id: number) => apiClient.get<Conversation>(`/conversations/${id}`),
  create: (data: CreateConversationInput) => apiClient.post<Conversation>("/conversations", data),
  update: (id: number, data: UpdateConversationInput) => apiClient.patch<Conversation>(`/conversations/${id}`, data),
  remove: (id: number) => apiClient.delete<void>(`/conversations/${id}`),
};
