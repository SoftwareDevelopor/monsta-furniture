const express = require("express")
const mongoose = require("mongoose")
const { createfaqs, viewfaqs, updatefaqs, detailfaqs, changeStatusFAQs, deletefaqs } = require("../../controllers/admin/faq.controller")
const routes = express.Router()

module.exports = (server) => {

    routes.post("/create-faq", createfaqs)

    routes.post("/view-faq",viewfaqs)

    routes.post("/update-faq/:id",updatefaqs)

    routes.post("/detail-faq",detailfaqs)

    routes.post("/change-status-faq",changeStatusFAQs)

    routes.post("/delete-faq",deletefaqs)

    server.use("/api/admin/faq", routes)

}