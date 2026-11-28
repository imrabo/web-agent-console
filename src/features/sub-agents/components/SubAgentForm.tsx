import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateSubAgent, useUpdateSubAgent } from "../hooks/useSubAgents";
import type { SubAgent } from "../types/subAgent.types";

export function SubAgentForm({ initial, workspaceId, userId }: { initial?: SubAgent; workspaceId: number; userId: number }) {
  const navigate = useNavigate();
  const create = useCreateSubAgent();
  const update = useUpdateSubAgent();
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [systemPrompt, setSystemPrompt] = useState(initial?.system_prompt ?? "");
  const [model, setModel] = useState(initial?.model ?? "gpt-4o-mini");
  const [temperature, setTemperature] = useState(initial?.temperature ?? 0.3);
  const [enabled, setEnabled] = useState(initial?.enabled ?? true);
  useEffect(() => { if (!slug && name) setSlug(name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")); }, [name, slug]);
  const busy = create.isPending || update.isPending;
  async function submit(event: FormEvent) {
    event.preventDefault();
    const payload = { name, slug, description, system_prompt: systemPrompt, model, temperature, enabled };
    try {
      if (initial) await update.mutateAsync({ id: initial.id, data: { ...payload, updated_by: userId } });
      else await create.mutateAsync({ ...payload, workspace_id: workspaceId, created_by: userId });
      navigate("/sub-agents");
    } catch { /* Mutation displays the API error. */ }
  }
  return <form onSubmit={submit} className="mx-auto max-w-2xl space-y-4 p-6">
    <h1 className="text-2xl font-semibold">{initial ? "Edit sub-agent" : "Create sub-agent"}</h1>
    <label className="block text-sm">Name<input className="mt-1 w-full rounded-md border bg-background p-2" required minLength={2} value={name} onChange={e => { setName(e.target.value); if (!initial) setSlug(e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")); }} /></label>
    <label className="block text-sm">Slug<input className="mt-1 w-full rounded-md border bg-background p-2" required pattern="[a-z0-9-]+" value={slug} onChange={e => setSlug(e.target.value)} /></label>
    <label className="block text-sm">Description<textarea className="mt-1 w-full rounded-md border bg-background p-2" maxLength={1000} value={description} onChange={e => setDescription(e.target.value)} /></label>
    <label className="block text-sm">System prompt<textarea className="mt-1 min-h-32 w-full rounded-md border bg-background p-2" required value={systemPrompt} onChange={e => setSystemPrompt(e.target.value)} /></label>
    <label className="block text-sm">Model<input className="mt-1 w-full rounded-md border bg-background p-2" required value={model} onChange={e => setModel(e.target.value)} /></label>
    <label className="block text-sm">Temperature (0–2)<input className="mt-1 w-full rounded-md border bg-background p-2" type="number" min="0" max="2" step="0.1" value={temperature} onChange={e => setTemperature(Number(e.target.value))} /></label>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} /> Enabled</label>
    <div className="flex gap-2"><button disabled={busy} className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50">{busy ? "Saving…" : "Save"}</button><button type="button" onClick={() => navigate("/sub-agents")} className="rounded-md border px-4 py-2">Cancel</button></div>
  </form>;
}
