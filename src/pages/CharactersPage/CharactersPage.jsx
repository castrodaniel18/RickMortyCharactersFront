import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CharacterCard from "../../components/CharacterCard/CharacterCard";
import FiltersBar from "../../components/FiltersBar/FiltersBar";
import Pagination from "../../components/Pagination/Pagination";
import useCharacters from "../../hooks/useCharacters";
import { useDebouncedValue } from "../../utils/debounce";
import { normalize } from "../../utils/utils";
import styles from "./CharactersPage.module.css";

function getFiltersFromParams(sp) {
  return {
    name: (sp.get("name") || "").toString(),
    species: (sp.get("species") || "").toString(),
    location: (sp.get("location") || "").toString(),
  };
}

function getPageFromParams(sp) {
  const raw = Number(sp.get("page") || 1);
  return Number.isFinite(raw) && raw > 0 ? raw : 1;
}

export default function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const firstRun = useRef(true);
  const skipPersistRef = useRef(false);


  const page = useMemo(() => getPageFromParams(searchParams), [searchParams]);

  const [filters, setFilters] = useState(() => getFiltersFromParams(searchParams));
  const debouncedFilters = useDebouncedValue(filters, 350);

  // Comprueba si hay cambios en los filtros
  useEffect(() => {
    const next = getFiltersFromParams(searchParams);
    setFilters((prev) =>
      prev.name === next.name && prev.species === next.species && prev.location === next.location
        ? prev
        : next
    );
  }, [searchParams]);

  // Guarda la pagina y solo la cambia si cambian los filtros
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    if (skipPersistRef.current) {
      skipPersistRef.current = false;
      return;
    }

    const nextName = normalize(debouncedFilters.name);
    const nextSpecies = normalize(debouncedFilters.species);
    const nextLocation = normalize(debouncedFilters.location);

    setSearchParams((prev) => {
      const sp = new URLSearchParams(prev);

      const currentName = normalize(sp.get("name"));
      const currentSpecies = normalize(sp.get("species"));
      const currentLocation = normalize(sp.get("location"));

      const changed =
        currentName !== nextName ||
        currentSpecies !== nextSpecies ||
        currentLocation !== nextLocation;

      if (!changed) return sp;

      const setOrDelete = (k, v) => {
        if (v) sp.set(k, v);
        else sp.delete(k);
      };

      setOrDelete("name", nextName);
      setOrDelete("species", nextSpecies);
      setOrDelete("location", nextLocation);
      sp.set("page", "1");

      return sp;
    });
  }, [debouncedFilters.name, debouncedFilters.species, debouncedFilters.location, setSearchParams]);

  const { data, loading, error } = useCharacters({ page, filters: debouncedFilters });
  const hasResults = (data.results || []).length > 0;

  const setPage = (nextPage) => {
    const p = Math.max(1, nextPage);
    setSearchParams((prev) => {
      const sp = new URLSearchParams(prev);
      sp.set("page", String(p));
      return sp;
    });
  };

  const clearFilters = () => {
    skipPersistRef.current = true;
    setFilters({ name: "", species: "", location: "" });
    setSearchParams(() => {
      const sp = new URLSearchParams();
      sp.set("page", "1");
      return sp;
    });
  };


  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Characters</h2>
        </div>
      </div>

      <FiltersBar
        values={filters}
        onChange={setFilters}
        onClear={clearFilters}
        disabledClear={loading}
      />
      {(data.results?.length ?? 0) > 0 && (
        <div className={styles.summary}>
          <div className={styles.summaryLeft}>
            <span className={styles.count}>
              Showing <strong>{data.results.length}</strong> results
              {data.info?.count ? <span className={styles.muted}>(of {data.info.count})</span> : null}
            </span>
          </div>
        </div>
      )}

      {loading && <p className={styles.state}>Loading...</p>}
      {error && <p className={`${styles.state} ${styles.error}`}>Unexpected error loading characters</p>}
      {!loading && !error && !hasResults && <p className={styles.state}>No characters found.</p>}

      <div className={styles.grid}>
        {data.results.map((c) => (
          <CharacterCard key={c.id} character={c} />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={data.info?.pages || 0}
        loading={loading}
        onPrev={() => setPage(page - 1)}
        onNext={() => setPage(page + 1)}
      />
    </div>
  );
}