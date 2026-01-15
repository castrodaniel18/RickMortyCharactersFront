import styles from "./FiltersBar.module.css";

export default function FiltersBar({ values, onChange, onClear, disabledClear }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="name">Name</label>
          <input
            id="name"
            className={styles.input}
            value={values.name}
            onChange={(e) => onChange({ ...values, name: e.target.value })}
            placeholder="Ex: Rick"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="species">Species</label>
          <input
            id="species"
            className={styles.input}
            value={values.species}
            onChange={(e) => onChange({ ...values, species: e.target.value })}
            placeholder="Ex: Human"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="location">Location</label>
          <input
            id="location"
            className={styles.input}
            value={values.location}
            onChange={(e) => onChange({ ...values, location: e.target.value })}
            placeholder="Ex: Earth"
          />
        </div>

        <button type="button" className={styles.clear} onClick={onClear} disabled={disabledClear}>
          Clean
        </button>
      </div>
    </div>
  );
}