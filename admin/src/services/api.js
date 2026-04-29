import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000/api'

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const api = {
  auth: {
    login: (data) => axiosInstance.post('/auth/login', data)
  },

  banners: {
    getAll: () => axiosInstance.get('/banners/all'),
    create: (data) => axiosInstance.post('/banners', data),
    update: (id, data) => axiosInstance.put(`/banners/${id}`, data),
    delete: (id) => axiosInstance.delete(`/banners/${id}`),
    sort: (ids) => axiosInstance.put('/banners/sort', { ids })
  },

  news: {
    get: (params) => axiosInstance.get('/news', { params }),
    getById: (id) => axiosInstance.get(`/news/${id}`),
    create: (data) => axiosInstance.post('/news', data),
    update: (id, data) => axiosInstance.put(`/news/${id}`, data),
    delete: (id) => axiosInstance.delete(`/news/${id}`),
    toggleTop: (id) => axiosInstance.put(`/news/${id}/top`)
  },

  projects: {
    get: (params) => axiosInstance.get('/projects', { params }),
    getById: (id) => axiosInstance.get(`/projects/${id}`),
    create: (data) => axiosInstance.post('/projects', data),
    update: (id, data) => axiosInstance.put(`/projects/${id}`, data),
    delete: (id) => axiosInstance.delete(`/projects/${id}`)
  },

  sections: {
    get: () => axiosInstance.get('/sections'),
    getByKey: (key) => axiosInstance.get(`/sections/${key}`),
    create: (data) => axiosInstance.post('/sections', data),
    update: (key, data) => axiosInstance.put(`/sections/${key}`, data),
    delete: (key) => axiosInstance.delete(`/sections/${key}`)
  },

  statistics: () => axiosInstance.get('/statistics'),

  upload: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return axiosInstance.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  }
}

export default api