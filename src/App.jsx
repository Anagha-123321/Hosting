
import React, { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import Watchlist from "./components/Watchlist";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fetch movies
  useEffect(() => {
    fetch("/movies.json")
      .then((response) => response.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  // Add movie to watchlist
  const addToWatchlist = (movie) => {
    setWatchlist((prev) => {
      if (prev.some((item) => item.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  // Remove movie from watchlist
  const removeFromWatchlist = (id) => {
    setWatchlist((prev) =>
      prev.filter((movie) => movie.id !== id)
    );
  };

  // Genre filter
  const filteredMovies =
    genre === "All"
      ? movies
      : movies.filter((movie) => movie.genre === genre);

  const genres = [
    "All",
    "Action",
    "Comedy",
    "Drama",
    "Sci-Fi",
    "Romance"
  ];

  return (
    <div className="app">

      <header>
        <h1>🎬 Movie Watchlist</h1>
        <p>Discover movies and manage your watchlist</p>
      </header>

      {/* Genre Filter */}
      <section className="filter-section">
        <h2>Filter by Genre</h2>

        <div className="filter-buttons">
          {genres.map((item) => (
            <button
              key={item}
              className={genre === item ? "active-filter" : ""}
              onClick={() => setGenre(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Movies Section */}
      <section className="movies-section">
        <h2>Available Movies</h2>

        {loading ? (
          <div className="spinner"></div>
        ) : filteredMovies.length === 0 ? (
          <p className="no-movies">No movies found</p>
        ) : (
          <div className="movie-container">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                title={movie.title}
                genre={movie.genre}
                year={movie.year}
                rating={movie.rating}
                isAdded={watchlist.some(
                  (item) => item.id === movie.id
                )}
                onAdd={() => addToWatchlist(movie)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Watchlist Section */}
      <Watchlist
        watchlist={watchlist}
        onRemove={removeFromWatchlist}
      />

    </div>
  );
}

export default App;
