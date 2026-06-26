<script setup>
import { ref, onMounted } from 'vue'

import Card from '@/components/Card.vue'

import { obtenerFavoritos } from '@/services/favoritosDB'

const peliculas = ref([])

onMounted(async () => {
  peliculas.value = await obtenerFavoritos()
})
</script>

<template>
  <v-container>
    <h1 class="mb-4">Mis favoritos</h1>

    <v-row>
      <v-col v-for="pelicula in peliculas" :key="pelicula.id" cols="12" sm="6" md="4" lg="3">
        <Card :pelicula="pelicula" />
      </v-col>
    </v-row>
  </v-container>
</template>
