const mongoose=require("mongoose")
const SliderSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Slider Image Title is required."],
        default:""
    },
    image:{
        type:String,
        required:[true,"Slider Image is required."],
        default:""
    },
    order:{
        type:Number,
        default:0
    },
    status:{
        type:Boolean,
        default:false
    },
    created_at:{
        type: Date,
        default:Date.now
    },
    updated_at:{
        type: Date,
        default:Date.now
    },
    deleted_at:{
        type: Date,
        default:""
    }
})

const SliderModel=mongoose.model("Sliders",SliderSchema)
module.exports=SliderModel