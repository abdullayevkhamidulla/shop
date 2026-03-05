import { createSlice } from "@reduxjs/toolkit";

const shopSlice = createSlice({
    name:'shop',
    initialState:{
        wishlist:[],
    },

    reducers:{
        addToWishlist:(state, action)=>{
            if(!state.wishlist.find(item=> item.id===action.payload.id)){
                state.wishlist.push(action.payload)
            }
        },
        removeFromWish:(state, action)=>{
            state.wishlist=state.wishlist.filter(item=> item.id !== action.payload)
        }
    }
})

export const {addToWishlist, removeFromWish} = shopSlice.actions
export default shopSlice.reducer