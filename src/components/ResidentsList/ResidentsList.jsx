import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCharactersByIds, getLocationByUrl } from "../../api/rickandmortyApi";
import styles from "./ResidentsList.module.css";

function getIdFromUrl(url) {
  const parts = url.split("/");
  return Number(parts[parts.length - 1]);
}

export default function ResidentsList({ locationUrl, currentCharacterId, fromList }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [locationName, setLocationName] = useState("");
  const [neighbors, setNeighbors] = useState([]);

  const validLocationUrl = locationUrl && locationUrl.startsWith("http") ? locationUrl : "";
  const currentId = Number(currentCharacterId);

  useEffect(() => {
    let cancelled = false;

    async function loadNeighbors() {
      if (!validLocationUrl) {
        setNeighbors([]);
        setLocationName("");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const location = await getLocationByUrl(validLocationUrl);
        if (cancelled) return;

        setLocationName(location.name || "");

        const ids = (location.residents || [])
          .map(getIdFromUrl)
          .filter((id) => id && id !== currentId);

        if (ids.length === 0) {
          setNeighbors([]);
          return;
        }

        const chars = await getCharactersByIds(ids);
        if (!cancelled) setNeighbors(chars);
      } catch (e) {
        if (!cancelled) setError("Unexpected error loading planetary neighbours");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadNeighbors();
    return () => {
      cancelled = true;
    };
  }, [validLocationUrl, currentId]);

  if (!validLocationUrl) {
    return <p className={styles.state}>Unknown location data.</p>;
  }

  if (loading) return <p className={styles.state}>Searching planetary neighbours…</p>;
  if (error) return <p className={`${styles.state} ${styles.error}`}>{error}</p>;

  if (!neighbors.length) {
    return <p className={styles.state}>No planetary neighbours in this location.</p>;
  }

  return (
    <>
      {locationName ? (
        <p className={styles.locationTitle}>
          Residents of <strong>{locationName}</strong>
        </p>
      ) : null}

      <div className={styles.grid}>
        {neighbors.map((c) => (
          <Link key={c.id} to={`/character/${c.id}`} state={{ fromList }} className={styles.card}>
            <img className={styles.avatar} src={c.image} alt={c.name} loading="lazy" />
            <div className={styles.meta}>
              <div className={styles.name}>{c.name}</div>
              <div className={styles.sub}>
                {c.species} · {c.status}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
