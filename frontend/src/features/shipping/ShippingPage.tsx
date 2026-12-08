import { useEffect, useState } from "react";
import { Truck } from "lucide-react";
import PageHeading from "../../components/common/PageHeading";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/common/RequestState";
import { getShipments } from "../../services/shippingService";
import type { Shipment } from "../../types/domain";
import styles from "./ShippingPage.module.css";
export default function ShippingPage() {
  const [rows, setRows] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = () => {
    setLoading(true);
    setError("");
    getShipments()
      .then(setRows)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Unable to load shipments"),
      )
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="WORKSPACE / SHIPPING"
        title="Shipping"
        description="Shipment status and delivery information from the backend."
      />
      <section className="panel table-panel">
        <div className="panel-header">
          <div>
            <h2>Shipments</h2>
            <p>{rows.length} shipment records</p>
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
          <EmptyState message="No shipments found. Shipments will appear here after orders enter fulfilment." />
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>SHIPMENT</th>
                  <th>ORDER</th>
                  <th>CUSTOMER</th>
                  <th>DESTINATION</th>
                  <th>CARRIER</th>
                  <th>ETA</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s.shipmentNumber}>
                    <td className="order-id">{s.shipmentNumber}</td>
                    <td>{s.orderNumber}</td>
                    <td>{s.customerName}</td>
                    <td>{s.destination}</td>
                    <td>{s.carrier}</td>
                    <td>
                      {s.estimatedDelivery
                        ? new Date(s.estimatedDelivery).toLocaleString()
                        : "—"}
                    </td>
                    <td>{s.status}</td>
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
