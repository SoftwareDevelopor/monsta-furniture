const express=require("express")
const mongoose=require("mongoose")
const { create } = require("../../controllers/website/website.contactenquiry.controller")

const routes=express.Router()

module.exports=(server)=>{

    routes.post("/create",create)

    server.use("/api/website/enquiry/contact-enquiry",routes)
}