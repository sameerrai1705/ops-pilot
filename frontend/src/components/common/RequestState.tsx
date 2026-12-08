import styles from "./RequestState.module.css";
export function LoadingState() {
  return (
    <div className={styles.state}>Loading live data from OpsPilot API…</div>
  );
}
export function EmptyState({ message }: { message: string }) {
  return <div className={styles.state}>{message}</div>;
}
export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className={styles.error}>
      {message}
      <button className={styles.retry} onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
