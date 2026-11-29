const express=require("express")
const { subscription } = require("../../controllers/website/website.newsletterenquiry..controller")


const routes=express.Router()

module.exports=(server)=>{

    routes.post("/subscribe", subscription)

    server.use("/api/website/enquiry/newsletter",routes)
}