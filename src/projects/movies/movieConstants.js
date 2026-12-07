// Shared genre lookup tables and poster URL resolver for CineScope

export const GENRE_OPTIONS = [
  { id: "All", label: "All Genres" },
  { id: "28", label: "Action" },
  { id: "12", label: "Adventure" },
  { id: "16", label: "Animation" },
  { id: "35", label: "Comedy" },
  { id: "80", label: "Crime" },
  { id: "18", label: "Drama" },
  { id: "10749", label: "Romance" },
  { id: "878", label: "Sci-Fi" },
  { id: "53", label: "Thriller" },
];

export const GENRE_MAP = GENRE_OPTIONS.reduce((acc, item) => {
  if (item.id !== "All") {
    acc[Number(item.id)] = item.label;
  }
  return acc;
}, {});

export function resolvePosterUrl(posterPath) {
  if (!posterPath) return null;
  if (posterPath.startsWith("http") || posterPath.startsWith("./")) {
    return posterPath;
  }
  return `https://image.tmdb.org/t/p/w500${posterPath}`;
}
