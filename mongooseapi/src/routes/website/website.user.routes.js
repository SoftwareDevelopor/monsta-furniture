const express = require("express");
const router = express.Router();
const multer = require("multer");
const { loginUser, viewProfileUser, updateProfileUser, changePasswordUser, forgotPasswordUser, resetPasswordUser, viewAllProfileUser, registerUser } = require("../../controllers/website/website.user.controller")
const uploads=multer({
  dest:"upload/users"
})
const path=require("path")
module.exports = (server) => {

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'upload/users')
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Math.random().toString(36).substring(2, 8);
            let imagepath = path.extname(file.originalname);
            cb(null, file.fieldname + '-' + uniqueSuffix + imagepath);
        }
    })

  const upload = multer({ storage: storage });

  let singleimage = upload.single("image");

  // Use the multer middleware to parse multipart/form-data (files + fields).
  router.post("/register", singleimage, registerUser);

  router.post("/login-user", upload.none(), loginUser);

  router.post('/view-user-profile', upload.none(), viewProfileUser)

  router.post('/view-all-users', upload.none(), viewAllProfileUser)

  router.post('/update-user-profile', singleimage, updateProfileUser)

  router.post('/change-password', upload.none(), changePasswordUser)

  router.post('/forgot-password', upload.none(), forgotPasswordUser)

  router.post('/reset-password', upload.none(), resetPasswordUser)

  server.use("/api/website/user", router);
};
