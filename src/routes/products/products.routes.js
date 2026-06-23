const express = require("express");
const {
  httpGetAllProducts,
  httpGetProductBySlug,
  httpDeleteProduct,
  httpCreateProduct,
} = require("./products.controller");
const { checkLoggedInUser } = require("../../utils/checkLoggedIn");
const { restrictTo } = require("../../utils/restrictTo");

const productsRoutes = express.Router();

productsRoutes.get("/", httpGetAllProducts);
productsRoutes.post("/", httpCreateProduct);

productsRoutes.get("/:slug", httpGetProductBySlug);
productsRoutes.delete(
  "/:id",
  checkLoggedInUser,
  restrictTo("admin"),
  httpDeleteProduct,
);

module.exports = productsRoutes;
