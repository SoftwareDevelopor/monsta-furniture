const express = require("express")
const mongoose = require("mongoose")
const multer = require("multer")
const routes = express.Router()
const { createTestimonial, viewTestimonial, updateTestimonial, detailsTestimonial, changeStatusTestimonial, deleteTestimonial } = require("../../controllers/admin/testimonial.controller")

module.exports = (server) => {

    
    const upload = multer({ storage: multer.memoryStorage() })

    const singleupload = upload.single('image')

    routes.post("/create-testimonial", singleupload, createTestimonial)

    routes.post("/view-testimonial", viewTestimonial)

    routes.post("/update-testimonial/:id", singleupload, updateTestimonial)

    routes.post("/details-testimonial", detailsTestimonial)

    routes.post("/change-status-testimonial", changeStatusTestimonial)

    routes.post("/delete-testimonial", deleteTestimonial)

    server.use("/api/admin/testimonial", routes)
}