// src/api.js
const API_KEY = '65f44bcfd1d6458d6a35a7c09539cb52'

export const getPopularMoviesURL = (page = 1) =>
  `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`

export const getTopRatedMoviesURL = (page = 1) =>
  `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`

export const getUpcomingMoviesURL = (page = 1) =>
  `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`

export const getSearchMoviesURL = (query, page = 1) =>
  `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`

export const getMovieDetailsURL = id =>
  `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`

export const getMovieCastURL = id =>
  `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
