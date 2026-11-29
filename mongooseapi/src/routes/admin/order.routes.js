const express = require("express")
const routes = express.Router()
const multer = require("multer")
const { viewAdminAllOrders, changeOrderStatus } = require("../../controllers/admin/order.controller")
const upload = multer()

module.exports = (server) => {

    routes.post("/view-orders", upload.none(), viewAdminAllOrders)

    routes.post("/change-order-status", upload.none(), changeOrderStatus)

    server.use("/api/admin/order", routes)
}