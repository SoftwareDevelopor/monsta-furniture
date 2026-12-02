const express = require("express")
const mongoose = require("mongoose")
const multer = require("multer")
const routes = express.Router()
const { createTestimonial, viewTestimonial, updateTestimonial, detailsTestimonial, changeStatusTestimonial, deleteTestimonial } = require("../../controllers/admin/testimonial.controller")
const path=require("path")
const uploads=multer({
    dest:"upload/testimonial"
})
module.exports = (server) => {

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'upload/testimonial')
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Math.random().toString(36).substring(2, 8);
            let imagepath = path.extname(file.originalname);
            cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
        }
    })

    const upload = multer({ storage: storage })

    const singleupload = upload.single('image')

    routes.post("/create-testimonial", singleupload, createTestimonial)

    routes.post("/view-testimonial", viewTestimonial)

    routes.post("/update-testimonial/:id", singleupload, updateTestimonial)

    routes.post("/details-testimonial", detailsTestimonial)

    routes.post("/change-status-testimonial", changeStatusTestimonial)

    routes.post("/delete-testimonial", deleteTestimonial)

    server.use("/api/admin/testimonial", routes)
}