import { apiGet } from "../api/client";

export type HealthStatus = {
  status: string;
  timestamp: string;
};

type HealthApiResponse = {
  data: HealthStatus;
};

export async function getHealthStatus(): Promise<HealthStatus> {
  const response = await apiGet<HealthApiResponse>("/api/v1/health");
  return response.data;
}
