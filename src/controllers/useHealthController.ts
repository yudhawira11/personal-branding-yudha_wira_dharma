import { useEffect, useState } from "react";
import { getHealthStatus, type HealthStatus } from "../models/health";

type HealthControllerState = {
  data: HealthStatus | null;
  error: string | null;
  loading: boolean;
  refresh: () => Promise<void>;
};

export function useHealthController(): HealthControllerState {
  const [data, setData] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    setError(null);

    try {
      const status = await getHealthStatus();
      setData(status);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  return { data, error, loading, refresh };
}
