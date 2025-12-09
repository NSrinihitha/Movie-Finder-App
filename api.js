export async function searchMovies(query, page = 1) {
  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&page=${page}`);
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

export async function getMovieById(id) {
  const res = await fetch(`/api/movie/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error("Network error");
  return res.json();
}
