import axios from 'axios';
const API = axios.create({
    baseURL: 'http://127.0.0.1:8000',
});

//Register
export const registerUser = (UserData) => API.post('/users/register', UserData)

//Login
export const loginUser = (UserData) => API.post('/users/login', UserData)

//analyze
export const analyzeUI = (formData) => API.post('/analyze', formData, {
    headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
})

//history
export const getHistory = () => API.get(`/history`, {
    headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
})

//getAnalysis
export const getAnalysis = (analysis_id) => API.get(`/history/${analysis_id}/`, {
    headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
})

export const getMe = () => API.get('/users/me', {
    headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
})