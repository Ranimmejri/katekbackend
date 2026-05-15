import axios from 'axios'

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080'

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
})

export const apiService = {
  services: () => api.get('/api/services'),
  projects: () => api.get('/api/projects'),
  team: () => api.get('/api/team'),
  testimonials: () => api.get('/api/testimonials'),
  contact: (data: any) => api.post('/api/contact', data)
}
