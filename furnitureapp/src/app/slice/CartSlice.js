const { createSlice } = require("@reduxjs/toolkit");

export let cartslice = createSlice(
    {
        name: "cart",
        initialState: {
            cart: typeof window != "undefined" && window.localStorage.getItem("cart")
                ? JSON.parse(window.localStorage.getItem("cart"))
                : []
        },
        reducers: {
            addtocart: (state, reqData) => {
                // Check if product already exists in cart
                const existingProduct = state.cart.find(item => item._id == reqData.payload.cart._id);

                if (!existingProduct) {
                    // Add product to cart only if it doesn't exist
                    state.cart.push(reqData.payload.cart)
                    if (typeof window !== "undefined") {
                        window.localStorage.setItem("cart", JSON.stringify(state.cart))
                    }
                }
                // If product already exists, do nothing (prevent duplicate)
            },
            deleteCart: function (state, reqData) {
                state.cart = state.cart.filter((items) => items._id != reqData.payload._id)
                if (typeof window !== "undefined") {
                    window.localStorage.setItem("cart", JSON.stringify(state.cart))
                }
            },
            increaseQty: function (state, reqData) {
                let { _id, qty } = reqData.payload
                qty=qty+1
                let Index = state.cart.findIndex((item) => item._id == _id);
                if (Index != -1) {
                    state.cart[Index].qty = qty;
                    if (typeof window != "undefined") {
                        window.localStorage.setItem("cart", JSON.stringify(state.cart));
                    }
                }
            },
            decreaseQty: function (state, reqData) {
                let { _id, qty } = reqData.payload
                qty= qty > 1 ? qty-1 : 1 
                let Index = state.cart.findIndex((item) => item._id == _id);
                if (Index != -1) {
                    state.cart[Index].qty = qty;
                    if (typeof window != "undefined") {
                        window.localStorage.setItem("cart", JSON.stringify(state.cart));
                    }
                }
            },
            deleteAllProductInCart: function (state,reqData){
                state.cart=[]
                if(typeof window !="undefined"){
                    window.localStorage.setItem("cart",JSON.stringify(state.cart))
                }
            }
        }
    })

export default cartslice.reducer;
export const { addtocart, deleteCart, increaseQty, decreaseQty, deleteAllProductInCart } = cartslice.actions;