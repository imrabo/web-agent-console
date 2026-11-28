export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string; details?: Record<string, unknown> };
}
export type QueryParams = Record<string, string | number | boolean | Date | null | undefined>;
export interface ApiRequestOptions { signal?: AbortSignal; headers?: Record<string, string>; }

const ACCESS_TOKEN_KEY = "access_token";
let accessToken: string | null = typeof window !== "undefined"
  ? window.sessionStorage.getItem(ACCESS_TOKEN_KEY)
  : null;
let refreshing: Promise<string | null> | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
  if (typeof window !== "undefined") {
    if (token) window.sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
    else window.sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  }
}
export function getAccessToken() { return accessToken; }

export class ApiError extends Error {
  constructor(message: string, public statusCode = 500, public code = "API_ERROR", public details?: Record<string, unknown>) {
    super(message);
    this.name = "ApiError";
  }
}

export class ApiClient {
  private readonly baseUrl: string;
  private readonly timeout = 30_000;

  constructor(baseUrl: string = import.meta.env.VITE_API_BASE_URL ?? "") {
    const configured = baseUrl.trim().replace(/\/$/, "").replace(/\/api\/v1$/, "");
    if (!configured) this.baseUrl = "";
    else {
      try {
        const parsed = new URL(configured);
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Unsupported protocol");
        this.baseUrl = parsed.origin;
      } catch {
        throw new Error("VITE_API_BASE_URL must be a valid absolute HTTP(S) URL.");
      }
    }
  }

  private url(endpoint: string, params?: QueryParams): string {
    if (!this.baseUrl) throw new ApiError("API base URL is not configured. Set VITE_API_BASE_URL before making API requests.", 0, "API_BASE_URL_MISSING");
    const normalized = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const path = normalized.startsWith("/api/") ? normalized : `/api/v1${normalized}`;
    const [pathname, existingQuery] = path.split("?", 2);
    const query = new URLSearchParams(existingQuery ?? "");
    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") query.set(key, value instanceof Date ? value.toISOString() : String(value));
    });
    const suffix = query.toString();
    return `${this.baseUrl}${pathname}${suffix ? `?${suffix}` : ""}`;
  }

  private async refresh(): Promise<string | null> {
    if (refreshing) return refreshing;
    if (!this.baseUrl) return null;
    refreshing = (async () => {
      try {
        const response = await fetch(`${this.baseUrl}/api/v1/auth-user/refresh`, {
          method: "POST", credentials: "include", headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(this.timeout),
        });
        if (!response.ok) { setAccessToken(null); return null; }
        const body = await response.json() as { access_token?: string };
        setAccessToken(body.access_token ?? null);
        return accessToken;
      } catch {
        setAccessToken(null);
        return null;
      } finally { refreshing = null; }
    })();
    return refreshing;
  }

  refreshSession() { return this.refresh(); }

  private async request<T>(
    endpoint: string,
    method: "GET" | "POST" | "PATCH" | "PUT" | "DELETE" = "GET",
    data?: unknown,
    params?: QueryParams,
    options: ApiRequestOptions = {},
  ): Promise<T> {
    const url = this.url(endpoint, params);
    const execute = () => {
      const headers: Record<string, string> = { Accept: "application/json", ...options.headers };
      if (data !== undefined && method !== "GET") headers["Content-Type"] = "application/json";
      if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
      return fetch(url, {
        method, credentials: "include", headers,
        signal: options.signal ?? AbortSignal.timeout(this.timeout),
        ...(data !== undefined && method !== "GET" ? { body: JSON.stringify(data) } : {}),
      });
    };

    let response = await execute();
    const publicAuthEndpoints = [
      "/auth-user/login", "/auth-user/register", "/auth-user/refresh",
      "/auth-user/verify-email", "/auth-user/resend-verification",
      "/auth-user/forgot-password", "/auth-user/reset-password",
    ];
    const authCall = publicAuthEndpoints.some(path => endpoint.includes(path));
    if (response.status === 401 && !authCall) {
      const token = await this.refresh();
      if (token) response = await execute();
    }
    if (response.status === 204) return undefined as T;

    const contentType = response.headers.get("content-type") ?? "";
    const body: unknown = contentType.includes("application/json") ? await response.json() : undefined;
    if (!response.ok) {
      const payload = body && typeof body === "object" ? body as Record<string, unknown> : {};
      const nested = payload.error && typeof payload.error === "object" ? payload.error as Record<string, unknown> : {};
      const message = typeof nested.message === "string" ? nested.message
        : typeof payload.detail === "string" ? payload.detail
        : typeof payload.message === "string" ? payload.message
        : response.statusText || `HTTP ${response.status}`;
      throw new ApiError(message, response.status, typeof nested.code === "string" ? nested.code : "HTTP_ERROR", nested.details as Record<string, unknown> | undefined);
    }
    if (body && typeof body === "object" && "success" in body) {
      const envelope = body as ApiResponse<T>;
      if (!envelope.success) throw new ApiError(envelope.error?.message || "Request failed", response.status, envelope.error?.code || "API_ERROR", envelope.error?.details);
      return envelope.data as T;
    }
    return body as T;
  }

  get<T>(endpoint: string, params?: QueryParams, options?: ApiRequestOptions) { return this.request<T>(endpoint, "GET", undefined, params, options); }
  post<T>(endpoint: string, data?: unknown, params?: QueryParams, options?: ApiRequestOptions) { return this.request<T>(endpoint, "POST", data, params, options); }
  patch<T>(endpoint: string, data?: unknown, params?: QueryParams, options?: ApiRequestOptions) { return this.request<T>(endpoint, "PATCH", data, params, options); }
  put<T>(endpoint: string, data?: unknown, params?: QueryParams, options?: ApiRequestOptions) { return this.request<T>(endpoint, "PUT", data, params, options); }
  delete<T>(endpoint: string, params?: QueryParams, options?: ApiRequestOptions) { return this.request<T>(endpoint, "DELETE", undefined, params, options); }
  getWithQuery<T>(endpoint: string, params?: QueryParams) { return this.get<T>(endpoint, params); }
}

export const apiClient = new ApiClient();
