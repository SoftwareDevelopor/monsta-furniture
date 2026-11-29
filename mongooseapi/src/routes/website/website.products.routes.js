const express = require("express")
const { viewAllWebsiteProducts, productDetail, findproductsbyupsell, findproductsbytoprated, findproductsbybestselling, findproductsbyfeatured, findproductsbynewarrivals, findproductsbyonsale } = require("../../controllers/website/website.products.controller")
const routes = express.Router()

module.exports = (server) => {

    routes.post("/view-website-products", viewAllWebsiteProducts)

    routes.post("/view-product-details", productDetail)

    routes.post("/upselling-products",findproductsbyupsell)

    routes.post("/top-rated-products",findproductsbytoprated)

    routes.post("/best-selling-products",findproductsbybestselling)

    routes.post("/featured-products",findproductsbyfeatured)

    routes.post("/new-arrival-products",findproductsbynewarrivals)

    routes.post("/onsale-products",findproductsbyonsale)

    server.use("/api/website/products", routes)
}