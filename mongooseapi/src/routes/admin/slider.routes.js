const express = require("express")
const { createSlider, viewSlider, changeStatusSlider, deleteSlider, detailsSlider, updateSlider } = require("../../controllers/admin/slider.controller")
const createfolder = require("../../config/multer")
const routes = express.Router()
const upload = createfolder("slider")
module.exports = (server) => {

    const singleupload = upload.single('image')

    routes.post("/create-slider", singleupload, createSlider)

    routes.post("/view-slider", viewSlider)

    routes.post("/change-status", changeStatusSlider)

    routes.post("/details-slider", detailsSlider)

    routes.post("/delete-slider", deleteSlider)

    routes.post("/update-slider/:id", singleupload, updateSlider)

    server.use("/api/admin/slider", routes)
}