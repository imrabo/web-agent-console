import type { StoreProduct } from "../types";
import type { Connector, ConnectorStats, CreateConnectorInput, UpdateConnectorInput } from "../types/connector.types";

const unavailable = (): never => {
  throw new Error("Connector CRUD and marketplace endpoints are not present in the supplied backend OpenAPI specification. These screens require the connector API to be added to the backend before they can use server data.");
};

export const resourcesService = {
  fetchConnectors(_filters?: Record<string, string | number | boolean | Date>): Promise<Connector[]> { return Promise.reject(unavailable()); },
  fetchConnectorById(_id: string): Promise<Connector> { return Promise.reject(unavailable()); },
  fetchConnectorsByCreator(_creatorId: string): Promise<Connector[]> { return Promise.reject(unavailable()); },
  createConnector(_data: CreateConnectorInput): Promise<Connector> { return Promise.reject(unavailable()); },
  updateConnector(_id: string, _data: UpdateConnectorInput): Promise<Connector> { return Promise.reject(unavailable()); },
  deleteConnector(_id: string): Promise<void> { return Promise.reject(unavailable()); },
  getConnectorStats(): Promise<ConnectorStats> { return Promise.reject(unavailable()); },
  getPopularConnectors(_limit = 10): Promise<Connector[]> { return Promise.reject(unavailable()); },
  getRecentConnectors(_limit = 10): Promise<Connector[]> { return Promise.reject(unavailable()); },
  fetchFileConnectors(): Promise<Connector[]> { return Promise.reject(unavailable()); },
  fetchProducts(): Promise<StoreProduct[]> { return Promise.reject(unavailable()); },
  createProduct(_data: unknown): Promise<StoreProduct> { return Promise.reject(unavailable()); },
  updateProduct(_id: string, _data: Partial<StoreProduct>): Promise<StoreProduct> { return Promise.reject(unavailable()); },
  deleteProduct(_id: string): Promise<void> { return Promise.reject(unavailable()); },
  incrementDownloads(_id: string): Promise<Connector> { return Promise.reject(unavailable()); },
};
export default resourcesService;
