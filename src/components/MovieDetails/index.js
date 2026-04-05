// src/components/MovieDetails.js
import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import MovieCard from '../MovieCard'
import {getMovieDetailsURL, getMovieCastURL} from '../../api'
import './index.css'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(getMovieDetailsURL(id))
        const data = await response.json()
        setMovie(data)
      } catch (error) {
        console.error('Failed to fetch movie details', error)
      }
    }

    const fetchCast = async () => {
      try {
        const response = await fetch(getMovieCastURL(id))
        const data = await response.json()
        setCast(data.cast)
      } catch (error) {
        console.error('Failed to fetch cast details', error)
      }
    }

    fetchMovieDetails()
    fetchCast()
  }, [id])

  if (!movie) return <div>Loading...</div>

  return (
    <div className="movie-details-page">
      <h1>{movie.title}</h1>

      <div className="movie-info-container">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-info">
          <p>
            <strong>Rating:</strong> {movie.vote_average}
          </p>
          <p>
            <strong>Duration:</strong> {movie.runtime} mins
          </p>
          <p>
            <strong>Genre:</strong> {movie.genres.map(g => g.name).join(', ')}
          </p>
          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>
          <p>
            <strong>Overview:</strong> {movie.overview}
          </p>
        </div>
      </div>

      <h2>Cast</h2>
      <div className="movies-grid">
        {cast.map(member => (
          <MovieCard
            key={member.cast_id || member.credit_id}
            movie={member}
            isCast
          />
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
