import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: HomeView,
      meta: { title: 'Nyein Chan Aung · Backend & Mobile Developer | Laravel, Flutter & MySQL' },
    },
    {
      path: '/work',
      component: () => import('./views/WorkView.vue'),
      meta: { title: 'Work · Nyein Chan Aung | Backend & Mobile Development' },
    },
    { path: '/work/:slug', component: () => import('./views/CaseStudyView.vue') },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('./views/NotFoundView.vue'),
      meta: { title: 'Page not found · Nyein Chan Aung' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.path === from.path && to.hash === from.hash) return false
    if (to.hash)
      return {
        el: to.hash,
        top: 100,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      }
    return { top: 0 }
  },
})
router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title as string
})
