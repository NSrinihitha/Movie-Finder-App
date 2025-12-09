import React, { useState } from "react";
import { searchMovies } from "./api";
import MovieCard from "./MovieCard";
import MovieDetailsModal from "./MovieDetailsModal";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  async function doSearch(p = 1) {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await searchMovies(query, p);
      if (res.Response === "False") {
        setMovies([]);
        setTotalResults(0);
        setError(res.Error || "No results");
      } else {
        setMovies(res.Search || []);
        setTotalResults(Number(res.totalResults || 0));
        setPage(p);
      }
    } catch (e) {
      setMovies([]);
      setTotalResults(0);
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="container">
      <h1>Movie Search</h1>

      <div className="search-bar">
        <input
          placeholder="Search movies by title (e.g., Inception)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && doSearch(1)}
        />
        <button onClick={() => doSearch(1)}>Search</button>
      </div>

      {loading && <div className="info">Loading...</div>}
      {error && <div className="error">{error}</div>}

      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.imdbID} movie={m} onOpen={(id) => setSelectedId(id)} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => doSearch(page - 1)}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => doSearch(page + 1)}>Next</button>
        </div>
      )}

      <MovieDetailsModal imdbID={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
}
