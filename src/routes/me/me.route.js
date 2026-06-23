const express = require("express");
const { checkLoggedInUser } = require("../../utils/checkLoggedIn");
const { htppGetMyAccount, httpUpdateMyAccount } = require("./me.controller");

const userRouter = express.Router();

userRouter.get("/", checkLoggedInUser, htppGetMyAccount);
userRouter.patch("/", checkLoggedInUser, httpUpdateMyAccount);

module.exports = userRouter;
