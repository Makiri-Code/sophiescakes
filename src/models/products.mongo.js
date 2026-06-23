const mongoose = require("mongoose");
const slugify = require("slugify");

const productsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Cake name is required"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "birthday",
        "ready-to-go",
        "cupcake",
        "wedding",
        "customized",
        "bouquet",
        "cake-slice",
      ],
      required: true,
    },
    flavors: [
      {
        type: String,
        enum: [
          "vanilla",
          "chocolate",
          "red velvet",
          "strawberry",
          "caramel",
          "fruit",
        ],
      },
    ],
    sizes: [
      {
        size: {
          type: String,
          enum: ["small", "medium", "large"],
          required: true,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],
    ingredients: [
      {
        type: String,
        required: true,
      },
    ],
    images: [
      {
        type: String,
      },
    ],
    stockQuantity: {
      type: Number,
      default: 0,
      min: 0,
    },
    available: {
      type: Boolean,
      default: true,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    ratingsAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    ratingsCount: {
      type: Number,
      default: 0,
    },

    featured: {
      type: Boolean,
      default: false,
    },
    sales: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

productsSchema.pre("save", function (next) {
  if (this.name) {
    this.slug = slugify(this.name, {
      lower: true,
      trim: true,
      replacement: "-",
    });
    // next();
  }
});

module.exports = mongoose.model("product", productsSchema);
