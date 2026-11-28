import type { StoreProduct } from "../types";
import type { Connector, ConnectorStats, CreateConnectorInput, UpdateConnectorInput } from "../types/connector.types";

const unavailable = () => new Error("Connector CRUD and marketplace endpoints are not present in the supplied backend OpenAPI specification. These screens require the connector API to be added to the backend before they can use server data.");

export const resourcesService = {
  async fetchConnectors(_filters?: Record<string, string | number | boolean | Date>): Promise<Connector[]> { throw unavailable(); },
  async fetchConnectorById(_id: string): Promise<Connector> { throw unavailable(); },
  async fetchConnectorsByCreator(_creatorId: string): Promise<Connector[]> { throw unavailable(); },
  async createConnector(_data: CreateConnectorInput): Promise<Connector> { throw unavailable(); },
  async updateConnector(_id: string, _data: UpdateConnectorInput): Promise<Connector> { throw unavailable(); },
  async deleteConnector(_id: string): Promise<void> { throw unavailable(); },
  async getConnectorStats(): Promise<ConnectorStats> { throw unavailable(); },
  async getPopularConnectors(_limit = 10): Promise<Connector[]> { throw unavailable(); },
  async getRecentConnectors(_limit = 10): Promise<Connector[]> { throw unavailable(); },
  async fetchFileConnectors(): Promise<Connector[]> { throw unavailable(); },
  async fetchProducts(): Promise<StoreProduct[]> { throw unavailable(); },
  async createProduct(_data: unknown): Promise<StoreProduct> { throw unavailable(); },
  async updateProduct(_id: string, _data: Partial<StoreProduct>): Promise<StoreProduct> { throw unavailable(); },
  async deleteProduct(_id: string): Promise<void> { throw unavailable(); },
  async incrementDownloads(_id: string): Promise<Connector> { throw unavailable(); },
};
export default resourcesService;
