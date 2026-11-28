import { apiClient } from "@/lib/api/client";
import type { Agent, AgentCategory, AgentRegistration, AgentWaitlist } from "@/features/agents/types";

type BackendAgent = {
  id: number | string;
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
};

const mapAgent = (agent: BackendAgent): Agent => ({
  id: String(agent.id),
  title: agent.name,
  description: agent.description,
  organizerName: "",
  organizerId: String(agent.created_by),
  workspaceId: agent.workspace_id,
  category: "AI agent",
  date: "",
  time: "",
  locationName: "",
  latitude: 0,
  longitude: 0,
  maxRegistrations: 0,
  registrationsCount: 0,
  waitlistCount: 0,
  status: agent.enabled ? "Active" : "Cancelled",
  createdAt: new Date(agent.created_at),
  updatedAt: new Date(agent.updated_at),
});

async function getWorkspaceId(): Promise<number> {
  const stored = localStorage.getItem("imrabo.activeWorkspaceId");
  if (stored && /^\d+$/.test(stored)) return Number(stored);
  throw new Error("Select or create a workspace before creating an agent. The current OpenAPI contract does not expose a workspace-list endpoint.");
}

async function getCurrentUserId(): Promise<number> {
  const user = await apiClient.get<{ id: number | string }>("/auth-user/me");
  return Number(user.id);
}

export const agentsService = {
  async fetchAgents() {
    return (await apiClient.get<BackendAgent[]>("/agents")).map(mapAgent);
  },
  async fetchAgentById(id: string) {
    return mapAgent(await apiClient.get<BackendAgent>(`/agents/${encodeURIComponent(id)}`));
  },
  async fetchCategories(): Promise<AgentCategory[]> {
    return [];
  },
  async fetchRegistrations(_id: string): Promise<AgentRegistration[]> {
    throw new Error("Agent registrations are not supported by the current backend OpenAPI contract.");
  },
  async fetchWaitlist(_id: string): Promise<AgentWaitlist[]> {
    throw new Error("Agent waitlists are not supported by the current backend OpenAPI contract.");
  },
  async createAgent(data: Omit<Agent, "id" | "createdAt" | "updatedAt" | "registrationsCount" | "waitlistCount" | "status">) {
    const workspace_id = await getWorkspaceId();
    const created_by = await getCurrentUserId();
    const slug = data.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return mapAgent(await apiClient.post<BackendAgent>("/agents", {
      workspace_id,
      name: data.title,
      slug,
      description: data.description ?? "",
      system_prompt: data.description || `You are ${data.title}. Be helpful, accurate, and concise.`,
      icon: "",
      color: "",
      model: "gpt-4o-mini",
      temperature: 0.3,
      max_tokens: null,
      enabled: true,
      is_default: false,
      created_by,
    }));
  },
  async updateAgent(id: string, data: Partial<Agent>) {
    const patch: Record<string, unknown> = {};
    if (data.title !== undefined) {
      patch.name = data.title;
      patch.slug = data.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }
    if (data.description !== undefined) patch.description = data.description;
    return mapAgent(await apiClient.patch<BackendAgent>(`/agents/${encodeURIComponent(id)}`, patch));
  },
  deleteAgent(id: string) {
    return apiClient.delete<void>(`/agents/${encodeURIComponent(id)}`);
  },
};
export default agentsService;
