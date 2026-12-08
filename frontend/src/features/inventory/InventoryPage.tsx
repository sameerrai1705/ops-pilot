import { useEffect, useState } from "react";
import { Boxes } from "lucide-react";
import PageHeading from "../../components/common/PageHeading";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/common/RequestState";
import { getInventory } from "../../services/inventoryService";
import type { InventoryItem } from "../../types/domain";
import styles from "./InventoryPage.module.css";
export default function InventoryPage() {
  const [rows, setRows] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = () => {
    setLoading(true);
    setError("");
    getInventory()
      .then(setRows)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Unable to load inventory"),
      )
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="WORKSPACE / INVENTORY"
        title="Inventory"
        description="Stock balances, reservations and reorder thresholds from MySQL."
      />
      <div className="heading-actions">
        <button className="secondary-button" onClick={load}>
          Refresh inventory
        </button>
      </div>
      <section className="panel table-panel">
        <div className="panel-header">
          <div>
            <h2>Stock by warehouse</h2>
            <p>{rows.length} inventory records</p>
          </div>
        </div>
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : rows.length === 0 ? (
          <EmptyState message="No inventory records found. Add products, warehouses and stock through the backend workflow." />
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>PRODUCT</th>
                  <th>CATEGORY</th>
                  <th>WAREHOUSE</th>
                  <th>ON HAND</th>
                  <th>RESERVED</th>
                  <th>AVAILABLE</th>
                  <th>REORDER</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={`${r.sku}-${i}`}>
                    <td className="order-id">{r.sku}</td>
                    <td>{r.productName}</td>
                    <td>{r.category ?? "—"}</td>
                    <td>{r.warehouseName}</td>
                    <td>{r.onHand}</td>
                    <td>{r.reserved}</td>
                    <td>{r.available}</td>
                    <td>{r.reorderLevel}</td>
                    <td>{r.status.replaceAll("_", " ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
