<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

import MovieSeccion from '@/components/MovieSeccion.vue'

import { getMoviesByType, getGenres } from '@/services/tmdb'

const route = useRoute()

const peliculas = ref([])

const generos = ref([])

const titulo = ref('')

const pagina = ref(1)

const totalPaginas = ref(1)

async function cargarPeliculas() {
  const [data, dataGenres] = await Promise.all([
    getMoviesByType(route.params.tipo, pagina.value),
    getGenres(),
  ])

  peliculas.value = data.results
  generos.value = dataGenres.genres

  totalPaginas.value = data.total_pages

  switch (route.params.tipo) {
    case 'populares':
      titulo.value = '⭐ Películas Populares'
      break

    case 'tendencias':
      titulo.value = '🔥 Tendencias'
      break

    case 'top-rated':
      titulo.value = '🏆 Mejor Valoradas'
      break

    case 'cartelera':
      titulo.value = '🎬 En Cartelera'
      break

    case 'proximos':
      titulo.value = '⏳ Próximos Estrenos'
      break
  }
}

watch(pagina, cargarPeliculas)

watch(
  () => route.params.tipo,
  () => {
    pagina.value = 1
    cargarPeliculas()
  },
)

onMounted(cargarPeliculas)
</script>

<template>
  <v-container>
    <MovieSeccion :titulo="titulo" :peliculas="peliculas" :generos="generos" :expandible="false" />

    <div class="d-flex justify-center my-8">
      <v-pagination v-model="pagina" :length="Math.min(totalPaginas, 500)" />
    </div>
  </v-container>
</template>
