const express = require("express")
const multer = require("multer")
const { createCompany, CompanyDetails, updateCompanyDetails, CompanyStatus, destroyCompany } = require("../../controllers/admin/comapny-profile.controller");
const routes = express.Router()
const uploads=multer({
    dest: "upload/company-profile-image"
})
const path=require("path")
module.exports = (server) => {

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'upload/company-profile-image')
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Math.random().toString(36).substring(2, 8);
            let imagepath = path.extname(file.originalname);
            cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
        }
    })

    const upload = multer({ storage: storage });

    routes.post("/create-company-profile", upload.single("company_logo"), createCompany)

    routes.post("/view-company-profile", upload.none(), CompanyDetails)

    routes.post("/update-company-profile/:name", upload.single("company_logo"), updateCompanyDetails)

    routes.post("/change-company-status", upload.none(), CompanyStatus)

    routes.post("/delete-company", upload.none(), destroyCompany)

    server.use("/api/admin/company-profile", routes)

}