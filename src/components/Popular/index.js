import {useState, useEffect} from 'react'
import MovieCard from '../MovieCard'
import {getPopularMoviesURL} from '../../api'

import './index.css'

const Popular = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const response = await fetch(getPopularMoviesURL(page))
        const data = await response.json()
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Failed to fetch popular movies', error)
      }
    }

    fetchPopularMovies()
  }, [page])

  const handlePrev = () => {
    if (page > 1) setPage(page - 1)
  }

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1)
  }

  return (
    <div className="page-container">
      <h1>Popular</h1> {/* This heading is now always rendered for tests */}
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      <div className="pagination">
        <button type="button" onClick={handlePrev} disabled={page === 1}>
          Previous
        </button>
        <span>
          {page} / {totalPages}
        </span>
        <button
          type="button"
          onClick={handleNext}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Popular
