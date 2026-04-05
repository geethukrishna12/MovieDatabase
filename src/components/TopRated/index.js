// src/components/TopRated.js
import {useState, useEffect} from 'react'
import MovieCard from '../MovieCard'
import {getTopRatedMoviesURL} from '../../api' // define in api.js

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const response = await fetch(getTopRatedMoviesURL(page))
        const data = await response.json()
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Failed to fetch top rated movies', error)
      }
    }

    fetchTopRated()
  }, [page])

  const handlePrev = () => page > 1 && setPage(page - 1)
  const handleNext = () => page < totalPages && setPage(page + 1)

  return (
    <div className="page-container">
      <h1>Top Rated</h1>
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

export default TopRated
