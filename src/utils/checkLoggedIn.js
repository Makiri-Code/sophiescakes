const AppError = require("./appError");

const checkLoggedInUser = (req, res, next) => {
  console.log("========== AUTH CHECK ==========");
  console.log("Cookie:", req.headers.cookie);
  console.log("Session:", req.session);
  console.log("User:", req.user);
  console.log("Authenticated:", req.isAuthenticated());
  console.log("================================");

  const isLoggedIn = req.isAuthenticated() && req.user;

  if (!isLoggedIn) {
    return next(new AppError("Please log in to continue", 401));
  }
  next();
};

module.exports = {
  checkLoggedInUser,
};
