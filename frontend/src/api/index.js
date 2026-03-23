import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 10000
})

api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const articleAPI = {
  getList: (params) => api.get('/articles', { params }),
  getDetail: (id) => api.get(`/articles/${id}`)
}

export const categoryAPI = {
  getAll: () => api.get('/categories')
}

export default api
