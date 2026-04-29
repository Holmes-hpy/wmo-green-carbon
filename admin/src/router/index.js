import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/news',
    name: 'News',
    component: () => import('../views/NewsManager.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/news/add',
    name: 'AddNews',
    component: () => import('../views/NewsForm.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/news/edit/:id',
    name: 'EditNews',
    component: () => import('../views/NewsForm.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/banners',
    name: 'Banners',
    component: () => import('../views/BannerManager.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('../views/ProjectManager.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/projects/add',
    name: 'AddProject',
    component: () => import('../views/ProjectForm.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/projects/edit/:id',
    name: 'EditProject',
    component: () => import('../views/ProjectForm.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/sections',
    name: 'Sections',
    component: () => import('../views/SectionManager.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router