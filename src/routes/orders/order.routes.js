const express = require("express");
const { checkLoggedInUser } = require("../../utils/checkLoggedIn");
const { httpCreateOrder, httpGetCustomerOrder } = require("./order.controller");

const orderRoute = express.Router();

orderRoute.post("/", checkLoggedInUser, httpCreateOrder);

// orderRoute.get("/:orderId", checkLoggedInUser, httpGetCustomerOrder);
orderRoute.get("/:customerId", checkLoggedInUser, httpGetCustomerOrder);

module.exports = orderRoute;
