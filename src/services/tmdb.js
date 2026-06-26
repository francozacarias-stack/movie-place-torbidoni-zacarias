const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL
const TOKEN = import.meta.env.VITE_TMDB_TOKEN

async function request(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`)
  }

  return await response.json()
}

export function getImageUrl(path) {
  return `https://image.tmdb.org/t/p/w500${path}`
}

/* ===========================
   PELÍCULAS POPULARES
=========================== */

export function getPopularMovies(page = 1) {
  return request(`/movie/popular?language=es-419&page=${page}`)
}

/* ===========================
   BUSCAR PELÍCULAS
=========================== */

export function searchMovies(query, page = 1) {
  return request(`/search/movie?query=${encodeURIComponent(query)}&language=es-419&page=${page}`)
}

/* ===========================
   DETALLE DE UNA PELÍCULA
=========================== */

export function getMovieDetails(id) {
  return request(`/movie/${id}?language=es-419`)
}

/* ===========================
   GÉNEROS
=========================== */

export function getGenres() {
  return request('/genre/movie/list?language=es-419')
}

/* ===========================
   PELÍCULAS POR GÉNERO
=========================== */

export function getMoviesByGenre(genreId, page = 1) {
  return request(`/discover/movie?with_genres=${genreId}&language=es-419&page=${page}`)
}

/* ===========================
   MEJOR VALORADAS
=========================== */

export function getTopRatedMovies(page = 1) {
  return request(`/movie/top_rated?language=es-419&page=${page}`)
}

/* ===========================
   EN CARTELERA
=========================== */

export function getNowPlayingMovies(page = 1) {
  return request(`/movie/now_playing?language=es-419&page=${page}`)
}

/* ===========================
   PRÓXIMOS ESTRENOS
=========================== */

export function getUpcomingMovies(page = 1) {
  return request(`/movie/upcoming?language=es-419&page=${page}`)
}

/* ===========================
   TENDENCIAS
=========================== */

export function getTrendingMovies(page = 1) {
  return request(`/trending/movie/week?language=es-419&page=${page}`)
}

/* ===========================
   SIMILARES
=========================== */

export function getSimilarMovies(id) {
  return request(`/movie/${id}/similar?language=es-419`)
}

export async function getMoviesByType(tipo, page = 1) {
  switch (tipo) {
    case 'populares':
      return getPopularMovies(page)

    case 'tendencias':
      return getTrendingMovies(page)

    case 'top-rated':
      return getTopRatedMovies(page)

    case 'cartelera':
      return getNowPlayingMovies(page)

    case 'proximos':
      return getUpcomingMovies(page)

    default:
      return { results: [] }
  }
}
