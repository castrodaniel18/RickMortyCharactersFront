import styles from "./CharacterPreview.module.css";

export default function CharacterPreview({ character, loading, error }) {
  return (
    <div className={styles.popover} role="dialog" aria-label="preview">
      {loading && <div className={styles.state}>Loading preview…</div>}
      {error && <div className={`${styles.state} ${styles.error}`}>{error}</div>}

      {!loading && !error && character && (
        <>
          <div className={styles.headOnly}>
            <div className={styles.name}>{character.name}</div>

            <div className={styles.badges}>
              <span className={styles.badge} data-status={character.status}>
                {character.status}
              </span>
              <span className={styles.badgeMuted}>{character.species}</span>
              <span className={styles.badgeMuted}>{character.gender}</span>
              {character.type ? (<span className={styles.badgeMuted}>{character.type}</span>) : null}
            </div>
          </div>


          <div className={styles.chipGroup}>
            <span className={styles.chip}>
              <span className={styles.key}>Origin</span>
              {character.origin?.name}
            </span>

            <span className={styles.chip}>
              <span className={styles.key}>Location</span>
              {character.location?.name}
            </span>

            <span className={styles.chip}>
              <span className={styles.key}>Episodes</span>
              {character.episode?.length || 0}
            </span>
          </div>

        </>
      )}
    </div>
  );
}
