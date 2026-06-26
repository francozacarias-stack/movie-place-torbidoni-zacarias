<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <RouterView name="navbar" />
    <v-main class="mx-5">
      <RouterView />
    </v-main>
  </v-app>
</template>

<style>
html,
body,
#app,
.v-application,
.v-main {
  background-color: #121212 !important;
}
</style>
