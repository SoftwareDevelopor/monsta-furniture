const express = require("express");
const {
  create,
  view,
  update,
  changeStatus,
  destroy,
  details,
  viewAllSubSubCat,
} = require("../../controllers/admin/subsubcategories.controller.js");
const multer = require("multer");
const uploads = multer({
  dest: "upload/sub-sub-categories",
});
const route = express.Router();

module.exports = (server) => {
  
  const upload = multer({ storage: multer.memoryStorage() });

  
  let singleimage = upload.single("image");
  // let multipleimages = upload.array("images", 10);
  // let singlemultiple = upload.fields([
  //   { name: "images", maxCount: 1 },
  //   { name: "images", maxCount: 10 },
  // ]);

  route.post("/create", singleimage, create);

  route.post("/view", upload.none(), view);

  route.post("/view-all-sub-sub-categories", upload.none(), viewAllSubSubCat);

  route.post("/update/:id", singleimage, update);

  route.put("/change-status", upload.none(), changeStatus);

  route.post("/delete", upload.none(), destroy);

  route.post("/details", upload.none(), details);

  server.use("/api/admin/sub-sub-category", route);
};
