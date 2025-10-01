import { createSlice } from "@reduxjs/toolkit";

// const fetchUserById = createAsyncThunk(
//   'users/fetchByIdStatus',
//   async (userId: number, thunkAPI) => {
//     const response = await userAPI.fetchById(userId)
//     return response.data
//   },
// )


const blogSlice = createSlice({
    name: "blog",
    initialState: [],
    reducers: {
        addBlog: (state, action) => {
            
        },
        deleteBlog: (state, action) => {

        },
        editBlog: (state, action) => {

        }
    }

})

//  extraReducers: (builder) => {
//     builder.addCase(fetchUserById.fulfilled, (state, action) => {
//       state.entities.push(action.payload)
//     })
//   },
export const {addBlog, deleteBlog, editBlog} = blogSlice.actions

export default blogSlice.reducer