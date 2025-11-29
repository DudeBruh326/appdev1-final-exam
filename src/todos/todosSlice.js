import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./todosAPI";

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  return await getTodos();
});

export const createTodo = createAsyncThunk("todos/createTodo", async (todo) => {
  return await addTodo(todo);
});

export const editTodo = createAsyncThunk("todos/editTodo", async (todo) => {
  return await updateTodo(todo);
});

export const removeTodo = createAsyncThunk("todos/removeTodo", async (id) => {
  await deleteTodo(id);
  return id;
});

const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => { state.loading = true; })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(editTodo.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(removeTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  }
});

export default todosSlice.reducer;
