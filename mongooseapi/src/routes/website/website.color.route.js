const express=require("express")
const mongoose=require("mongoose")
const { viewAllWebsiteColors } = require("../../controllers/website/website.color.controller")
const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view-color",viewAllWebsiteColors)

    server.use("/api/website/color",routes)

}