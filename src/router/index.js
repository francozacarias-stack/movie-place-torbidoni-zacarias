import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    // component: HomeView,
    components: {
      default: () => import('@/views/HomeView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
  {
    path: '/detalle/:id',
    components: {
      default: () => import('@/views/DetalleView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
  {
    path: '/favorito',
    components: {
      default: () => import('@/views/FavoritoView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
  {
    path: '/categoria/:tipo',
    components: {
      default: () => import('@/views/CategoriaView.vue'),
      navbar: () => import('@/components/NavBar.vue'),
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
