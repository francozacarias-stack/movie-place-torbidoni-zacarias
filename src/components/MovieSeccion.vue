<script setup>
import { ref } from 'vue'
import Card from '@/components/Card.vue'

const abierta = ref(false)

defineProps({
  titulo: {
    type: String,
    required: true,
  },
  peliculas: {
    type: Array,
    required: true,
  },
  tipo: {
    type: String,
    default: '',
  },
  expandible: {
    type: Boolean,
    default: true,
  },
  icono: {
    type: String,
    default: '',
  },
  generos: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <div class="my-6">
    <div class="d-flex justify-space-between align-center">
      <div class="d-flex align-center">
        <v-icon v-if="icono" class="me-2" color="primary">
          {{ icono }}
        </v-icon>

        <h2 class="section-title">
          {{ titulo }}
        </h2>
      </div>

      <v-btn
        v-if="expandible"
        :icon="abierta ? 'mdi-chevron-up' : 'mdi-chevron-down'"
        variant="text"
        @click="abierta = !abierta"
      />
    </div>

    <div v-if="!expandible || abierta">
      <v-row class="mt-2">
        <v-col
          v-for="pelicula in expandible ? peliculas.slice(0, 8) : peliculas"
          :key="pelicula.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <Card :pelicula="pelicula" :generos="generos" />
        </v-col>
      </v-row>

      <div v-if="expandible && tipo" class="text-center mt-4">
        <v-btn color="primary" :to="`/categoria/${tipo}`"> Ver más </v-btn>
      </div>
    </div>
  </div>
</template>

<style scoped>
.section-title {
  color: rgb(var(--v-theme-primary));
  font-weight: 700;
  margin-bottom: 16px;
}
</style>
