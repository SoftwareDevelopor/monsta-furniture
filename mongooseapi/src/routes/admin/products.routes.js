const express = require("express");
const {
  create,
  view,
  product_details,
  changeStatus,
  update,
  destroy,
  details,
} = require("../../controllers/admin/products.controller.js");
const path=require("path")
const multer = require("multer");
const route = express.Router();
const uploads=multer({
  dest:"upload/products"
})
module.exports = (server) => {

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'upload/products')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Math.random().toString(36).substring(2, 8);
      let imagepath = path.extname(file.originalname);
      cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
    }
  })

  const upload = multer({ storage: storage });

  let singlemultiple = upload.fields([
    { name: "image", maxCount: 1 },
    { name: "images", maxCount: 6 },
  ]);

  route.post("/create", singlemultiple, create);

  route.post("/view", upload.none(), view);

  route.post("/update/:id", singlemultiple, update);

  route.put("/change-status", upload.none(), changeStatus);

  route.post("/delete", upload.none(), destroy);

  route.post("/details", upload.none(), details);

  route.post("/product-details", upload.none(), product_details);

  server.use("/api/admin/product", route);
};
