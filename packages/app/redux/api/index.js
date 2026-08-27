import axios from 'axios'
import { API_TOKEN } from '../../constants/strapi.constants.js'
import { URL } from '../../constants/strapi.constants.js'
const API = axios.create({
  baseURL: `${URL}/api`,
})
console.log(URL)
const token = API_TOKEN
API.interceptors.request.use((req) => {
  req.headers.Authorization = `Bearer ${token}`
  return req
})

// USERS
export const fetchUser = () => API.get('/users?populate=*')
export const fetchUserById = (id) => API.get(`/users/${id}?populate=*`)
export const deleteUser = (id) => API.delete(`/users/${id}?populate=*`)
export const signUp = (newUser) =>
  API.post('/auth/local/register?populate=*', newUser, console.log(newUser))
export const signIn = (newUser) => API.post('/auth/local?populate=*', newUser)
export const sendOTP = (email) => API.post('/send-otp', email)
export const verifyOTP = (email, otp) => API.post('/verify-otp', { email, otp })
export const resetPassword = (id, updatedPassword) =>
  API.put(`/users/${id}`, { password: updatedPassword })
export const updateUser = (id, updatedData) =>
  API.put(`/users/${id}`, updatedData )

// profile
export const createProfile = (newProfile) =>
  API.post('/profiles?populate=*', newProfile)
export const fetchProfile = () => API.get('/profiles?populate=*')
export const fetchProfileById = (id) => API.get(`/profiles/${id}?populate=*`)
export const deleteProfile = (id) => API.delete(`/profiles/${id}?populate=*`)
export const updateProfile = (id, updatedData) =>
  API.put(`/profiles/${id}`, { data: updatedData })

// Project
export const createProject = (newProject) =>
  API.post('/projects?populate=*', { data: newProject })
export const fetchProject = () => API.get('/projects?populate=*')
export const fetchProjectById = (id) => API.get(`/projects/${id}?populate=*`)
export const deleteProject = (id) => API.delete(`/projects/${id}?populate=*`)
export const updateProject = (id, updatedData) =>
  API.put(`/projects/${id}`, { data: updatedData })

// Task
export const createTask = (newTask) =>
  API.post('/tasks?populate=*', { data: newTask })
export const fetchTask = () => API.get('/tasks?populate=*')
export const fetchTaskById = (id) => API.get(`/tasks/${id}?populate=*`)
export const deleteTask = (id) => API.delete(`/tasks/${id}?populate=*`)
export const updateTask = (id, updatedData) =>
  API.put(`/tasks/${id}`, { data: updatedData })
