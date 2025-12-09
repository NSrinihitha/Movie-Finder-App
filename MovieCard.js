import React from "react";

export default function MovieCard({ movie, onOpen }) {
  return (
    <div className="movie-card" onClick={() => onOpen(movie.imdbID)}>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
        alt={movie.Title}
        className="poster"
      />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
}
