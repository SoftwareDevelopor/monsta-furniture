const express = require("express")
const mongoose = require("mongoose")
const { viewWebsiteCategories } = require("../../controllers/website/website.category.controller")
const routes = express.Router()

module.exports = (server) => {

    routes.post("/view-website-categories", viewWebsiteCategories)

    server.use("/api/website/category", routes)

}