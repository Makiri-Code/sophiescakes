const AppError = require("./appError");

const checkLoggedInUser = (req, res, next) => {
  const isLoggedIn = req.isAuthenticated() && req.user;
  if (!isLoggedIn) {
    return next(new AppError("Please log in to continue", 401));
  }
  next();
};

module.exports = {
  checkLoggedInUser,
};
