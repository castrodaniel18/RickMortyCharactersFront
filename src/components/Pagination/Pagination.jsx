import styles from "./Pagination.module.css";

export default function Pagination({ page, totalPages, loading, onPrev, onNext }) {
  const disablePrev = page <= 1 || loading;
  const disableNext = loading || totalPages == 0 || (totalPages ? page >= totalPages : false);

  return (
    <div className={styles.wrap}>
      <button className={styles.btn} onClick={onPrev} disabled={disablePrev}>
        Previous
      </button>

      <span className={styles.info}>
        Page <strong>{page}</strong>
        {totalPages ? <span className={styles.muted}> / {totalPages}</span> : null}
      </span>

      <button className={styles.btn} onClick={onNext} disabled={disableNext}>
        Next
      </button>
    </div>
  );
}
