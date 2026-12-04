const express = require("express")
const { createCompany, CompanyDetails, updateCompanyDetails, CompanyStatus, destroyCompany } = require("../../controllers/admin/comapny-profile.controller");
const createfolder = require("../../config/multer");
const routes = express.Router()
const upload=createfolder("company-profile-image")
module.exports = (server) => {

    routes.post("/create-company-profile", upload.single("company_logo"), createCompany)

    routes.post("/view-company-profile", upload.none(), CompanyDetails)

    routes.post("/update-company-profile/:name", upload.single("company_logo"), updateCompanyDetails)

    routes.post("/change-company-status", upload.none(), CompanyStatus)

    routes.post("/delete-company", upload.none(), destroyCompany)

    server.use("/api/admin/company-profile", routes)

}