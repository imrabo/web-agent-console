import { z } from "zod";

export const createSubAgentSchema = z.object({
  workspace_id: z.number().int().positive(),
  name: z.string().min(2).max(150),
  slug: z.string().min(2).max(150).regex(/^[a-z0-9-]+$/),
  description: z.string().max(1000).default(""),
  system_prompt: z.string().min(1),
  icon: z.string().max(255).default(""),
  color: z.string().max(50).default(""),
  model: z.string().min(1).max(100),
  temperature: z.number().min(0).max(2).default(0.3),
  max_tokens: z.number().int().positive().nullable().optional(),
  enabled: z.boolean().default(true),
  is_default: z.boolean().default(false),
  created_by: z.number().int().positive(),
});
export const updateSubAgentSchema = createSubAgentSchema.omit({ workspace_id: true, created_by: true }).partial().extend({ updated_by: z.number().int().positive().optional() });
export type CreateSubAgentFormValues = z.infer<typeof createSubAgentSchema>;
export type UpdateSubAgentFormValues = z.infer<typeof updateSubAgentSchema>;
