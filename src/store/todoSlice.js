import { createSlice } from '@reduxjs/toolkit'

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    todos: [],
  },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload.text,
        completed: false,
      })
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },
    completeTodo: (state, action) => {
      const toggleTodo = state.todos.find((todo) => todo.id === action.payload)
      if (toggleTodo) {
        toggleTodo.completed = !toggleTodo.completed
      }
    },
  },
})

export const { addTodo, deleteTodo, completeTodo } = todoSlice.actions
export default todoSlice.reducer
