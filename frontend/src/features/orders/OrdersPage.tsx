import { useEffect, useState } from "react";
import { Search, ShoppingCart } from "lucide-react";
import PageHeading from "../../components/common/PageHeading";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/common/RequestState";
import { getOrders } from "../../services/orderService";
import type { Order } from "../../types/domain";
import styles from "./OrdersPage.module.css";
export default function OrdersPage() {
  const [rows, setRows] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const load = () => {
    setLoading(true);
    setError("");
    getOrders()
      .then(setRows)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Unable to load orders"),
      )
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  const filtered = rows.filter((o) =>
    `${o.orderNumber} ${o.customerName} ${o.firstProductName ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="WORKSPACE / ORDERS"
        title="Orders"
        description="Orders retrieved from the MySQL-backed OpsPilot API."
      />
      <div className={styles.toolbar}>
        <label className="table-search">
          <Search size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order, customer or product"
          />
        </label>
        <button className="secondary-button" onClick={load}>
          Refresh
        </button>
      </div>
      <section className="panel table-panel">
        <div className="panel-header">
          <div>
            <h2>All orders</h2>
            <p>{filtered.length} records returned by backend</p>
          </div>
        </div>
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} onRetry={load} />
        ) : filtered.length === 0 ? (
          <EmptyState
            message={
              query
                ? "No orders match your search."
                : "No orders found in the database yet."
            }
          />
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ORDER</th>
                  <th>CUSTOMER</th>
                  <th>PRODUCT</th>
                  <th>CREATED</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                  <th>WAREHOUSE</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id}>
                    <td className="order-id">{o.orderNumber}</td>
                    <td>{o.customerName}</td>
                    <td>{o.firstProductName ?? "—"}</td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                    <td>₹{o.totalAmount.toLocaleString("en-IN")}</td>
                    <td>{o.status}</td>
                    <td>{o.warehouseName ?? "Unassigned"}</td>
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
