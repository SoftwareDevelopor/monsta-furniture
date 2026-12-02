const express = require("express")
const { createSlider, viewSlider, changeStatusSlider, deleteSlider, detailsSlider, updateSlider } = require("../../controllers/admin/slider.controller")
const multer = require("multer")

const uploads=multer(
    {
        dest:"upload/slider"
    }
)
const path=require("path")
const routes = express.Router()

module.exports = (server) => {

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'upload/slider')
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Math.random().toString(36).substring(2, 8);
            let imagepath = path.extname(file.originalname);
            cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
        }
    })

    const upload=multer({storage: storage})

    const singleupload=upload.single('image')

    routes.post("/create-slider",singleupload, createSlider)

    routes.post("/view-slider", viewSlider)

    routes.post("/change-status", changeStatusSlider)

    routes.post("/details-slider", detailsSlider)

    routes.post("/delete-slider", deleteSlider)

    routes.post("/update-slider/:id",singleupload, updateSlider)

    server.use("/api/admin/slider", routes)
}