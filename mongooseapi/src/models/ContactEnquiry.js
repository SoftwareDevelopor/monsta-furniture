const mongoose = require("mongoose")
const ContactEnquirySchema = new mongoose.Schema({
    name: {
        type: String,
        default: ""
    },
    email: {
        type: String,
        default: "",
        match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    },
    phone_number: {
        type: Number,
        match: /^[0-9]{6,15}$/,
        default: 1-234-567-890
    },
    message: {
        type: String,
        default: ""
    },
    subject:{
        type:String,
        default:""
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    status: {
        type: Boolean,
        default: false
    },
    updated_at: {
        type: Date,
        default: Date.now
    },
    deleted_at: {
        type: Date,
        default: ""
    },
})

const contactenquiry = mongoose.model("ContactEnquiries", ContactEnquirySchema)
module.exports = contactenquiry