// src/components/Upcoming.js
import {useState, useEffect} from 'react'
import MovieCard from '../MovieCard'
import {getUpcomingMoviesURL} from '../../api' // define in api.

import './index.css'

const Upcoming = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const response = await fetch(getUpcomingMoviesURL(page))
        const data = await response.json()
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Failed to fetch upcoming movies', error)
      }
    }

    fetchUpcoming()
  }, [page])

  const handlePrev = () => page > 1 && setPage(page - 1)
  const handleNext = () => page < totalPages && setPage(page + 1)

  return (
    <div className="page-container">
      <h1>Upcoming</h1>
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

export default Upcoming
