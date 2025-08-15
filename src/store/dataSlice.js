import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const initialState = {
  posts: [],
  isLoading: false,
  error: null,
}

const dataSlice = createSlice({
  name: 'allData',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.fulfilled, (state, action) => {
        state.posts = action.payload
        state.isLoading = false
        state.error = null
      })
      .addCase(fetchData.pending, (state, action) => {
        state.posts = action.payload
        state.error = null
        state.isLoading = true
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  },
})

export const fetchData = createAsyncThunk('allData/fetchData', async () => {
  const response = await fetch('https://dummyjson.com/posts')
  const data = await response.json()
  return data.posts
})

export const dataReducer = dataSlice.reducer
