const mongoose = require("mongoose")
const TestimonalSchema = new mongoose.Schema({
    name: {
        type: String,
        default: ""
    },
    description: {
        type: String,
        default: ""
    },
    designation:{
        type:String,
        default:""
    },
    rating:{
        type:Number,
        default:null
    },
    image: {
        type: String,
        default: ""
    },
    order: {
        type: Number,
        default: 0
    },
    status: {
        type: Boolean,
        default: false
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

const TestimonialModel = mongoose.model("Testimonials", TestimonalSchema)
module.exports = TestimonialModel