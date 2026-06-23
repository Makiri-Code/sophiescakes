const express = require("express");
const { httpGetCustomerById } = require("./customer.controller");
const { checkLoggedInUser } = require("../../services/checkLoggedIn");

const customerRoute = express.Router();

customerRoute.route("/:id").get(checkLoggedInUser, httpGetCustomerById);
