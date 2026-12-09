import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Dashboard from './views/Dashboard.vue'
import Tasks from './views/Tasks.vue'
import Focus from './views/Focus.vue'
import Stats from './views/Stats.vue'
import Notes from './views/Notes.vue'
import Schedule from './views/Schedule.vue'
import About from './views/About.vue'
import './assets/style.css'

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard, meta: { title: 'ផ្ទាំងគ្រប់គ្រង · StudyFlow' } },
  { path: '/tasks', name: 'Tasks', component: Tasks, meta: { title: 'កិច្ចការរបស់ខ្ញុំ · StudyFlow' } },
  { path: '/focus', name: 'Focus', component: Focus, meta: { title: 'ម៉ោងផ្តោតអារម្មណ៍ · StudyFlow' } },
  { path: '/schedule', name: 'Schedule', component: Schedule, meta: { title: 'កាលវិភាគសិក្សា · StudyFlow' } },
  { path: '/notes', name: 'Notes', component: Notes, meta: { title: 'កំណត់ត្រាមេរៀន · StudyFlow' } },
  { path: '/stats', name: 'Stats', component: Stats, meta: { title: 'ស្ថិតិការសិក្សា · StudyFlow' } },
  { path: '/about', name: 'About', component: About, meta: { title: 'អំពីកម្មវិធី · StudyFlow' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'StudyFlow'
})

createApp(App).use(router).mount('#app')
