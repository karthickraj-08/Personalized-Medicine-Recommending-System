import axios from 'axios'

const API_BASE = 'http://localhost:5000/api'

const api = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json'
    }
})

// ── Medicine endpoints ──
export const getAllMedicines = () => api.get('/medicines')
export const getMedicineById = (id) => api.get(`/medicines/${id}`)
export const getMedicinesByCategory = (category) => api.get(`/medicines?category=${category}`)

// ── Symptom endpoints ──
export const getAllSymptoms = () => api.get('/symptoms')
export const getCategories = () => api.get('/categories')

// ── Recommendation endpoint ──
export const getRecommendations = (symptoms, options = {}) => {
    return api.post('/recommend', {
        symptoms,
        top_n: options.topN || 10,
        category: options.category || null,
        severity: options.severity || null
    })
}

// ── User endpoints ──
export const createUser = (userData) => api.post('/users', userData)
export const getUser = (userId) => api.get(`/users/${userId}`)
export const getUserHistory = (userId) => api.get(`/users/${userId}/history`)
export const saveToHistory = (userId, data) => api.post(`/users/${userId}/history`, data)

export default api
