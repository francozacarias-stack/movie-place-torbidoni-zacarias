<script setup>
import { ref, onMounted, computed } from 'vue'

import { getImageUrl } from '@/services/tmdb'
import { agregarFavorito, eliminarFavorito, esFavorito } from '@/services/favoritosDB'

const props = defineProps({
  pelicula: {
    type: Object,
    required: true,
  },
  generos: {
    type: Array,
    default: () => [],
  },
})

const favorito = ref(false)

onMounted(async () => {
  favorito.value = await esFavorito(props.pelicula.id)
})

const nombresGeneros = computed(() => {
  if (!props.pelicula.genre_ids) return ''

  return props.pelicula.genre_ids
    .map((id) => props.generos.find((g) => g.id === id)?.name)
    .filter(Boolean)
    .slice(0, 3)
    .join(' • ')
})

async function toggleFavorito() {
  if (favorito.value) {
    await eliminarFavorito(props.pelicula.id)

    favorito.value = false
  } else {
    await agregarFavorito({
      id: props.pelicula.id,
      title: props.pelicula.title,
      poster_path: props.pelicula.poster_path,
      vote_average: props.pelicula.vote_average,
      overview: props.pelicula.overview,
      release_date: props.pelicula.release_date,
      genre_ids: [...(props.pelicula.genre_ids || [])],
    })

    favorito.value = true
  }
}
</script>
<template>
  <v-card color="surface" class="movie-card mx-auto" max-width="344">
    <RouterLink :to="`/detalle/${pelicula.id}`">
      <div class="poster-container">
        <v-img :src="getImageUrl(pelicula.poster_path)" height="500" cover />

        <div class="overlay">
          <span>Ver más</span>
        </div>
      </div>
    </RouterLink>
    <v-card-title> {{ pelicula.title }} </v-card-title>
    <v-card-subtitle>⭐ {{ pelicula.vote_average }} </v-card-subtitle>
    <v-card-actions class="px-4">
      <span class="text-medium-emphasis generos">
        {{ nombresGeneros || pelicula.release_date?.split('-')[0] }}
      </span>

      <v-spacer />

      <v-btn
        :icon="favorito ? 'mdi-heart' : 'mdi-heart-outline'"
        color="primary"
        @click="toggleFavorito"
      />
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.movie-card {
  transition: all 0.25s ease;
  overflow: hidden;
}

.movie-card:hover {
  transform: translateY(-5px);
}

/* Evita subrayados del RouterLink */
a {
  text-decoration: none;
}

/* Contenedor del poster */
.poster-container {
  position: relative;
  overflow: hidden;
}

/* Efecto zoom suave al pasar el mouse */
.poster-container :deep(.v-img) {
  transition: transform 0.3s ease;
}

.poster-container:hover :deep(.v-img) {
  transform: scale(1.03);
}

/* Overlay oscuro */
.overlay {
  position: absolute;
  inset: 0;

  display: flex;
  justify-content: center;
  align-items: center;

  background: rgba(0, 0, 0, 0.65);

  opacity: 0;
  transition: opacity 0.25s ease;
}

.poster-container:hover .overlay {
  opacity: 1;
  backdrop-filter: blur(2px);
}

/* Botón Ver más */
.overlay span {
  position: relative;
  overflow: hidden;
  display: inline-block;

  background: rgb(var(--v-theme-primary));
  color: #000;

  padding: 12px 24px;
  border-radius: 999px;

  font-weight: 700;
  font-size: 1.1rem;

  cursor: pointer;

  transform: scale(0.9);
  transition: all 0.25s ease;
}

/* Hover del botón */
.overlay span:hover {
  transform: translateY(-2px) scale(1.15);
  box-shadow: 0 8px 25px rgba(212, 175, 55, 0.6);
  letter-spacing: 1px;
}

/* Efecto brillo */
.overlay span::before {
  content: '';

  position: absolute;
  top: 0;
  left: -120%;

  width: 60%;
  height: 100%;

  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);

  transition: left 0.5s ease;
}

/* Animación del brillo */
.overlay span:hover::before {
  left: 140%;
}

/* Título */
:deep(.v-card-title) {
  font-weight: 700;
  line-height: 1.3;
}

/* Rating */
:deep(.v-card-subtitle) {
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
}

/* Información adicional */
:deep(.v-card-text) {
  color: rgba(255, 255, 255, 0.75);
}

/* Favorito */
:deep(.v-btn) {
  transition: all 0.2s ease;
}

:deep(.v-btn:hover) {
  transform: scale(1.1);
}

.generos {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.75);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 220px;
}
</style>
