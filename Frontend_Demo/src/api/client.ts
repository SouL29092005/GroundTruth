import type { ApiResponse } from "@/types";

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api/v1",
  mode: (import.meta.env.VITE_DATA_MODE === "api" ? "api" : "mock") as
    | "mock"
    | "api",
  simulatedLatency: {
    fast: 140,
    normal: 260,
    intelligence: 650,
  },
};

export async function simulateDelay(
  ms: number = API_CONFIG.simulatedLatency.normal,
): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function wrapMockResponse<T>(
  data: T,
  simulatedLatencyMs?: number,
): ApiResponse<T> {
  return {
    data,
    meta: {
      source: "mock",
      timestamp: new Date().toISOString(),
      simulatedLatencyMs,
    },
  };
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!response.ok) {
    throw new Error(
      `API request failed (${response.status}): ${response.statusText}`,
    );
  }
  return response.json() as Promise<T>;
}
