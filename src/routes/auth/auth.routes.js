const express = require("express");
const passport = require("passport");
const AuthRouter = express.Router();
const { checkLoggedInUser } = require("../../utils/checkLoggedIn");
require("dotenv").config();

const { Strategy } = require("passport-google-oauth20");
const { saveCustomer } = require("../../models/customer.model");

const AUTH_OPTIONS = {
  callbackURL: process.env.GOOGLE_CALLBACK_URL,
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
};

passport.use(new Strategy(AUTH_OPTIONS, verifyCallback));

async function verifyCallback(accessToken, refreshToken, profile, done) {
  try {
    const customerData = {
      googleId: profile?.id,
      fullName: profile?.displayName,
      email: profile.emails[0]?.value,
      image: profile.photos[0]?.value,
    };
    const user = await saveCustomer(customerData);

    return done(null, { id: user.googleId, role: user.role });
  } catch (error) {
    return done(error, null);
  }
}

// Save session to cookie
passport.serializeUser((user, done) => {
  console.log("===============");
  console.log("user", user);
  done(null, user);
});
// Get Session form cookie
passport.deserializeUser((userObj, done) => {
  console.log("UserObj:", userObj);
  console.log("=================");
  done(null, userObj);
});

AuthRouter.get(
  "/google",
  (req, res, next) => {
    const redirect = req?.query?.redirect || "/";
    const safeRedirect = redirect.startsWith("/") ? redirect : "/";
    req.session.redirectAfterLogin = safeRedirect;
    next();
  },

  passport.authenticate("google", {
    scope: ["email", "profile"],
  }),
);

// LOGIN ROUTE
AuthRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "https://sophiescakes.makiricodes.com.ng/login",
    session: true,
  }),
  (req, res) => {
    console.log("========REQ.USER=======");
    console.log("user:", req.user);

    const redirect = req?.session?.redirectAfterLogin || "/";
    delete req.session.redirectAfterLogin;
    return res.redirect(`https://sophiescakes.makiricodes.com.ng${redirect}`);
  },
);

// LOGOUT ROUTE
AuthRouter.post("/logout", checkLoggedInUser, (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({
        error: true,
        message: "Log out failed, Try again",
      });
    }
  });
  res.status(200).json({
    success: true,
    message: "Log out successfully",
  });
});

module.exports = AuthRouter;
