const mongoose=require("mongoose")

const faqschema=new mongoose.Schema({
    question:{
        type:String,
        default:"",
        required:[true,'FAQ Question is required.']
    },
    answer:{
        type:String,
        default:"",
        required:[true,"FAQ Answer is required."]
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
        type:Date,
        default:new Date
    },
    updated_at:{
        type:Date,
        default:new Date
    },
    deleted_at:{
        type:Date,
        default:""
    }
})

const FAQmodel=mongoose.model("FAQs",faqschema)
module.exports=FAQmodel