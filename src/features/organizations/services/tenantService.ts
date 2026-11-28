import type { Entitlement, OrganizationSummary, UsageSummary, WorkspaceSummary } from "../types/tenant.types";

const unavailable = () => new Error("Organization, workspace-list, entitlement, and usage endpoints are not present in the supplied backend OpenAPI specification. Workspace IDs must be provided by an available source until these routes are added.");

export const tenantService = {
  async getMyOrganizations(): Promise<OrganizationSummary[]> { throw unavailable(); },
  async getOrganizationWorkspaces(_organizationId: string): Promise<WorkspaceSummary[]> { throw unavailable(); },
  async getEntitlements(_organizationId: string): Promise<Entitlement[]> { throw unavailable(); },
  async getUsage(_organizationId: string): Promise<UsageSummary> { throw unavailable(); },
};
