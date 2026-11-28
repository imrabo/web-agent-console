import { z } from "zod";
export const createMessageSchema = z.object({
  conversation_id: z.number().int().positive(), workspace_id: z.number().int().positive(),
  role: z.enum(["user", "assistant", "system", "tool"]), content: z.string().min(1),
  status: z.enum(["pending", "streaming", "completed", "failed"]).default("completed"),
  token_usage: z.record(z.string(), z.unknown()).default({}), metadata: z.record(z.string(), z.unknown()).default({}),
});
export const updateMessageSchema = z.object({
  content: z.string().min(1).optional(), status: z.enum(["pending", "streaming", "completed", "failed"]).optional(),
  token_usage: z.record(z.string(), z.unknown()).optional(), metadata: z.record(z.string(), z.unknown()).optional(),
});
export type CreateMessageFormValues = z.infer<typeof createMessageSchema>;
export type UpdateMessageFormValues = z.infer<typeof updateMessageSchema>;
