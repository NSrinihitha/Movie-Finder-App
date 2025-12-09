import React, { useEffect, useState } from "react";
import { getMovieById } from "./api";

export default function MovieDetailsModal({ imdbID, onClose }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!imdbID) return;
    setLoading(true);
    setError("");
    getMovieById(imdbID)
      .then((m) => setMovie(m))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [imdbID]);

  if (!imdbID) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          movie && (
            <div className="details">
              <img
                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
                alt={movie.Title}
                className="details-poster"
              />
              <div className="details-info">
                <h2>{movie.Title} ({movie.Year})</h2>
                <p><strong>Genre:</strong> {movie.Genre}</p>
                <p><strong>Runtime:</strong> {movie.Runtime}</p>
                <p><strong>Director:</strong> {movie.Director}</p>
                <p><strong>Actors:</strong> {movie.Actors}</p>
                <p><strong>Plot:</strong> {movie.Plot}</p>
                <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
