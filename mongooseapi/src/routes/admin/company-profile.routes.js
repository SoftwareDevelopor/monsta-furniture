const express = require("express")
const multer = require("multer")
const { createCompany, CompanyDetails, updateCompanyDetails, CompanyStatus, destroyCompany } = require("../../controllers/admin/comapny-profile.controller");
const routes = express.Router()

const uploads = multer({
    dest: "upload/company-profile-image",
});

module.exports = (server) => {

    const upload = multer({ storage: multer.memoryStorage() });

    routes.post("/create-company-profile", upload.single("company_logo"), createCompany)

    routes.post("/view-company-profile", upload.none(), CompanyDetails)

    routes.post("/update-company-profile/:name", upload.single("company_logo"), updateCompanyDetails)

    routes.post("/change-company-status", upload.none(), CompanyStatus)

    routes.post("/delete-company", upload.none(), destroyCompany)

    server.use("/api/admin/company-profile", routes)

}