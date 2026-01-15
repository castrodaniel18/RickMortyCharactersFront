import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getCharacterById } from "../../api/rickandmortyApi";
import ResidentsList from "../../components/ResidentsList/ResidentsList";
import styles from "./CharacterDetailPage.module.css";

export default function CharacterDetailPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const fromList = state?.fromList;

  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCharacter() {
      setLoading(true);
      setError("");

      try {
        const data = await getCharacterById(id);
        if (!cancelled) setCharacter(data);
      } catch {
        if (!cancelled) setError("Unexpected error loading the character.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadCharacter();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleBack = () => {
    const idx = window.history.state?.idx ?? 0;
    navigate(idx > 0 ? -1 : (fromList || "/"));
  };

  if (loading) return <p className={styles.state}>Loading character…</p>;
  if (error) return <p className={`${styles.state} ${styles.error}`}>{error}</p>;
  if (!character) return <p className={styles.state}>Character not found.</p>;

  return (
    <div className={styles.page}>
      <button type="button" className={styles.backBtn} onClick={handleBack}>
        Back
      </button>

      <div className={styles.card}>
        <img src={character.image} alt={character.name} className={styles.image} />

        <div className={styles.info}>
          <h2 className={styles.name}>{character.name}</h2>

          <ul className={styles.list}>
            <li><strong>Status:</strong> {character.status}</li>
            <li><strong>Species:</strong> {character.species}</li>
            <li><strong>Type:</strong> {character.type || "unknown"}</li>
            <li><strong>Gender:</strong> {character.gender}</li>
            <li><strong>Origin:</strong> {character.origin?.name}</li>
            <li><strong>Current location:</strong> {character.location?.name}</li>
            <li><strong>Episodes:</strong> {character.episode?.length || 0}</li>
          </ul>
        </div>
      </div>

      <h3 className={styles.sectionTitle}>Planetary neighbours</h3>
      <ResidentsList
        locationUrl={character.location?.url}
        currentCharacterId={character.id}
        fromList={fromList}
      />
    </div>
  );
}