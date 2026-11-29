const express=require("express")
const mongoose=require("mongoose")
const { view } = require("../../controllers/website/website.slider.controller")

const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view",view)

    server.use("/api/website/slider",routes)
}