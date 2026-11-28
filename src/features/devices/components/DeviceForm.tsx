import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useRegisterDevice, useUpdateDevice } from "../hooks/useDevices";
import type { Device } from "../types/device.types";
export function DeviceForm({ initial }: { initial?: Device }) {
  const navigate = useNavigate(); const create = useRegisterDevice(); const update = useUpdateDevice();
  const [deviceId, setDeviceId] = useState(initial?.device_id ?? ""); const [name, setName] = useState(initial?.name ?? "");
  const [platform, setPlatform] = useState(initial?.platform ?? "web"); const [version, setVersion] = useState(initial?.app_version ?? "");
  const [pushToken, setPushToken] = useState(initial?.push_token ?? "");
  const busy = create.isPending || update.isPending;
  async function submit(event: FormEvent) { event.preventDefault(); try { if (initial) await update.mutateAsync({ id: initial.device_id, data: { name, app_version: version || null, push_token: pushToken || null } }); else await create.mutateAsync({ device_id: deviceId, name, platform, app_version: version || null, push_token: pushToken || null, metadata: {} }); navigate("/devices"); } catch { /* Mutation displays the API error. */ } }
  return <form onSubmit={submit} className="mx-auto max-w-xl space-y-4 p-6"><h1 className="text-2xl font-semibold">{initial ? "Edit device" : "Register device"}</h1>
    {!initial && <label className="block text-sm">Device ID<input required minLength={3} maxLength={200} value={deviceId} onChange={e => setDeviceId(e.target.value)} className="mt-1 w-full rounded-md border bg-background p-2" /></label>}
    <label className="block text-sm">Name<input required maxLength={120} value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full rounded-md border bg-background p-2" /></label>
    {!initial && <label className="block text-sm">Platform<input required maxLength={40} value={platform} onChange={e => setPlatform(e.target.value)} className="mt-1 w-full rounded-md border bg-background p-2" /></label>}
    <label className="block text-sm">App version<input value={version} onChange={e => setVersion(e.target.value)} className="mt-1 w-full rounded-md border bg-background p-2" /></label>
    <label className="block text-sm">Push token<input value={pushToken} onChange={e => setPushToken(e.target.value)} className="mt-1 w-full rounded-md border bg-background p-2" /></label>
    <div className="flex gap-2"><button disabled={busy} className="rounded-md bg-primary px-4 py-2 text-primary-foreground">{busy ? "Saving…" : "Save"}</button><button type="button" onClick={() => navigate("/devices")} className="rounded-md border px-4 py-2">Cancel</button></div>
  </form>;
}
