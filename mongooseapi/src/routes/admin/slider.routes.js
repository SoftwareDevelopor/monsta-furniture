const express = require("express")
const { createSlider, viewSlider, changeStatusSlider, deleteSlider, detailsSlider, updateSlider } = require("../../controllers/admin/slider.controller")
const multer = require("multer")


const routes = express.Router()

const uploads = multer({
    dest: "upload/slider"
})

module.exports = (server) => {

    const upload=multer({storage:multer.memoryStorage()})

    const singleupload=upload.single('image')

    routes.post("/create-slider",singleupload, createSlider)

    routes.post("/view-slider", viewSlider)

    routes.post("/change-status", changeStatusSlider)

    routes.post("/details-slider", detailsSlider)

    routes.post("/delete-slider", deleteSlider)

    routes.post("/update-slider/:id",singleupload, updateSlider)

    server.use("/api/admin/slider", routes)
}