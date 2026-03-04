import { createRouter, createWebHistory } from 'vue-router'
import { getSession } from '@/services/sessionStorage'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/auth',
      component: () => import('@/layouts/AuthLayout.vue'),
      meta: { requiresAuth: false },
      children: [
        {
          path: 'login',
          name: 'login',
          meta: { title: 'Login' },
          component: () => import('@/views/LoginView.vue'),
        },
        {
          path: '',
          redirect: { name: 'login' },
        },
      ],
    },
    {
      path: '/',
      component: () => import('@/layouts/AdminLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/dashboard',
        },
        {
          path: 'dashboard',
          name: 'dashboard',
          meta: { title: 'Dashboard' },
          component: () => import('@/views/DashboardView.vue'),
        },
        {
          path: 'users',
          name: 'users',
          meta: { title: 'Usuarios' },
          component: () => import('@/views/UsersListView.vue'),
        },
        {
          path: 'users/new',
          name: 'users-new',
          meta: { title: 'Nuevo usuario' },
          component: () => import('@/views/UserFormView.vue'),
        },
        {
          path: 'users/:id/edit',
          name: 'users-edit',
          meta: { title: 'Editar usuario' },
          component: () => import('@/views/UserFormView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const session = getSession()
  if (to.meta.requiresAuth === true && !session) {
    next({ path: '/auth/login', replace: true })
    return
  }
  if (to.path.startsWith('/auth') && to.path !== '/auth/login') {
    next({ name: 'login', replace: true })
    return
  }
  if (to.path === '/auth/login' && session) {
    next({ path: '/', replace: true })
    return
  }
  next()
})

router.afterEach((to) => {
  const title = (to.meta.title as string) || 'Esqueleto'
  document.title = `Demo - ${title}`
})

export default router
