const express = require("express");
const multer = require("multer");
const { create, view, update, changeStatus, destroy, details } = require("../../controllers/admin/whyChooseUs.controller.js");
const uploads = multer({
  dest: "upload/why-choose-us/image",
});
const route = express.Router();

module.exports = (server) => {
  
  
  const upload = multer({ storage: multer.memoryStorage() });

  let singleimage = upload.single("image");

  route.post("/create", singleimage, create);

  route.post("/view", upload.none(), view);

  route.post("/update/:id", singleimage, update);

  route.put("/change-status", upload.none(), changeStatus);

  route.post("/delete", upload.none(), destroy);

  route.post("/details", upload.none(), details);

  server.use("/api/admin/why-choose-us", route);
};
