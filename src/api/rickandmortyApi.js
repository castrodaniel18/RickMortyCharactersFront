const API_URL = "https://rickandmortyapi.com/api";

/**
 * Devuelve el personaje asociado a un id
 *
 * @param {number} id - id del personaje
 * @returns {Promise<Object>} Info del personaje
 * @throws {Error}
 */
export async function getCharacterById(id) {
  const res = await fetch(`${API_URL}/character/${id}`);

  if (!res.ok) {
    throw new Error(`Error HTTP ${res.status}`);
  }

  return res.json();
}

/**
 * Devuelve la ubicacion a partir de una URL
 *
 * @param {string} url - URL de la ubicacion
 * @returns {Promise<Object>} Info de la ubicacion
 * @throws {Error}
 */
export async function getLocationByUrl(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Unexpected error loading the location");
  }

  return res.json();
}

/**
 * Devuelve el listado de personajes asociados a los ids
 *
 * @param {number[]} ids - Lista de ids
 * @returns {Promise<Object[]>} Lista de personajes
 * @throws {Error}
 */
export async function getCharactersByIds(ids) {
  const res = await fetch(`${API_URL}/character/${ids.join(",")}`);

  if (!res.ok) {
    throw new Error("Unexpected error loading planetary neighbours");
  }

  const data = await res.json();
  return Array.isArray(data) ? data : [data];
}

/**
 * Devuelve una lista paginada y filtrada
 *
 * @param {Object} options
 * @param {number} [options.page=1] - Numero de pagina
 * @param {string} [options.name=""] - Filtro de nombre
 * @param {string} [options.species=""] - Filtro de especie
 * @param {string} [options.location=""] - Filtro de ubicacion
 *
 * @returns {Promise<{info: Object, results: Object[]}>} Lista paginada de personajes
 * @throws {Error}
 */
export async function getCharacters({
  page = 1,
  name = "",
  species = "",
  location = "",
} = {}) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  if (name) params.set("name", name);
  if (species) params.set("species", species);

  const res = await fetch(`${API_URL}/character?${params.toString()}`);

  if (!res.ok) {
    // Si devuelve 404, es correcto, no hay resultados
    if (res.status === 404) {
      return { info: { pages: 0 }, results: [] };
    }
    throw new Error(`Error HTTP ${res.status}`);
  }

  const data = await res.json();

  // Filtrado de ubicacion (la api no lo permite)
  if (location) {
    const locationFilter = location.toLowerCase().trim();

    const filteredResults = data.results.filter((character) =>
      (character.location?.name || "")
        .toLowerCase()
        .includes(locationFilter)
    );

    return {
      ...data,
      results: filteredResults,
    };
  }

  return data;
}
