import type { ICommunity } from "../types";

const unavailable = () => new Error("Community CRUD endpoints are not present in the supplied backend OpenAPI specification. This feature requires backend community routes.");

export const communitiesService = {
  async fetchOrganizations(): Promise<ICommunity[]> { throw unavailable(); },
  async fetchCommunityById(_id: string): Promise<ICommunity> { throw unavailable(); },
  async createCommunity(_data: Omit<ICommunity, "id" | "createdAt" | "updatedAt">): Promise<ICommunity> { throw unavailable(); },
  async updateCommunity(_id: string, _data: Partial<ICommunity>): Promise<ICommunity> { throw unavailable(); },
  async deleteCommunity(_id: string): Promise<void> { throw unavailable(); },
};
