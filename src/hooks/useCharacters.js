import { useEffect, useState } from "react";
import { getCharacters } from "../api/rickandmortyApi";

export default function useCharacters({ page, filters }) {
  const [data, setData] = useState({ info: null, results: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const result = await getCharacters({
          page,
          name: filters.name,
          species: filters.species,
          location: filters.location,
        });
        if (!cancelled) setData(result);
      } catch (e) {
        if (!cancelled) setError(e.message || "Error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, filters.name, filters.species, filters.location]);

  return { data, loading, error };
}
