import PageHeading from "../../components/common/PageHeading";
import styles from "./ManagementPage.module.css";
export default function ManagementPage({ title }: { title: string }) {
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow={`MANAGEMENT / ${title.toUpperCase()}`}
        title={title}
        description="This management module is scheduled after core operations and authentication."
      />
      <section className="panel coming-soon">
        <h2>{title}</h2>
        <p>
          We will implement this module when its database model, APIs and RBAC
          permissions are ready.
        </p>
      </section>
    </div>
  );
}
