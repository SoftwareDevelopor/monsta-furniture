const express = require("express");
const multer = require("multer");
const { create, view, update, changeStatus, destroy, details } = require("../../controllers/admin/whyChooseUs.controller.js");
const path=require("path")
const route = express.Router();
const uploads = multer({
  dest: "upload/why-choose-us/image"
})
module.exports = (server) => {

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'upload/why-choose-us/image')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Math.random().toString(36).substring(2, 8);
      let imagepath = path.extname(file.originalname);
      cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
    }
  })

  const upload = multer({ storage: storage });

  let singleimage = upload.single("image");

  route.post("/create", singleimage, create);

  route.post("/view", upload.none(), view);

  route.post("/update/:id", singleimage, update);

  route.put("/change-status", upload.none(), changeStatus);

  route.post("/delete", upload.none(), destroy);

  route.post("/details", upload.none(), details);

  server.use("/api/admin/why-choose-us", route);
};
