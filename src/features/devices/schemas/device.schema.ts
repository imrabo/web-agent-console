import { z } from "zod";
export const createDeviceSchema = z.object({
  device_id: z.string().min(3).max(200),
  name: z.string().min(1).max(120),
  platform: z.string().min(1).max(40),
  app_version: z.string().nullable().optional(),
  push_token: z.string().nullable().optional(),
  metadata: z.record(z.string(), z.unknown()).default({}),
});
export const updateDeviceSchema = z.object({
  name: z.string().nullable().optional(),
  app_version: z.string().nullable().optional(),
  push_token: z.string().nullable().optional(),
  metadata: z.record(z.string(), z.unknown()).nullable().optional(),
});
export type CreateDeviceFormValues = z.infer<typeof createDeviceSchema>;
export type UpdateDeviceFormValues = z.infer<typeof updateDeviceSchema>;
