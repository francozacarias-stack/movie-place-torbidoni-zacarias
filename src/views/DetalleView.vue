<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { getMovieDetails, getImageUrl } from '@/services/tmdb'

import { agregarFavorito, eliminarFavorito, esFavorito } from '@/services/favoritosDB'

const route = useRoute()
const router = useRouter()

const pelicula = ref(null)
const favorito = ref(false)

async function cargarPelicula() {
  try {
    pelicula.value = await getMovieDetails(route.params.id)

    favorito.value = await esFavorito(pelicula.value.id)
  } catch (error) {
    console.error(error)
  }
}

async function toggleFavorito() {
  if (favorito.value) {
    await eliminarFavorito(pelicula.value.id)

    favorito.value = false
  } else {
    await agregarFavorito({
      id: pelicula.value.id,
      title: pelicula.value.title,
      poster_path: pelicula.value.poster_path,
      vote_average: pelicula.value.vote_average,
      overview: pelicula.value.overview,
      release_date: pelicula.value.release_date,
    })

    favorito.value = true
  }
}

function volver() {
  router.back()
}

onMounted(cargarPelicula)
</script>

<template>
  <v-container v-if="pelicula">
    <v-btn class="mb-4" prepend-icon="mdi-arrow-left" @click="volver"> Volver </v-btn>

    <v-row>
      <v-col cols="12" md="4">
        <v-img :src="getImageUrl(pelicula.poster_path)" cover rounded />
      </v-col>

      <v-col cols="12" md="8">
        <div class="d-flex justify-space-between align-center mb-4">
          <h1>{{ pelicula.title }}</h1>

          <v-btn
            :icon="favorito ? 'mdi-heart' : 'mdi-heart-outline'"
            color="primary"
            @click="toggleFavorito"
          />
        </div>

        <p class="text-h6">⭐ {{ pelicula.vote_average }}</p>

        <p>
          <strong>Fecha de estreno:</strong>
          {{ pelicula.release_date }}
        </p>

        <p>
          <strong>Duración:</strong>
          {{ pelicula.runtime }} minutos
        </p>

        <p>
          <strong>Idioma original:</strong>
          {{ pelicula.original_language }}
        </p>

        <p>
          <strong>Géneros:</strong>

          <span v-for="(genero, index) in pelicula.genres" :key="genero.id">
            {{ genero.name }}<span v-if="index < pelicula.genres.length - 1">, </span>
          </span>
        </p>

        <h3 class="mt-4">Sinopsis</h3>

        <p>
          {{ pelicula.overview || 'Sin descripción disponible.' }}
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>
