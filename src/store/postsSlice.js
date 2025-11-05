import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const API_URL = "https://jsonplaceholder.typicode.com/posts"

// TO FETCH POST
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async(__dirname, thunkAPI)=>{
    try {
        const res = await fetch(API_URL)
        if(!res.ok) throw new Error(`HTTP ${res.status}`)
            const data = await res.json()
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message)
        
    }
})

const postsSlice = createSlice({
    name: 'posts',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers:{

    },

    extraReducers: builder => {
builder
.addCase(fetchPosts.pending, state => {
state.loading = true
state.error = null
})
.addCase(fetchPosts.fulfilled, (state, action) => {
state.loading = false
state.items = action.payload
})
.addCase(fetchPosts.rejected, (state, action) => {
state.loading = false
state.error = action.payload || 'Failed to fetch posts'
})
    }
})
export default postsSlice.reducer