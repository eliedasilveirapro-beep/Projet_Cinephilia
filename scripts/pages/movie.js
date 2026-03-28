import { getMovieById } from "../shared/api.js";
import { createPoster, setStatus } from "../shared/dom.js";

const details = document.querySelector("#movie-details");
const status = document.querySelector("#movie-status");

function formatFrenchDate(dateString) {
  if (!dateString || dateString === "N/A") {
    return "Non renseignee";
  }

  const parsedDate = new Date(dateString);
  if (Number.isNaN(parsedDate.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("fr-FR").format(parsedDate);
}

function renderRatings(ratings) {
  if (!ratings?.length) {
    return "";
  }

  return `
    <div class="rating-list">
      ${ratings
        .map(
          (rating) =>
            `<span class="rating-pill">${rating.Source} : ${rating.Value}</span>`,
        )
        .join("")}
    </div>
  `;
}

function renderMovie(movie) {
  details.innerHTML = "";

  const poster = createPoster({
    title: movie.Title,
    poster: movie.Poster,
    className: "movie-layout__poster",
  });

  const content = document.createElement("div");
  content.className = "movie-layout__content";
  content.innerHTML = `
    <p class="eyebrow">${movie.Year || ""}</p>
    <h1>${movie.Title}</h1>
    <p class="movie-layout__summary">${movie.Runtime || "Duree inconnue"} • ${movie.Country || "Pays inconnu"}</p>
    <p class="movie-layout__plot">${movie.Plot || "Resume indisponible."}</p>
    <dl class="meta-list">
      <dt>Genre</dt>
      <dd>${movie.Genre || "Non renseigne"}</dd>
      <dt>Acteurs</dt>
      <dd>${movie.Actors || "Non renseignes"}</dd>
      <dt>Realisateur</dt>
      <dd>${movie.Director || "Non renseigne"}</dd>
      <dt>Sortie DVD</dt>
      <dd>${formatFrenchDate(movie.DVD)}</dd>
    </dl>
    ${renderRatings(movie.Ratings)}
  `;

  details.append(poster, content);
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const imdbId = params.get("id");

  if (!imdbId) {
    setStatus(status, "Aucun identifiant de film n'a ete fourni.");
    return;
  }

  try {
    const movie = await getMovieById(imdbId);
    renderMovie(movie);
    setStatus(status, "");
  } catch (error) {
    setStatus(status, error.message);
  }
}

init();
