const express=require("express")
const mongoose=require("mongoose")
const { viewWebsiteAllMaterials } = require("../../controllers/website/website.material.controller")

const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view",viewWebsiteAllMaterials)
    server.use("/api/website/material",routes)
}