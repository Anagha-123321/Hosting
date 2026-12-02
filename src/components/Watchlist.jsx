
import React from "react";

function Watchlist({ watchlist, onRemove }) {
  return (
    <div className="watchlist">

      <h2>My Watchlist</h2>

      {watchlist.length === 0 ? (
        <p>Your watchlist is empty.</p>
      ) : (
        watchlist.map((movie) => (
          <div className="watchlist-item" key={movie.id}>

            <div>
              <h3>{movie.title}</h3>
              <p>
                {movie.genre} | {movie.year} | ⭐ {movie.rating}
              </p>
            </div>

            <button
              className="remove-btn"
              onClick={() => onRemove(movie.id)}
            >
              Remove
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default Watchlist;
