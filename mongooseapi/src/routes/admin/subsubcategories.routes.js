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
const uploads=multer({
  dest:"upload/sub-sub-categories"
})
const route = express.Router();
const path=require("path")
module.exports = (server) => {
  
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'upload/sub-sub-categories')
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Math.random().toString(36).substring(2, 8);
            let imagepath = path.extname(file.originalname);
            cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
        }
    })

  const upload = multer({ storage: storage });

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
