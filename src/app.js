const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");
const passport = require("passport");
const cookieSession = require("cookie-session");
const helmet = require("helmet");

const productsRoutes = require("./routes/products/products.routes");
const categoriesRoutes = require("./routes/categories/categories.routes");
const AuthRouter = require("./routes/auth/auth.routes");
const orderRoute = require("./routes/orders/order.routes");
const globalErrorController = require("./routes/error.controller");
const userRouter = require("./routes/me/me.route");

const config = {
  COOKIE_KEY_1: process.env.COOKIE_KEY_1,
  COOKIE_KEY_2: process.env.COOKIE_KEY_2,
};

const app = express();

app.use(helmet());

app.set("trust proxy", 1);

app.use(
  cookieSession({
    name: "session",
    maxAge: 24 * 60 * 60 * 1000,
    keys: [config.COOKIE_KEY_1, config.COOKIE_KEY_2],
    httpOnly: true,
    secure: true,
    sameSite: "none",
  }),
);

app.use(passport.initialize());
app.use(passport.session());

// app.use(express.static(path.join(__dirname, "..", "dist")));

app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://sophiescakes.makiricodes.com.ng",
    ],
    credentials: true,
  }),
);

app.use(morgan("combined"));

app.use("/products", productsRoutes);

app.use("/categories", categoriesRoutes);

app.use("/auth", AuthRouter);

app.use("/me", userRouter);

app.use("/orders", orderRoute);

app.use(globalErrorController);

// app.use("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "..", "dist", "index.html"));
// });

module.exports = app;
