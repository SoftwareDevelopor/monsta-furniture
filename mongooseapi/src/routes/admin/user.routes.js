const express = require("express");
const router = express.Router();
const multer = require("multer");
const { viewProfile, updateProfile, changePassword, forgotPassword, resetPassword, login, register, } = require("../../controllers/admin/user.controller");
const uploads = multer({
  dest: "upload/users",
});

module.exports = (server) => {

  const upload = multer({ storage: multer.memoryStorage() });

  // Use the multer middleware to parse multipart/form-data (files + fields).
  router.post("/register", upload.single("image"), register)

  router.post("/login", upload.none(), login);

  router.post('/view-profile', upload.none(), viewProfile)

  router.post('/update-profile', upload.single("image"), updateProfile)

  router.post('/change-password', upload.none(), changePassword)

  router.post('/forgot-password', upload.none(), forgotPassword)

  router.post('/reset-password', upload.none(), resetPassword)

  server.use("/api/admin/user", router);
};
