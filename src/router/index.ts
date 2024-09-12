import { createRouter, createWebHistory } from 'vue-router'
import rootView from '@/views/RootView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/trip/register',
      name: 'root',
      component: rootView
    },
  ]
})

export default router
