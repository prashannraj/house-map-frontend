export type ApiErrorPayload = {
  message?: string;
  errors?: Record<string, string[]>;
};

export class ApiError extends Error {
  readonly status: number;
  readonly payload: ApiErrorPayload;

  constructor(status: number, payload: ApiErrorPayload) {
    super(payload.message ?? "API request failed");
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

export type ApiResponse<T> = {
  data: T;
  message?: string;
};

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "";
const apiPrefix = process.env.NEXT_PUBLIC_API_PREFIX ?? "/api/v1";

export function getApiUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${apiPrefix}${normalizedPath}`;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { timeoutMs?: number } = {},
): Promise<T> {
  const { timeoutMs = 30_000, signal, ...init } = options;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  if (signal) {
    signal.addEventListener(
      "abort",
      () => controller.abort(signal.reason),
      { once: true },
    );
  }

  try {
    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (!(init.body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
    }

    const response = await fetch(getApiUrl(path), {
      ...init,
      credentials: "include",
      signal: controller.signal,
      headers,
    });

    const payload = (await response
      .json()
      .catch(() => ({}))) as ApiErrorPayload & T;

    if (!response.ok) {
      throw new ApiError(response.status, payload);
    }

    return payload as T;
  } finally {
    clearTimeout(timeout);
  }
}
