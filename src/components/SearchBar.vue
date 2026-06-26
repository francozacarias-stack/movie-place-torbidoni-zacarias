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
    @keyup.enter="buscar"
  />
</template>
