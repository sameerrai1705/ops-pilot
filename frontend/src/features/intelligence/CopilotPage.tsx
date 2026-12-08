import PageHeading from "../../components/common/PageHeading";
import styles from "./IntelligencePage.module.css";
export default function CopilotPage() {
  return (
    <div className={styles.page}>
      <PageHeading
        eyebrow="INTELLIGENCE / AI COPILOT"
        title="AI Operations Copilot"
        description="The AI service will be connected after operational APIs and authorization are in place."
      />
      <section className="panel coming-soon">
        <h2>AI integration is not connected yet</h2>
        <p>
          We have removed the simulated assistant responses. Next we will
          integrate Spring AI, the OpenAI API, retrieval and controlled tool
          calling.
        </p>
        <span className="beta-label">BACKEND INTEGRATION PENDING</span>
      </section>
    </div>
  );
}
