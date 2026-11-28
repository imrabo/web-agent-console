import { useParams } from "react-router-dom";
import { SubAgentForm } from "../components/SubAgentForm";
import { useSubAgent } from "../hooks/useSubAgents";
export default function SubAgentEditPage() {
  const id = Number(useParams().id);
  const query = useSubAgent(id);
  if (query.isLoading) return <p className="p-6">Loading sub-agent…</p>;
  if (query.isError || !query.data) return <p role="alert" className="p-6 text-destructive">{query.error?.message ?? "Sub-agent not found."}</p>;
  return <SubAgentForm initial={query.data} workspaceId={query.data.workspace_id} userId={query.data.created_by} />;
}
