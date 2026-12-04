const express = require("express")
const routes = express.Router()
const { createTestimonial, viewTestimonial, updateTestimonial, detailsTestimonial, changeStatusTestimonial, deleteTestimonial } = require("../../controllers/admin/testimonial.controller")
const createfolder = require("../../config/multer")
const upload=createfolder("testimonial")
module.exports = (server) => {

    const singleupload = upload.single('image')

    routes.post("/create-testimonial", singleupload, createTestimonial)

    routes.post("/view-testimonial", viewTestimonial)

    routes.post("/update-testimonial/:id", singleupload, updateTestimonial)

    routes.post("/details-testimonial", detailsTestimonial)

    routes.post("/change-status-testimonial", changeStatusTestimonial)

    routes.post("/delete-testimonial", deleteTestimonial)

    server.use("/api/admin/testimonial", routes)
}