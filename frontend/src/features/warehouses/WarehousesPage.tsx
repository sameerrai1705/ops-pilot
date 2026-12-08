import { useEffect, useState } from "react";
import PageHeading from "../../components/common/PageHeading";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/common/RequestState";
import { getWarehouses } from "../../services/warehouseService";
import type { Warehouse } from "../../types/domain";
import styles from "./WarehousesPage.module.css";
export default function WarehousesPage() {
  const [rows, setRows] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = () => {
    setLoading(true);
    setError("");
    getWarehouses()
      .then(setRows)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Unable to load warehouses"),
      )
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="WORKSPACE / WAREHOUSES"
        title="Warehouses"
        description="Warehouse locations and capacity utilization from the database."
      />
      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Warehouse network</h2>
            <p>{rows.length} registered warehouses</p>
          </div>
          <button className="secondary-button" onClick={load}>
            Refresh
          </button>
        </div>
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : rows.length === 0 ? (
          <EmptyState message="No warehouses registered yet." />
        ) : (
          <div className="warehouse-grid">
            {rows.map((w) => (
              <article className="warehouse-card" key={w.code}>
                <div className="warehouse-card-header">
                  <div>
                    <strong>{w.name}</strong>
                    <small>{w.code}</small>
                  </div>
                  <span className="beta-label">{w.status}</span>
                </div>
                <p>{w.city}</p>
                <div className="capacity-bar">
                  <span
                    style={{ width: `${Math.min(w.utilizationPercent, 100)}%` }}
                  />
                </div>
                <div className="warehouse-metrics">
                  <span>
                    <strong>{w.utilizationPercent}%</strong>
                    <small>Capacity used</small>
                  </span>
                  <span>
                    <strong>{w.usedUnits.toLocaleString()}</strong>
                    <small>Units stored</small>
                  </span>
                  <span>
                    <strong>{w.capacityUnits.toLocaleString()}</strong>
                    <small>Total capacity</small>
                  </span>
                </div>
                <div className="warehouse-card-footer">
                  Manager: {w.managerName ?? "Unassigned"}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
