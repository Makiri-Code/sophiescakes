const { getCustomerById } = require("../models/customer.model");
const AppError = require("./appError");

const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return next(
        new AppError("You are not permited to perform this action", 403),
      );
    next();
  };
};

module.exports = { restrictTo };
