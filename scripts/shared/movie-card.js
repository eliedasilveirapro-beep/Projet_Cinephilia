import { createPoster } from "./dom.js";

export function createMovieCard(movie, { showPlot = false } = {}) {
  const article = document.createElement("article");
  article.className = "movie-card";

  article.append(
    createPoster({
      title: movie.Title,
      poster: movie.Poster,
      className: "movie-card__poster",
    }),
  );

  const body = document.createElement("div");
  body.className = "movie-card__body";

  const title = document.createElement("h3");
  title.className = "movie-card__title";
  title.textContent = movie.Title;

  const meta = document.createElement("p");
  meta.className = "movie-card__meta";
  meta.textContent = [movie.Year, movie.Genre].filter(Boolean).join(" • ");

  const link = document.createElement("a");
  link.className = "movie-card__link";
  link.href = `./movie.html?id=${encodeURIComponent(movie.imdbID)}`;
  link.textContent = "En savoir plus";

  body.append(title, meta);

  if (showPlot && movie.Plot && movie.Plot !== "N/A") {
    const plot = document.createElement("p");
    plot.className = "movie-card__plot";
    plot.textContent = movie.Plot;
    body.append(plot);
  }

  body.append(link);
  article.append(body);

  return article;
}
