import type { HealthStatus } from "../models/health";

type HealthStatusViewProps = {
  data: HealthStatus | null;
  error: string | null;
  loading: boolean;
  onRefresh: () => Promise<void>;
};

export function HealthStatusView({ data, error, loading, onRefresh }: HealthStatusViewProps) {
  return (
    <section style={{ border: "1px solid #d1d5db", borderRadius: 8, padding: 16 }}>
      <h2 style={{ marginTop: 0 }}>API Health</h2>

      {loading && <p>Loading...</p>}
      {!loading && error && <p style={{ color: "#b91c1c" }}>API error: {error}</p>}
      {!loading && !error && data && (
        <>
          <p>Status: {data.status}</p>
          <p>Timestamp: {data.timestamp}</p>
        </>
      )}

      <button type="button" onClick={() => void onRefresh()}>
        Refresh
      </button>
    </section>
  );
}
