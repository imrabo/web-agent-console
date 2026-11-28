import { useAuth } from "@/features/auth/hooks/useAuth";
import { SubAgentForm } from "../components/SubAgentForm";
export default function SubAgentCreatePage() {
  const { user } = useAuth();
  const workspaceId = Number(localStorage.getItem("imrabo.activeWorkspaceId") || 0);
  if (!Number.isSafeInteger(workspaceId) || workspaceId <= 0) return <p className="p-6 text-destructive">Select a workspace before creating a sub-agent. The API contract does not expose a workspace discovery endpoint.</p>;
  const userId = Number(user?.id);
  if (!Number.isSafeInteger(userId) || userId <= 0) return <p className="p-6 text-destructive">A valid signed-in user is required to create a sub-agent.</p>;
  return <SubAgentForm workspaceId={workspaceId} userId={userId} />;
}
