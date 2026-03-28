export function setStatus(element, message) {
  element.textContent = message;
}

export function createEmptyState(message) {
  const box = document.createElement("div");
  box.className = "empty-state";
  box.textContent = message;
  return box;
}

export function createPoster({ title, poster, className }) {
  const img = document.createElement("img");
  img.className = className;
  img.alt = `Poster de ${title}`;
  img.loading = "lazy";
  img.src =
    poster && poster !== "N/A"
      ? poster
      : "https://placehold.co/600x900/f0e6d7/5f564d?text=Poster+indisponible";
  return img;
}
