const { createSlice } =require("@reduxjs/toolkit")

export let AddressSlice=createSlice({
    name: "AddressSlice",
    initialState: {
        address: typeof window != "undefined" && window.localStorage.getItem("address") ? JSON.parse(window.localStorage.getItem("address")) : {}
    },
    reducers:{
        addtoaddress: (state,reqData)=>{
            state.address =  reqData.payload.address
            if(typeof window != "undefined" && typeof state.address=="object"){
                window.localStorage.setItem("address",JSON.stringify(state.address))
            }
        }
    }
})

export default AddressSlice.reducer
export const { addtoaddress } = AddressSlice.actions