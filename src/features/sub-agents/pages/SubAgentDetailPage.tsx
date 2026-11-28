import { Link, useParams } from "react-router-dom";
import { useSubAgent } from "../hooks/useSubAgents";
export default function SubAgentDetailPage() {
  const id = Number(useParams().id); const query = useSubAgent(id);
  if (query.isLoading) return <p className="p-6">Loading sub-agent…</p>;
  if (query.isError || !query.data) return <p role="alert" className="p-6 text-destructive">{query.error?.message ?? "Sub-agent not found."}</p>;
  const agent = query.data;
  return <section className="max-w-3xl space-y-4 p-6"><div className="flex justify-between"><h1 className="text-2xl font-semibold">{agent.name}</h1><Link className="underline" to={`/sub-agents/${id}/edit`}>Edit</Link></div><p>{agent.description}</p><dl className="grid grid-cols-2 gap-3 rounded-lg border p-4 text-sm"><dt>Slug</dt><dd>{agent.slug}</dd><dt>Model</dt><dd>{agent.model}</dd><dt>Temperature</dt><dd>{agent.temperature}</dd><dt>Max tokens</dt><dd>{agent.max_tokens ?? "Provider default"}</dd><dt>Status</dt><dd>{agent.enabled ? "Enabled" : "Disabled"}</dd><dt>Default</dt><dd>{agent.is_default ? "Yes" : "No"}</dd></dl><h2 className="font-medium">System prompt</h2><pre className="whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm">{agent.system_prompt}</pre><Link to="/sub-agents" className="text-sm underline">Back to sub-agents</Link></section>;
}
