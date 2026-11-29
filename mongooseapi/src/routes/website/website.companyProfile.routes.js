const express=require("express")
const { viewWebsiteCompanyProfile } = require("../../controllers/website/website.companyProfile.controller")
const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view-company-profile",viewWebsiteCompanyProfile)

    server.use("/api/website/company-profile",routes)

}