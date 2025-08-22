import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);

  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  }
  function formatDate(dateString) {
    if (!dateString) return "N/A"; // fallback if date is missing
    const date = new Date(dateString);

    // Format options
    const options = { day: "numeric", month: "long", year: "numeric" };
    let formatted = date.toLocaleDateString("en-US", options);

    // Add "st", "nd", "rd", "th" suffix to the day
    const day = date.getDate();
    const suffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";

    // Replace the day with suffix (e.g. "2 July, 2025" → "2nd July, 2025")
    formatted = formatted.replace(/^\d+/, (match) => match + suffix);

    return formatted;
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            ♥
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>Released on: {formatDate(movie.release_date)}</p>
      </div>
    </div>
  );
}

export default MovieCard;
