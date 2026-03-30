import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomeHead.css";

function HomeHead() {
  const [movieName, setMovieName] = useState("");
  const navigate = useNavigate();

  const searchMovie = async () => {
    if (!movieName.trim()) return;

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?t=${movieName}&apikey=f28eabc0`,
      );

      const data = await response.json();
      console.log(data);

      navigate("/movie", { state: { movie: data } });
    } catch (error) {
      console.log("Error fetching movie:", error);
    }
  };

  return (
    <div
      style={{ height: "75vh" }}
      className="d-flex justify-content-center align-items-center text-center"
    >
      <div className="w-50">
        <h1 className="text-white fw-bold mb-4">Search Movies</h1>

        <div className="input-group shadow-lg">
          <input
            type="text"
            placeholder="Search movies, series, short films..."
            className="form-control rounded-start-pill p-lg-3 p-2"
            value={movieName}
            onChange={(e) => setMovieName(e.target.value)}
          />

          <button style={{}}
            className="btn-grad"
            onClick={searchMovie}
          >
            Search
          </button>
        </div>

        <p className="text-light mt-4">
          Find your favorite movies, series and short films instantly
        </p>
      </div>
    </div>
  );
}

export default HomeHead;