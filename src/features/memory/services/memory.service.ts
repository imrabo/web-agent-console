import type { MemoryCategory, MemoryStatus, CreateMemoryDTO, Memory, UpdateMemoryDTO } from "../types";
import type { MemoryQueryParams } from "../schemas";

const unavailable = (): never => {
  throw new Error("Memory CRUD, analytics, and registration endpoints are not present in the supplied backend OpenAPI specification.");
};

export const memorysService = {
  fetchMemorys(_params?: MemoryQueryParams): Promise<never> { return Promise.reject(unavailable()); },
  fetchMemoryById(_id: string): Promise<Memory> { return Promise.reject(unavailable()); },
  createMemory(_data: CreateMemoryDTO): Promise<Memory> { return Promise.reject(unavailable()); },
  updateMemory(_id: string, _data: UpdateMemoryDTO): Promise<Memory> { return Promise.reject(unavailable()); },
  deleteMemory(_id: string): Promise<void> { return Promise.reject(unavailable()); },
  updateMemoryStatus(_id: string, _status: MemoryStatus): Promise<Memory> { return Promise.reject(unavailable()); },
  toggleMemoryFeatured(_id: string, _isFeatured: boolean): Promise<Memory> { return Promise.reject(unavailable()); },
  toggleMemoryActive(_id: string, _isActive: boolean): Promise<Memory> { return Promise.reject(unavailable()); },
  getActiveMemorysCount(): Promise<number> { return Promise.reject(unavailable()); },
  getFeaturedMemorys(): Promise<Memory[]> { return Promise.reject(unavailable()); },
  getUpcomingMemorys(): Promise<Memory[]> { return Promise.reject(unavailable()); },
  getMemorysByCategory(_category: MemoryCategory): Promise<Memory[]> { return Promise.reject(unavailable()); },
  validateMemoryForRegistration(_memoryId: string): Promise<{ valid: boolean; message?: string; memory?: Memory }> { return Promise.reject(unavailable()); },
};
export default memorysService;
