import type { ICommunity } from "../types";

const unavailable = (): never => {
  throw new Error("Community CRUD endpoints are not present in the supplied backend OpenAPI specification. This feature requires backend community routes.");
};

export const communitiesService = {
  fetchOrganizations(): Promise<ICommunity[]> { return Promise.reject(unavailable()); },
  fetchCommunityById(_id: string): Promise<ICommunity> { return Promise.reject(unavailable()); },
  createCommunity(_data: Omit<ICommunity, "id" | "createdAt" | "updatedAt">): Promise<ICommunity> { return Promise.reject(unavailable()); },
  updateCommunity(_id: string, _data: Partial<ICommunity>): Promise<ICommunity> { return Promise.reject(unavailable()); },
  deleteCommunity(_id: string): Promise<void> { return Promise.reject(unavailable()); },
};
