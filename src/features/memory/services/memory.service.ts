import type { MemoryCategory, MemoryStatus, CreateMemoryDTO, Memory, UpdateMemoryDTO } from "../types";
import type { MemoryQueryParams } from "../schemas";
import type { PaginatedResponse } from "@/types/PaginatedResponse";

const unavailable = () => new Error("Memory CRUD, analytics, and registration endpoints are not present in the supplied backend OpenAPI specification.");

export const memorysService = {
  async fetchMemorys(_params?: MemoryQueryParams): Promise<PaginatedResponse<Memory>> { throw unavailable(); },
  async fetchMemoryById(_id: string): Promise<Memory> { throw unavailable(); },
  async createMemory(_data: CreateMemoryDTO): Promise<Memory> { throw unavailable(); },
  async updateMemory(_id: string, _data: UpdateMemoryDTO): Promise<Memory> { throw unavailable(); },
  async deleteMemory(_id: string): Promise<void> { throw unavailable(); },
  async updateMemoryStatus(_id: string, _status: MemoryStatus): Promise<Memory> { throw unavailable(); },
  async toggleMemoryFeatured(_id: string, _isFeatured: boolean): Promise<Memory> { throw unavailable(); },
  async toggleMemoryActive(_id: string, _isActive: boolean): Promise<Memory> { throw unavailable(); },
  async getActiveMemorysCount(): Promise<number> { throw unavailable(); },
  async getFeaturedMemorys(): Promise<Memory[]> { throw unavailable(); },
  async getUpcomingMemorys(): Promise<Memory[]> { throw unavailable(); },
  async getMemorysByCategory(_category: MemoryCategory): Promise<Memory[]> { throw unavailable(); },
  async validateMemoryForRegistration(_memoryId: string): Promise<{ valid: boolean; message?: string; memory?: Memory }> { throw unavailable(); },
};
export default memorysService;
