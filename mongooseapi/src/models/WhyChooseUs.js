const mongoose = require('mongoose')

const whychooseusschema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Why Choose Us Title must require']
    },
    image: {
        type: String,
        default:""
    },
    order: {
        type: Number,
        default: 0
    },
    description: {
        type: String,
        required: [true, 'Why Choose Us Description is required']
    },
    status:{
        type:Boolean,
        default:false
    },
    created_at: {
        type: Date,
        default: Date.now(),
    },
    updated_at: {
        type: Date,
        default: Date.now(),
    },
    deleted_at: {
        type: Date,
        default: "",
    },
})

const whyChooseUsModal = mongoose.model("whychooseusmodals", whychooseusschema)
module.exports = whyChooseUsModal