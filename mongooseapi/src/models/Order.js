const mongoose = require("mongoose")
const OrderSchema = new mongoose.Schema({
    user_id: {
        type: String,
        default: "",
        ref: "users"
    },
    order_id: {
        type: String,
        default: ""
    },
    payment_id:{
        type:String,
        default:""
    },
    order_number:{
        type:String,
        default:""
    },
    order_date:{
        type:Date,
        default:  Date.now
    },
    billing_address:{
        type:Object,
        default:{}
    },
    shipping_address:{
        type:Object,
        default:{}
    },
    payment_status:{
        type:Number,
        default:1  //1-> Pending    2-> Success     3-> Failed
    },
    order_status:{
        type:Number,
        default:1   // 1-> In Process  2-> Order Placed   3-> Cancelled   4-> Ready to ship   5-> Shipped   6-> Ready to dispatch   7-> Dispatched    8-> Order Received
    },
    product_info:{
        type:Array,
        default:[]
    },
    total_amount:{
        type:Number,
        default: 0
    },
    discount_amount:{
        type:Number,
        default: 0
    },
    net_amount:{
        type:Number,
        default: 0
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    updated_at: {
        type: Date,
        default: Date.now
    },
    deleted_at: {
        type: Date,
        default: ""
    }
})

const OrderModel = mongoose.model("Orders", OrderSchema)
module.exports = OrderModel