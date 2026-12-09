import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Dashboard from './views/Dashboard.vue'
import Tasks from './views/Tasks.vue'
import About from './views/About.vue'
import './assets/style.css'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
    meta: { title: 'Dashboard · StudyFlow' }
  },
  {
    path: '/tasks',
    name: 'Tasks',
    component: Tasks,
    meta: { title: 'My Tasks · StudyFlow' }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { title: 'About · StudyFlow' }
  },
  // បញ្ជូនទៅ Dashboard វិញដោយស្វ័យប្រវត្តិ បើវាយ URL ខុស
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // រំកិលទៅកំពូលទំព័រដោយរលូនរាល់ពេលប្តូរ Route
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

// ប្តូរចំណងជើងលើ Browser Tab តាមទំព័រនីមួយៗ
router.afterEach((to) => {
  document.title = to.meta.title || 'StudyFlow'
})

createApp(App).use(router).mount('#app')
