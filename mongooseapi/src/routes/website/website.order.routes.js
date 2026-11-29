const express = require("express")
const routes = express.Router()
const multer = require("multer")
const { orderPlaced, changeOrderStatus, viewOrders } = require("../../controllers/website/website.order.controller")

const upload = multer()

module.exports = (server) => {

    routes.post("/order-placed", upload.none(), orderPlaced)

    routes.post("/change-order-status", upload.none(), changeOrderStatus)

    routes.post("/view-orders", upload.none(), viewOrders)

    server.use("/api/website/order", routes)

}