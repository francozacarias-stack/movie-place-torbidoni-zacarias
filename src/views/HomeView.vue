<script setup>
import Buscador from '@/components/Buscador.vue'
import GeneroFiltro from '@/components/GeneroFiltro.vue'
import MovieSeccion from '@/components/MovieSeccion.vue'
import logo from '@/img/movieplacelogo.png'

import { useMovies } from '@/composables/useMovies'

const {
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
} = useMovies()
</script>
<template>
  <RouterLink to="/" class="mt-5 d-flex align-center justify-center">
    <img :src="logo" alt="Movie Place" height="200" />
  </RouterLink>

  <p class="text-center">Todas tus películas en un solo lugar</p>

  <v-container>
    <Buscador @buscar="buscar" />

    <GeneroFiltro :generos="generos" @cambiarGenero="cambiarGenero" />

    <MovieSeccion
      v-if="modoBusqueda"
      :titulo="tituloResultados"
      :peliculas="resultados"
      :generos="generos"
      :expandible="false"
    />

    <v-pagination
      v-if="esBusquedaTexto && totalPaginasBusqueda > 1"
      v-model="paginaBusqueda"
      :length="Math.min(totalPaginasBusqueda, 500)"
      class="mt-6"
      @update:model-value="buscar(textoBusqueda, paginaBusqueda)"
    />

    <template v-else>
      <MovieSeccion
        titulo="Tendencias"
        icono="mdi-fire"
        :peliculas="tendencias"
        :generos="generos"
        tipo="tendencias"
      />

      <MovieSeccion
        titulo="Populares"
        icono="mdi-star-circle"
        :peliculas="populares"
        :generos="generos"
        tipo="populares"
      />

      <MovieSeccion
        titulo="Mejor Valoradas"
        icono="mdi-trophy"
        :peliculas="topRated"
        :generos="generos"
        tipo="top-rated"
      />

      <MovieSeccion
        titulo="En Cartelera"
        icono="mdi-movie-open"
        :peliculas="cartelera"
        :generos="generos"
        tipo="cartelera"
      />

      <MovieSeccion
        titulo="Próximos Estrenos"
        icono="mdi-calendar-clock"
        :peliculas="proximos"
        :generos="generos"
        tipo="proximos"
      />
    </template>
  </v-container>
</template>
