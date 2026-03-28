import { TRENDING_FEATURED, TRENDING_2024_MORE } from "../data/trending.js";
import { getMovieByTitle } from "../shared/api.js";
import { createEmptyState, setStatus } from "../shared/dom.js";
import { createMovieCard } from "../shared/movie-card.js";

const grid = document.querySelector("#trending-grid");
const status = document.querySelector("#trending-status");
const loadMoreButton = document.querySelector("#load-more-trending");

async function renderMovies(titles, { append = false } = {}) {
  setStatus(status, "Chargement des films...");
  loadMoreButton.disabled = true;

  try {
    const movies = await Promise.all(
      titles.map(async (title) => {
        try {
          return await getMovieByTitle(title);
        } catch {
          return null;
        }
      }),
    );

    const validMovies = movies.filter(Boolean);

    if (!append) {
      grid.innerHTML = "";
    }

    if (!validMovies.length && !append) {
      grid.append(createEmptyState("Aucun film tendance n'a pu etre charge."));
      setStatus(status, "Aucun resultat disponible.");
      return;
    }

    validMovies.forEach((movie) => {
      grid.append(createMovieCard(movie, { showPlot: true }));
    });

    setStatus(status, `${validMovies.length} film(s) affiche(s).`);
  } catch (error) {
    grid.innerHTML = "";
    grid.append(createEmptyState(error.message));
    setStatus(status, error.message);
  } finally {
    loadMoreButton.disabled = false;
  }
}

loadMoreButton.addEventListener("click", async () => {
  loadMoreButton.classList.add("is-hidden");
  await renderMovies(TRENDING_2024_MORE, { append: true });
  setStatus(status, "Selection 2024 completee.");
});

renderMovies(TRENDING_FEATURED);
