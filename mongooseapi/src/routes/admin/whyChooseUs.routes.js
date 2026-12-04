const express = require("express");
const { create, view, update, changeStatus, destroy, details } = require("../../controllers/admin/whyChooseUs.controller.js");
const route = express.Router();
const multer=require("multer")
const upload=multer()
module.exports = (server) => {

  route.post("/create", upload.none(), create);

  route.post("/view", upload.none(), view);

  route.post("/update/:id", upload.none(), update);

  route.put("/change-status", upload.none(), changeStatus);

  route.post("/delete", upload.none(), destroy);

  route.post("/details", upload.none(), details);

  server.use("/api/admin/why-choose-us", route);
};
