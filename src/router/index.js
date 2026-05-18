import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/properties',
    name: 'Properties',
    component: () => import('../views/PropertiesView.vue'),
  },
  {
    path: '/property-grid',
    name: 'PropertyGrid',
    component: () => import('../views/PropertisedetailingView.vue'),
  },
  {
    path: '/property-list',
    name: 'PropertyList',
    component: () => import('../views/PropertyListView.vue'),
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/ContactView.vue'),
  },
  {
    path: '/signin',
    name: 'SignIn',
    component: () => import('../views/SigninView.vue'),
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/SignUpView.vue'),
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/BlogView.vue'),
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutusView.vue'),
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('../views/FaqView.vue'),
  },
  {
    path: '/pricing',
    name: 'Pricing',
    component: () => import('../views/PricingView.vue'),
  },
  {
    path: '/services',
    name: 'Services',
    component: () => import('../views/ServicesView.vue'),
  },
  {
    path: '/agents',
    name: 'Agents',
    component: () => import('../views/AgentView.vue'),
  },
  {
    path: '/categories',
    name: 'Categories',
    component: () => import('../views/CategoriesView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
