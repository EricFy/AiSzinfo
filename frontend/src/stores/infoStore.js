import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import mockArticles from '@/mock/articles'

export const useInfoStore = defineStore('info', () => {
  const articles = ref(mockArticles)
  const categories = ref([
    { id: 'primary', name: '小学', grades: ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'] },
    { id: 'middle', name: '初中', grades: ['初一', '初二', '初三'] },
    { id: 'high', name: '高中', grades: ['高一', '高二', '高三'] }
  ])
  const currentModule = ref('primary')
  const currentGrade = ref('')
  const isLoading = ref(false)
  const selectedArticle = ref(null)

  const filteredArticles = computed(() => {
    return articles.value.filter(article => {
      const gradeMatch = !currentGrade.value || article.grade === currentGrade.value
      const moduleMatch = article.module === currentModule.value
      return gradeMatch && moduleMatch
    })
  })

  function fetchArticles() {
    isLoading.value = true
    setTimeout(() => {
      isLoading.value = false
    }, 500)
  }

  function setModule(module) {
    currentModule.value = module
    currentGrade.value = ''
  }

  function setGrade(grade) {
    currentGrade.value = grade
  }

  function openArticle(article) {
    selectedArticle.value = article
  }

  function closeArticle() {
    selectedArticle.value = null
  }

  return {
    articles,
    categories,
    currentModule,
    currentGrade,
    isLoading,
    selectedArticle,
    filteredArticles,
    fetchArticles,
    setModule,
    setGrade,
    openArticle,
    closeArticle
  }
})
