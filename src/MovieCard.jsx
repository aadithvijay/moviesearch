import React from "react";
import { useLocation } from "react-router-dom";

function MovieCard() {
  const location = useLocation();
  const movie = location.state?.movie;
  console.log(movie);

  const watchTrailer = () => {
    const query = `${movie.Title} trailer`;
    window.open(
      `https://www.youtube.com/results?search_query=${query}`,
      "_blank"
    );
  };

  if (!movie || movie.Response === "False") {
    return (
      <div
        style={{ minHeight: "100vh", fontFamily: "Google Sans" }}
        className="bgcolor d-flex justify-content-center align-items-center text-white"
      >
        <div className="text-center">
          <h1 className="fw-bold">Movie Not Found</h1>
          <p className="text-light">Try searching for another movie.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ minHeight: "100vh", fontFamily: "Google Sans" }}
      className="bgcolor d-flex justify-content-center align-items-center"
    >
      <div className="container d-flex justify-content-center">
        <div
          className="p-4 rounded-4 shadow-lg"
          style={{
            width: "900px",
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
          }}
        >
          <div className="row align-items-center">
            <div className="col-md-4 text-center">
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="img-fluid rounded-4"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-8">
              <h2 className="fw-bold mt-2">{movie.Title}</h2>
              <p className="text-light">
                {movie.Year} • {movie.Genre}
              </p>
              <p><strong>Director:</strong> {movie.Director}</p>
              <p><strong>Actors:</strong> {movie.Actors}</p>
              <p><strong>Language:</strong> {movie.Language}</p>
              <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>

              <p className="mt-3">
                <strong>Plot:</strong> {movie.Plot}
              </p>

              <button
                onClick={watchTrailer}
                className="btn btn-danger rounded-pill mt-2"
              >
                Watch Trailer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;