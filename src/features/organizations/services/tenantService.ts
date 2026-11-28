import type { Entitlement, OrganizationSummary, UsageSummary, WorkspaceSummary } from "../types/tenant.types";

const unavailable = (): never => {
  throw new Error("Organization, workspace-list, entitlement, and usage endpoints are not present in the supplied backend OpenAPI specification. Workspace IDs must be provided by an available source until these routes are added.");
};

export const tenantService = {
  getMyOrganizations(): Promise<OrganizationSummary[]> { return Promise.reject(unavailable()); },
  getOrganizationWorkspaces(_organizationId: string): Promise<WorkspaceSummary[]> { return Promise.reject(unavailable()); },
  getEntitlements(_organizationId: string): Promise<Entitlement[]> { return Promise.reject(unavailable()); },
  getUsage(_organizationId: string): Promise<UsageSummary> { return Promise.reject(unavailable()); },
};
