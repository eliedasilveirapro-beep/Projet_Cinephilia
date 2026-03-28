import { OMDB_API_KEY } from "../config.js";

const API_URL = "https://www.omdbapi.com/";

function ensureApiKey() {
  if (!OMDB_API_KEY) {
    throw new Error("Ajoutez votre cle API OMDb dans scripts/config.js.");
  }
}

export async function fetchFromOmdb(params) {
  ensureApiKey();

  const url = new URL(API_URL);
  url.searchParams.set("apikey", OMDB_API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Impossible de contacter OMDb pour le moment.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Aucun resultat trouve.");
  }

  return data;
}

export async function searchMovies(query, page = 1) {
  return fetchFromOmdb({
    s: query,
    type: "movie",
    page: String(page),
  });
}

export async function getMovieById(imdbId) {
  return fetchFromOmdb({
    i: imdbId,
    plot: "full",
  });
}

export async function getMovieByTitle(title) {
  return fetchFromOmdb({
    t: title,
    plot: "short",
  });
}
