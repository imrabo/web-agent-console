import { Link, useParams } from "react-router-dom";
import { useDevice } from "../hooks/useDevices";
export default function DeviceDetailPage() {
  const id = decodeURIComponent(useParams().id ?? ""); const query = useDevice(id);
  if (query.isLoading) return <p className="p-6">Loading device…</p>;
  if (query.isError || !query.data) return <p role="alert" className="p-6 text-destructive">{query.error?.message ?? "Device not found."}</p>;
  const device = query.data;
  return <section className="max-w-2xl space-y-4 p-6"><header className="flex justify-between"><h1 className="text-2xl font-semibold">{device.name}</h1><Link className="underline" to={`/devices/${encodeURIComponent(id)}/edit`}>Edit</Link></header><dl className="grid grid-cols-2 gap-3 rounded-lg border p-4 text-sm"><dt>Device ID</dt><dd className="break-all">{device.device_id}</dd><dt>Platform</dt><dd>{device.platform}</dd><dt>App version</dt><dd>{device.app_version || "—"}</dd><dt>Last seen</dt><dd>{device.last_seen_at ? new Date(device.last_seen_at).toLocaleString() : "—"}</dd><dt>Created</dt><dd>{device.created_at ? new Date(device.created_at).toLocaleString() : "—"}</dd></dl><Link to="/devices" className="text-sm underline">Back to devices</Link></section>;
}
