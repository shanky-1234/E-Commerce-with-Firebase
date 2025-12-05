import { createSlice} from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem('cart'))?? []

export const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        addToCart : (state,action) =>{
            state.push(action.payload)
        },
        deleteFromCart: (state,action) =>{
            return state.filter((items) => items.id != action.payload.id)
        }
    }
})

export const {addToCart, deleteFromCart} = cartSlice.actions

export default cartSlice.reducer