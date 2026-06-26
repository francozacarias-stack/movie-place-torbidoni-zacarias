import { ref, onMounted } from 'vue'

import {
  getGenres,
  getPopularMovies,
  getTrendingMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
  searchMovies,
  getMoviesByGenre,
} from '@/services/tmdb'

export function useMovies() {
  const generos = ref([])

  const populares = ref([])
  const tendencias = ref([])
  const topRated = ref([])
  const cartelera = ref([])
  const proximos = ref([])

  const resultados = ref([])

  const modoBusqueda = ref(false)
  const esBusquedaTexto = ref(false)
  const tituloResultados = ref('')

  const paginaBusqueda = ref(1)
  const totalPaginasBusqueda = ref(1)
  const textoBusqueda = ref('')

  async function cargarHome() {
    try {
      const [dataPopular, dataTrending, dataTop, dataNow, dataUpcoming, dataGenres] =
        await Promise.all([
          getPopularMovies(),
          getTrendingMovies(),
          getTopRatedMovies(),
          getNowPlayingMovies(),
          getUpcomingMovies(),
          getGenres(),
        ])

      populares.value = dataPopular.results
      tendencias.value = dataTrending.results
      topRated.value = dataTop.results
      cartelera.value = dataNow.results
      proximos.value = dataUpcoming.results

      generos.value = dataGenres.genres
    } catch (error) {
      console.error(error)
    }
  }

  async function buscar(texto, pagina = 1) {
    if (!texto || texto.trim() === '') {
      modoBusqueda.value = false
      esBusquedaTexto.value = false

      paginaBusqueda.value = 1
      totalPaginasBusqueda.value = 1
      textoBusqueda.value = ''

      return
    }

    textoBusqueda.value = texto

    const data = await searchMovies(texto, pagina)

    resultados.value = data.results

    paginaBusqueda.value = data.page
    totalPaginasBusqueda.value = data.total_pages

    tituloResultados.value = `Resultados para "${texto}"`

    modoBusqueda.value = true
    esBusquedaTexto.value = true
  }

  async function cambiarGenero(idGenero) {
    if (!idGenero) {
      modoBusqueda.value = false
      esBusquedaTexto.value = false
      return
    }

    const data = await getMoviesByGenre(idGenero)

    resultados.value = data.results

    const genero = generos.value.find((g) => g.id === idGenero)

    tituloResultados.value = `Género: ${genero?.name}`

    modoBusqueda.value = true
    esBusquedaTexto.value = false
  }

  onMounted(() => {
    cargarHome()
  })

  return {
    generos,

    populares,
    tendencias,
    topRated,
    cartelera,
    proximos,

    resultados,

    modoBusqueda,
    esBusquedaTexto,
    tituloResultados,

    paginaBusqueda,
    totalPaginasBusqueda,
    textoBusqueda,

    buscar,
    cambiarGenero,
  }
}
