export interface Device {
  device_id: string;
  name: string;
  platform: string;
  app_version?: string | null;
  push_token?: string | null;
  metadata?: Record<string, unknown>;
  last_seen_at?: string | null;
  created_at?: string;
}
export interface CreateDeviceInput {
  device_id: string;
  name: string;
  platform: string;
  app_version?: string | null;
  push_token?: string | null;
  metadata?: Record<string, unknown>;
}
export interface UpdateDeviceInput {
  name?: string | null;
  app_version?: string | null;
  push_token?: string | null;
  metadata?: Record<string, unknown> | null;
}
