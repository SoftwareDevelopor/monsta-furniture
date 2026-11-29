const express=require("express")
const mongoose=require("mongoose")
const { viewwebsitesubcategories } = require("../../controllers/website/website.subcategory.controller")
const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view-all-sub-categories",viewwebsitesubcategories)

    server.use("/api/website/sub-category",routes)
}