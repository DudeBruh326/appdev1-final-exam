import axios from 'axios'

const API_URL = import.meta.env.VITE_APP_API_URL

const client = axios.create({
  baseURL: API_URL
})

export const fetchTodos = async (params = {}) => {
  const res = await client.get('/todos', { params })
  return res.data
}

export const addTodoApi = async (todo) => {
  const res = await client.post('/todos', todo)
  return res.data
}

export const updateTodoApi = async (id, updates) => {
  const res = await client.put(`/todos/${id}`, updates)
  return res.data
}

export const deleteTodoApi = async (id) => {
  const res = await client.delete(`/todos/${id}`)
  return res.data
}

export const fetchUsersLimited = async (limit = 3) => {
  const res = await client.get('/users', { params: { _limit: limit } })
  return res.data
}