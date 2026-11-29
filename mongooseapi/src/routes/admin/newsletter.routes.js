const express=require("express")
const { view, destroy } = require("../../controllers/admin/newsletter.controller")

const routes=express.Router()

module.exports=(server)=>{

    routes.post("/view",view)

    routes.post("/delete",destroy)

    server.use("/api/admin/enquiry/newsletter",routes)
}