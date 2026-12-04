const express = require("express");
const {
  create,
  view,
  update,
  changeStatus,
  destroy,
  details,
} = require("../../controllers/admin/subcategories.controller.js");
const multer = require("multer");
const route = express.Router();
module.exports = (server) => {
  const upload=multer()
  route.post("/create", upload.none(), create);

  route.post("/view", upload.none(), view);

  route.post("/update/:id", upload.none(), update);

  route.put("/change-status", upload.none(), changeStatus);

  route.post("/delete", upload.none(), destroy);

  route.post("/details", upload.none(), details);

  server.use("/api/admin/sub-category", route);
};
