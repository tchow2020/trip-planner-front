import { createRouter, createWebHistory } from 'vue-router'
import Root from '@/views/Root.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'root',
      component: Root
    },
  ]
})

export default router
