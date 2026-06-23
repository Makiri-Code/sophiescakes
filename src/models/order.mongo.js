const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
    },
    items: [
      {
        id: {
          type: String,
          required: true,
        },
        image: String,
        name: {
          type: String,
          required: [true, "item name is required"],
        },
        color: {
          type: String,
        },
        cakeMessage: {
          type: String,
          trim: true,
        },
        unitPrice: {
          type: Number,
          required: [true, "Item price is required"],
        },
        quantity: {
          type: Number,
          required: [true, "Item quantity is required"],
          min: 1,
        },
        totalPrice: {
          type: Number,
          required: [true, "Item totalPrice is required"],
        },
      },
    ],

    delivery: {
      type: Boolean,
      default: false,
    },

    customer: {
      id: String,
      fullName: {
        type: String,
        required: [true, "Customer Full Name is required"],
      },
      phoneNumber: {
        type: String,
        required: [true, "Customer Phone number is required"],
      },
      deliveryAddress: {
        type: String,
      },
      deliveryDate: {
        type: Date,
      },
      deliveryTime: {
        type: String,
      },
    },

    deliveryFee: {
      type: Number,
    },

    total: {
      type: Number,
      required: [true, "Total amount is required"],
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "baking",
        "ready",
        "delivered",
        "cancelled",
      ],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);
orderSchema.pre("save", function () {
  this.orderId = `ORD-${Date.now()}`;
});
module.exports = mongoose.model("Order", orderSchema);
