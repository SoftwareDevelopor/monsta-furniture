const mongoose=require('mongoose')

const userschema=new mongoose.Schema({
    name:{
        type:String,
        default:""
        // required: [true,"Name is required"]
    },
    image:{
        type:String,
        default:""
        // required: [true,"Image is required"]
    },
    email:{
        type:String,
        required: [true,"Email is required"],
        match:/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    },
    role_type:{
        type:String,
        // required:[true,"Role type is required"],
        enum:["User","Admin"]
    },
    password:{
        type:String,
        required: [true,"Password is required"]
    },
    mobile_number:{
        type:Number,
        // required: [true,"Mobile number is required"],
        default: 7061352871,
        match:/^[0-9]{6,15}$/
    },
    user_address:{
        type:String,
        default:''
    },
    status:{
        type:String,
        default:true
    },
    order:{
        type:Number,
        default:0
    },
    created_at:{
        type:Date,
        default:Date.now
    },
    updated_at:{
        type:Date,
        default:Date.now
    },
    deleted_at:{
        type:Date,
        default:""
    },
})

const User= mongoose.model("users",userschema)
module.exports=User