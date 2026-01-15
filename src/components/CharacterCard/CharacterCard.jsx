import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getCharacterById } from "../../api/rickandmortyApi";
import CharacterPreview from "../CharacterPreview/CharacterPreview";
import styles from "./CharacterCard.module.css";

export default function CharacterCard({ character }) {
  const location = useLocation();

  const [showPreview, setShowPreview] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState("");

  const timerRef = useRef(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    loadedRef.current = false;
    setPreviewData(null);
    setPreviewError("");
    setPreviewLoading(false);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [character.id]);

  const onEnter = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      setShowPreview(true);

      if (loadedRef.current) return;

      setPreviewLoading(true);
      setPreviewError("");

      try {
        const data = await getCharacterById(character.id);
        setPreviewData(data);
        loadedRef.current = true;
      } catch {
        setPreviewError("No se pudo cargar la vista rápida");
      } finally {
        setPreviewLoading(false);
      }
    }, 400);
  };

  const onLeave = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setShowPreview(false);
  };

  return (
    <div
      className={`${styles.cardWrap} ${showPreview ? styles.cardWrapActive : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <Link
        to={`/character/${character.id}`}
        state={{ fromList: location.pathname + location.search }}
        className={styles.card}
      >
        <img
          className={styles.image}
          src={character.image}
          alt={character.name}
          loading="lazy"
        />

        <div className={styles.body}>
          <div className={styles.titleRow}>
            <strong className={styles.title}>{character.name}</strong>
            <span className={styles.badge} data-status={character.status}>
              {character.status}
            </span>
          </div>

          <div className={styles.meta}>
            <span className={styles.muted}>{character.species}</span>
            <span className={styles.dot}>•</span>
            <span className={styles.muted}>{character.location?.name}</span>
          </div>
        </div>
      </Link>

      {showPreview && (
        <div className={styles.previewAnchorRight}>
          <CharacterPreview character={previewData} loading={previewLoading} error={previewError} />
        </div>
      )}
    </div>
  );
}