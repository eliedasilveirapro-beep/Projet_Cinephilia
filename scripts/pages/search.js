import { searchMovies } from "../shared/api.js";
import { createEmptyState, setStatus } from "../shared/dom.js";
import { createMovieCard } from "../shared/movie-card.js";

const input = document.querySelector("#movie-search");
const results = document.querySelector("#search-results");
const status = document.querySelector("#search-status");
const loadMoreButton = document.querySelector("#load-more-search");

let debounceId = null;
let currentQuery = "";
let currentPage = 1;
let totalResults = 0;

function resetResults(message) {
  results.innerHTML = "";
  loadMoreButton.classList.add("is-hidden");
  setStatus(status, message);
}

function renderResults(items, { append = false } = {}) {
  if (!append) {
    results.innerHTML = "";
  }

  if (!items.length && !append) {
    results.append(createEmptyState("Aucun film trouve pour cette recherche."));
    return;
  }

  items.forEach((movie) => {
    results.append(createMovieCard(movie));
  });
}

async function runSearch(query, page = 1, { append = false } = {}) {
  if (!query.trim()) {
    currentQuery = "";
    currentPage = 1;
    totalResults = 0;
    resetResults("Commencez a taper pour lancer une recherche.");
    return;
  }

  currentQuery = query;
  setStatus(status, "Recherche en cours...");
  loadMoreButton.disabled = true;

  try {
    const data = await searchMovies(query, page);
    const items = data.Search ?? [];
    totalResults = Number(data.totalResults ?? items.length);
    currentPage = page;

    renderResults(items, { append });

    const displayedCount = results.querySelectorAll(".movie-card").length;
    setStatus(status, `${displayedCount} resultat(s) affiche(s) sur ${totalResults}.`);

    if (displayedCount < totalResults) {
      loadMoreButton.classList.remove("is-hidden");
      loadMoreButton.disabled = false;
    } else {
      loadMoreButton.classList.add("is-hidden");
    }
  } catch (error) {
    if (!append) {
      results.innerHTML = "";
      results.append(createEmptyState(error.message));
    }

    loadMoreButton.classList.add("is-hidden");
    setStatus(status, error.message);
  } finally {
    loadMoreButton.disabled = false;
  }
}

input.addEventListener("input", (event) => {
  const query = event.target.value;

  window.clearTimeout(debounceId);
  debounceId = window.setTimeout(() => {
    currentPage = 1;
    runSearch(query, 1);
  }, 350);
});

loadMoreButton.addEventListener("click", () => {
  runSearch(currentQuery, currentPage + 1, { append: true });
});
