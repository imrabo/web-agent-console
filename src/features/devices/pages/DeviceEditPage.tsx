import { useParams } from "react-router-dom";
import { DeviceForm } from "../components/DeviceForm";
import { useDevice } from "../hooks/useDevices";
export default function DeviceEditPage() {
  const id = decodeURIComponent(useParams().id ?? "");
  const query = useDevice(id);
  if (query.isLoading) return <p className="p-6">Loading device…</p>;
  if (query.isError || !query.data) return <p role="alert" className="p-6 text-destructive">{query.error?.message ?? "Device not found."}</p>;
  return <DeviceForm initial={query.data} />;
}
