import { configureStore } from "@reduxjs/toolkit";
import blogreducer from "../feature/addBlog/blogSlice";

 
export  const store = configureStore({
    reducer: {blogreducer},
})

