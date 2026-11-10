//This code defines the API service for the frontend application,
// providing functions to interact with the backend API for user
// registration, login, analysis, history retrieval, and follow-up messaging.
// It uses axios to make HTTP requests to the backend server at 'http://127.0.0.8000'.
//axios is a popular JavaScript library for making HTTP requests,
// and it allows us to create an instance with a predefined base 
// URL for our API calls. Each function corresponds to a specific API endpoint and handles the necessary data and headers for authentication when required.


import axios from 'axios';
const API = axios.create({
    baseURL: 'http://127.0.0.1:8000',
});

API.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token')
            localStorage.removeItem('userName')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers = config.headers || {}
        config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
})

//Register
export const registerUser = (UserData) => API.post('/users/register', UserData)

//Login
export const loginUser = (UserData) => API.post('/users/login', UserData)

//analyze
export const analyzeUI = (formData) => API.post('/analyze', formData)

//history
export const getHistory = () => API.get('/history', {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
})

//getAnalysis
export const getAnalysis = (analysis_id) => API.get(`/history/${analysis_id}/`)

export const getMe = () => API.get('/users/me')

export const sendFollowUp = (analysisId, message) => API.post('/analyze/follow-up',
    new URLSearchParams({ analysis_id: analysisId, message })
)