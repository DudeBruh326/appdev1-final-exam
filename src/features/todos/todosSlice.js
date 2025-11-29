import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchTodos, addTodoApi, updateTodoApi, deleteTodoApi } from './todosAPI'

export const loadTodos = createAsyncThunk('todos/loadTodos', async () => {
  const data = await fetchTodos({ _limit: 10 })
  return data
})

export const createTodo = createAsyncThunk('todos/createTodo', async (todo) => {
  const data = await addTodoApi(todo)
  return data
})

export const editTodo = createAsyncThunk('todos/editTodo', async ({ id, updates }) => {
  const data = await updateTodoApi(id, updates)
  return data
})

export const removeTodo = createAsyncThunk('todos/removeTodo', async (id) => {
  await deleteTodoApi(id)
  return id
})

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTodos.pending, (state) => { state.status = 'loading' })
      .addCase(loadTodos.fulfilled, (state, action) => { 
        state.status = 'succeeded'; 
        state.items = action.payload
      })
      .addCase(loadTodos.rejected, (state, action) => { 
        state.status = 'failed'; 
        state.error = action.error.message 
      })

      .addCase(createTodo.fulfilled, (state, action) => { 
        state.items.unshift(action.payload) 
      })

      .addCase(editTodo.fulfilled, (state, action) => {
        // IMPROVEMENT: Use map to create a new array with the updated todo
        state.items = state.items.map(t =>
          t.id === action.payload.id ? action.payload : t
        )
      })

      .addCase(removeTodo.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload)
      })
  }
})

export default todosSlice.reducer