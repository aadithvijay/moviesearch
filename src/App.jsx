import { useState } from "react";
import "./App.css";
import Home from "./Home";
import { Route, Routes } from "react-router-dom";
import MovieCard from "./MovieCard";

function App() {

  const [movie, setMovie] = useState(null);

  const searchMovie = async (title) => {
    const res = await fetch(
      `https://www.omdbapi.com/?t=${title}&apikey=f28eabc0`
    );

    const data = await res.json();
    setMovie(data);
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<Home searchMovie={searchMovie} />} />
        <Route path="/movie" element={<MovieCard movie={movie} />} />
      </Routes>
    </>
  );
}

export default App;