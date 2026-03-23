import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import HighSchoolPage from '@/views/HighSchoolPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/highschool',
    name: 'HighSchool',
    component: HighSchoolPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
