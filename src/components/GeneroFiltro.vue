<script setup>
defineProps({
  generos: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['cambiarGenero'])
</script>

<template>
  <v-select
    :items="generos"
    item-title="name"
    item-value="id"
    label="Filtrar por género"
    clearable
    @update:modelValue="emit('cambiarGenero', $event)"
  />
</template>
