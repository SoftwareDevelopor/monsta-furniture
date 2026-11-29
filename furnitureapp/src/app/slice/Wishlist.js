import { createSlice } from "@reduxjs/toolkit";

export let WishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        wishlist: typeof window != "undefined" && window.localStorage.getItem("wishlist") ? JSON.parse(window.localStorage.getItem("wishlist")) : []
    },
    reducers: {
        addtowishlist: (state, reqData) => {
            const existingwishlist = state.wishlist.find((item) => item._id == reqData.payload.wishlist._id)
            if (!existingwishlist) {
                state.wishlist.push(reqData.payload.wishlist)
                if (typeof window != "undefined") {
                    window.localStorage.setItem("wishlist", JSON.stringify(state.wishlist))
                }
            }
        },
        deleteWisthlist: (state, reqData) => {
            state.wishlist = state.wishlist.filter((item) => item._id != reqData.payload._id)
            if (typeof window != "undefined") {
                window.localStorage.setItem("wishlist", JSON.stringify(state.wishlist))
            }
        }
    }
})
export default WishlistSlice.reducer;
export const { addtowishlist, deleteWisthlist } = WishlistSlice.actions