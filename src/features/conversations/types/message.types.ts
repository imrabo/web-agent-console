export type MessageRole = "user" | "assistant" | "system" | "tool";
export type MessageStatus = "pending" | "streaming" | "completed" | "failed";
export interface ChatMessageRecord {
  id: number; conversation_id: number; workspace_id: number; role: MessageRole; content: string;
  status: MessageStatus; token_usage: Record<string, unknown>; metadata: Record<string, unknown>; created_at: string;
}
export interface CreateMessageInput { conversation_id: number; workspace_id: number; role: MessageRole; content: string; status?: MessageStatus; token_usage?: Record<string, unknown>; metadata?: Record<string, unknown>; }
export type UpdateMessageInput = Partial<Pick<ChatMessageRecord, "content" | "status" | "token_usage" | "metadata">>;
