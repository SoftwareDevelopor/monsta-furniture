const mongoose=require("mongoose")
const express=require("express")
const { viewAllwebsitetestimonial } = require("../../controllers/website/website.testimonial.controller")
const routes=express.Router()
module.exports=(server)=>{
    routes.post("/view-testimonial",viewAllwebsitetestimonial)
    server.use("/api/website/testimonial",routes)
}