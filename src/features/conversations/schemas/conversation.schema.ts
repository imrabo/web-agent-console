import { z } from "zod";
export const createConversationSchema = z.object({
  workspace_id: z.number().int().positive(), agent_id: z.number().int().positive(), created_by: z.number().int().positive(),
  title: z.string().min(1).max(255).default("New Chat"), summary: z.string().max(2000).default(""),
  status: z.enum(["active", "archived"]).default("active"), pinned: z.boolean().default(false),
});
export const updateConversationSchema = z.object({
  agent_id: z.number().int().positive().optional(), title: z.string().min(1).max(255).optional(),
  summary: z.string().max(2000).optional(), status: z.enum(["active", "archived"]).optional(),
  pinned: z.boolean().optional(), last_message_at: z.string().datetime().optional(),
  message_count: z.number().int().nonnegative().optional(), token_count: z.number().int().nonnegative().optional(),
});
export type CreateConversationFormValues = z.infer<typeof createConversationSchema>;
export type UpdateConversationFormValues = z.infer<typeof updateConversationSchema>;
