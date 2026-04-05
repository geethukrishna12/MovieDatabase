// src/components/MovieCard.js
import {useHistory} from 'react-router-dom'
import './index.css'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

const MovieCard = ({movie, isCast = false}) => {
  const history = useHistory()

  const handleViewDetails = () => {
    if (!isCast) {
      history.push(`/movie/${movie.id}`)
    }
  }

  return (
    <div className={`movie-card ${isCast ? 'cast-card' : ''}`}>
      {movie.poster_path || movie.profile_path ? (
        <img
          src={IMAGE_BASE_URL + (movie.poster_path || movie.profile_path)}
          alt={movie.title || movie.name || movie.original_name}
        />
      ) : (
        <div className="no-image">No Image</div>
      )}

      <div className="movie-info">
        {isCast ? (
          <>
            <h3>{movie.name}</h3>
            <p>as {movie.character}</p>
          </>
        ) : (
          <>
            <h3>{movie.title || movie.name || movie.original_name}</h3>
            {movie.vote_average && <p>Rating: {movie.vote_average}</p>}
            <div className="view-details-container">
              <button type="button" onClick={handleViewDetails}>
                View Details
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MovieCard
