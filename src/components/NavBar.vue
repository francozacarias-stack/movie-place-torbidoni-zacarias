<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import logo from '@/img/movieplacesolologo.png'

const mostrar = ref(false)

const navItems = [
  { titulo: 'Home', to: '/', icono: 'mdi-home' },
  { titulo: 'Favorito', to: '/favorito', icono: 'mdi-heart' },
]
</script>

<template>
  <v-app-bar class="navbar" color="surface" elevation="0">
    <v-app-bar-nav-icon class="d-flex d-md-none" @click.stop="mostrar = !mostrar" />

    <v-app-bar-title>
      <RouterLink to="/" class="d-flex align-center">
        <img :src="logo" alt="Movie Place" height="50" />
      </RouterLink>
    </v-app-bar-title>

    <template class="d-none d-md-flex">
      <v-btn
        v-for="item in navItems"
        :key="item.to"
        class="mx-2 nav-btn"
        :to="item.to"
        :prepend-icon="item.icono"
      >
        {{ item.titulo }}
      </v-btn>
    </template>
  </v-app-bar>

  <v-navigation-drawer v-model="mostrar" temporary>
    <v-list nav>
      <v-list-item
        v-for="item in navItems"
        :key="item.to"
        :prepend-icon="item.icono"
        :to="item.to"
        rounded="lg"
        class="drawer-item"
      >
        {{ item.titulo }}
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
/* Barra superior */
.navbar {
  border-bottom: 2px solid rgb(var(--v-theme-primary));
}

/* Botones del menú */
.nav-btn {
  border-radius: 10px;
  transition: all 0.25s ease;
}

/* Hover */
.nav-btn:hover {
  background-color: rgba(var(--v-theme-primary), 0.15);
  color: rgb(var(--v-theme-primary));
}

/* Página activa */
:deep(a.router-link-active.nav-btn) {
  background-color: rgba(var(--v-theme-primary), 0.2);
  color: rgb(var(--v-theme-primary)) !important;
  font-weight: 600;
}

/* Animación al pasar el mouse */
.nav-btn:hover {
  transform: translateY(-2px);
}

/* Items del menú hamburguesa */
.drawer-item {
  transition: all 0.25s ease;
}

/* Hover */
.drawer-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.15);
  color: rgb(var(--v-theme-primary));
}

/* Ruta activa */
:deep(.drawer-item.router-link-active) {
  background-color: rgba(var(--v-theme-primary), 0.2);
  color: rgb(var(--v-theme-primary)) !important;
  font-weight: 600;
}
</style>
