const express = require("express")
const mongoose = require("mongoose")
const { viewWebsiteFAQs } = require("../../controllers/website/website.controller.faq")

const routes = express.Router()
module.exports = (server) => {

    routes.post("/view", viewWebsiteFAQs)

    server.use("/api/website/faq", routes)
}