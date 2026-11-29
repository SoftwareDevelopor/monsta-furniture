const express=require("express")
const mongoose=require("mongoose")
const { view, destroy, sendReply } = require("../../controllers/admin/contactenquiry.controller.js")

const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view",view)

    routes.post("/delete",destroy)

    routes.post("/send-reply",sendReply)

    server.use("/api/admin/enquiry/contact-enquiry",routes)
}