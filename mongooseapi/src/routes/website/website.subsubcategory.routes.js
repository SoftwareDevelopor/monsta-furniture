const express=require("express")
const mongoose=require("mongoose")
const { viewWebsiteSubSubCategory, websiteSubSubCategoryProductsDetails } = require("../../controllers/website/website.subsubcategory.controller")
const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view-website-sub-sub-category",viewWebsiteSubSubCategory),

    routes.post("/subsubcategoryproducts",websiteSubSubCategoryProductsDetails)
    
    server.use("/api/website/sub-sub-category",routes)
}