const Products = require("./products.mongo");
const APIFeatures = require("../utils/apiFeatures");
const product = {
  name: "Strawberry Dream Layered Cake",
  slug: "strawberry-dream-layered-cake",
  description:
    "Light and fluffy vanilla sponge layered with fresh organic strawberries and our signature Madagascar vanilla bean cream.",
  category: "ready-to-go",
  flavours: ["vanilla", "chocolate", "caramel"],
  sizes: [{ size: "small", price: 4500 }],
  ingredients: [
    "Premium flour",
    "organic eggs",
    "fresh strawberries",
    "Madagascar vanilla beans",
    "heavy cream",
    "cane sugar",
  ],
  images: [
    "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=803&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ],
  stockQuantity: 4,
  available: true,
  discount: 10,
  ratingsAverage: 4.5,
  ratingsCount: 120,
  featured: true,
  sales: true,
};

// saveProducts(product);

async function saveProduct(product) {
  return await Products.create(product);
}

async function getAllProducts(queryObj) {
  const products = new APIFeatures(Products.find(), queryObj)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  return await products.query;
}

async function getProductBySlug(requestSlug) {
  return await Products.findOne({ slug: requestSlug }, { __v: 0 });
}

async function getProductById(id) {
  return await Products.findById(id).select("-__v");
}

async function deleteProductById(id) {
  return await Products.findByIdAndDelete(id);
}

module.exports = {
  getAllProducts,
  getProductBySlug,
  deleteProductById,
  saveProduct,
  getProductById,
};
