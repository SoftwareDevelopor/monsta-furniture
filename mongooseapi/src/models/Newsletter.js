const mongoose = require("mongoose")
const NewsletterSchema = new mongoose.Schema({
    email: {
        type: String,
        default: "",
        match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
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

const newsletter = mongoose.model("Newsletters", NewsletterSchema)
module.exports = newsletter