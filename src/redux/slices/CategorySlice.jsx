import { createSlice } from "@reduxjs/toolkit";
const CategorySlice = createSlice({
    name: 'category',
    initialState: {
        category: "All"
    },
    reducers: {
        setCategroy: (state, action) => {
            state.category = action.payload
        }
    }
})
export const { setCategroy } = CategorySlice.actions;
export default CategorySlice.reducer