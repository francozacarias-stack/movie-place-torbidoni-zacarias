<script setup>
import { ref } from 'vue'

const busqueda = ref('')

const emit = defineEmits(['buscar'])

function buscar() {
  emit('buscar', busqueda.value)
}
</script>

<template>
  <v-text-field
    v-model="busqueda"
    label="Buscar película"
    prepend-inner-icon="mdi-magnify"
    clearable
    variant="outlined"
    @keyup.enter="buscar"
    @click:clear="buscar"
  >
    <template #append>
      <v-btn icon="mdi-magnify" @click="buscar" />
    </template>
  </v-text-field>
</template>
