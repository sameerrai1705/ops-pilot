import PageHeading from "../../components/common/PageHeading";
import styles from "./AnalyticsPage.module.css";
export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="INTELLIGENCE / ANALYTICS"
        title="Analytics"
        description="Analytics will be driven by database aggregates rather than hardcoded chart values."
      />
      <section className="panel coming-soon">
        <h2>Analytics API is next</h2>
        <p>
          Dashboard summary metrics are live. Historical time-series analytics
          will be added after we define the event and reporting model.
        </p>
      </section>
    </div>
  );
}
