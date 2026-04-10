// src/components/SearchResults.js
import {useState, useEffect} from 'react'
import MovieCard from '../MovieCard'
import {getSearchMoviesURL} from '../../api' // define in api.

import './index.css'

const SearchResults = ({query, onClear}) => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const response = await fetch(getSearchMoviesURL(query, page))
        const data = await response.json()
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Failed to fetch search results', error)
      }
    }

    if (query) fetchSearchResults()
  }, [query, page])

  const handlePrev = () => page > 1 && setPage(page - 1)
  const handleNext = () => page < totalPages && setPage(page + 1)

  return (
    <div className="page-container">
      <div className="clear-btn-container">
        <h1>{`Search Results for ${query}`}</h1>
        <button type="button" onClick={onClear} className="clear-btn">
          Clear Search
        </button>
      </div>

      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {movies.length > 0 && (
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
      )}
    </div>
  )
}

export default SearchResults
