const express = require("express");
const { httpGetAllCategories } = require("./categories.controller");

const categoriesRoutes = express.Router();

categoriesRoutes.get("/", httpGetAllCategories);

module.exports = categoriesRoutes;
