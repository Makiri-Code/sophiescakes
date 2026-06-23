const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    googleId: {
      type: String,
      unique: true,
      required: [true, "Google Id is required"],
    },
    fullName: {
      type: String,
      trim: true,
      required: [true, "Full name is required"],
    },
    email: {
      type: String,
      required: [true, "Customer eamil is required"],
      unique: true,
    },
    image: String,
    phoneNumber: {
      type: String,
      default: "",
    },
    deliveryAddress: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Customer", customerSchema);
