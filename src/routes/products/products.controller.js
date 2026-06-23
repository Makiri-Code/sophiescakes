const {
  getAllProducts,
  getProductBySlug,
  deleteProductById,
  saveProduct,
  getProductById,
} = require("../../models/products.model");
const { catchAsync } = require("../../utils/catchAsync");
const AppError = require("../../utils/appError");

const httpGetAllProducts = catchAsync(async function (req, res, next) {
  const products = await getAllProducts(req.query);
  return res.status(200).json({
    success: true,
    data: products,
  });
});

const httpGetProductBySlug = catchAsync(async function (req, res, next) {
  const slug = req.params.slug;
  const product = await getProductBySlug(slug);
  if (!product) return next(new AppError("No product found", 404));
  return res.status(200).json(product);
});

const httpDeleteProduct = catchAsync(async function (req, res, next) {
  const productExist = await getProductById(req.params.id);
  if (!productExist) {
    return next(new AppError("No product with this Id", 404));
  }
  await deleteProductById(req.params.id);
  res.status(200).json({
    success: true,
    message: "product deleted successfully",
  });
});

const httpCreateProduct = catchAsync(async function (req, res, next) {
  const productData = req.body;

  const newProduct = await saveProduct(productData);
  res.status(201).json({
    success: true,
    data: newProduct,
  });
});

module.exports = {
  httpGetAllProducts,
  httpGetProductBySlug,
  httpDeleteProduct,
  httpCreateProduct,
};
