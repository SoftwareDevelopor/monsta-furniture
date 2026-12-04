const express = require("express");
const {
  create,
  view,
  update,
  changeStatus,
  destroy,
  details,
} = require("../../controllers/admin/categories.controller.js");
const route = express.Router();

module.exports = (server) => {

  route.post("/create", create);

  route.post("/view", view);

  route.post("/update/:id", update);

  route.put("/change-status", changeStatus);

  route.post("/delete", destroy);

  route.post("/details", details);

  server.use("/api/admin/category", route);
};
