import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Package,
  ShoppingCart,
  Truck,
} from "lucide-react";
import PageHeading from "../../components/common/PageHeading";
import { LoadingState, ErrorState } from "../../components/common/RequestState";
import { getDashboardSummary } from "../../services/dashboardService";
import { getOrders } from "../../services/orderService";
import type { DashboardSummary, Order } from "../../types/domain";
import styles from "./OverviewPage.module.css";
const money = (v: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(v);
export default function OverviewPage({
  navigate,
}: {
  navigate: (page: string) => void;
}) {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = () => {
    setLoading(true);
    setError("");
    Promise.all([getDashboardSummary(), getOrders()])
      .then(([s, o]) => {
        setSummary(s);
        setOrders(o.slice(0, 6));
      })
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Unable to load dashboard"),
      )
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="WORKSPACE / OVERVIEW"
        title="Operations overview"
        description="Live operational metrics retrieved from the OpsPilot backend."
      />
      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        summary && (
          <>
            <section className="metrics-grid">
              {[
                [
                  ShoppingCart,
                  "Total orders",
                  summary.totalOrders.toLocaleString("en-IN"),
                  "icon-blue",
                ],
                [
                  Activity,
                  "Total revenue",
                  money(summary.totalRevenue),
                  "icon-green",
                ],
                [
                  Truck,
                  "Delayed shipments",
                  summary.delayedShipments.toString(),
                  "icon-orange",
                ],
                [
                  Package,
                  "Low-stock products",
                  summary.lowStockProducts.toString(),
                  "icon-purple",
                ],
              ].map(([Icon, label, value, tone]: any) => (
                <article className="metric-card" key={label}>
                  <div className="metric-top">
                    <span>{label}</span>
                    <span className={`metric-icon ${tone}`}>
                      <Icon size={17} />
                    </span>
                  </div>
                  <div className="metric-value">{value}</div>
                  <div className="metric-foot">Live database aggregate</div>
                </article>
              ))}
            </section>
            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2>Recent orders</h2>
                  <p>Latest orders stored in MySQL</p>
                </div>
                <button
                  className="text-action"
                  onClick={() => navigate("Orders")}
                >
                  View orders →
                </button>
              </div>
              {orders.length === 0 ? (
                <div className="empty-state">
                  No orders have been created yet. Create records after the
                  backend write APIs are enabled.
                </div>
              ) : (
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ORDER</th>
                        <th>CUSTOMER</th>
                        <th>PRODUCT</th>
                        <th>AMOUNT</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o.id}>
                          <td className="order-id">{o.orderNumber}</td>
                          <td>{o.customerName}</td>
                          <td>{o.firstProductName ?? "—"}</td>
                          <td>{money(o.totalAmount)}</td>
                          <td>{o.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )
      )}
    </div>
  );
}
