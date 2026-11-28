export interface SubAgent {
  id: number;
  workspace_id: number;
  name: string;
  slug: string;
  description: string;
  system_prompt: string;
  icon: string;
  color: string;
  model: string;
  temperature: number;
  max_tokens: number | null;
  enabled: boolean;
  is_default: boolean;
  created_by: number;
  updated_by: number | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
export interface CreateSubAgentInput {
  workspace_id: number;
  name: string;
  slug: string;
  description?: string;
  system_prompt: string;
  icon?: string;
  color?: string;
  model: string;
  temperature?: number;
  max_tokens?: number | null;
  enabled?: boolean;
  is_default?: boolean;
  created_by: number;
}
export type UpdateSubAgentInput = Partial<Omit<CreateSubAgentInput, "workspace_id" | "created_by">> & { updated_by?: number };
