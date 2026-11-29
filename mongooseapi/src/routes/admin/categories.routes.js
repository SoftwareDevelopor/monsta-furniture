const express = require("express");
const {
  create,
  view,
  update,
  changeStatus,
  destroy,
  details,
} = require("../../controllers/admin/categories.controller.js");
const multer = require("multer");
const uploads = multer({
  dest: "upload/categories",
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

  server.use("/api/admin/category", route);
};
