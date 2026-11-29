import AddressSlice from "../slice/Address";
import cartslice from "../slice/CartSlice";
import userslice from "../slice/UserSlice";
import WishlistSlice  from "../slice/Wishlist";

const { configureStore } = require("@reduxjs/toolkit");


let myStore=configureStore({
    reducer:{
        cart:cartslice,
        userdetails: userslice,
        wishlist:WishlistSlice,
        addressslice:AddressSlice
    }
})

export default myStore;