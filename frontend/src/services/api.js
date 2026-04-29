import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000/api'

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

export const api = {
  banners: {
    get: () => axiosInstance.get('/banners'),
    getAll: (token) => axiosInstance.get('/banners/all', {
      headers: { Authorization: `Bearer ${token}` }
    }),
    create: (data, token) => axiosInstance.post('/banners', data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    update: (id, data, token) => axiosInstance.put(`/banners/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    delete: (id, token) => axiosInstance.delete(`/banners/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    sort: (ids, token) => axiosInstance.put('/banners/sort', { ids }, {
      headers: { Authorization: `Bearer ${token}` }
    })
  },

  news: {
    get: (params) => axiosInstance.get('/news', { params }),
    getById: (id) => axiosInstance.get(`/news/${id}`),
    create: (data, token) => axiosInstance.post('/news', data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    update: (id, data, token) => axiosInstance.put(`/news/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    delete: (id, token) => axiosInstance.delete(`/news/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    toggleTop: (id, token) => axiosInstance.put(`/news/${id}/top`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
  },

  projects: {
    get: (params) => axiosInstance.get('/projects', { params }),
    getById: (id) => axiosInstance.get(`/projects/${id}`),
    create: (data, token) => axiosInstance.post('/projects', data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    update: (id, data, token) => axiosInstance.put(`/projects/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    delete: (id, token) => axiosInstance.delete(`/projects/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
  },

  sections: {
    get: () => axiosInstance.get('/sections'),
    getByKey: (key) => axiosInstance.get(`/sections/${key}`),
    create: (data, token) => axiosInstance.post('/sections', data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    update: (key, data, token) => axiosInstance.put(`/sections/${key}`, data, {
      headers: { Authorization: `Bearer ${token}` }
    }),
    delete: (key, token) => axiosInstance.delete(`/sections/${key}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
  },

  auth: {
    login: (data) => axiosInstance.post('/auth/login', data),
    logout: () => axiosInstance.post('/auth/logout')
  },

  upload: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return axiosInstance.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  statistics: () => axiosInstance.get('/statistics')
}

export default api