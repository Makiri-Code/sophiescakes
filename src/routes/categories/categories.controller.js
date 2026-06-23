const { getAllCategories } = require("../../models/categories.model");
const { catchAsync } = require("../../utils/catchAsync");

const httpGetAllCategories = catchAsync(async function (req, res, next) {
  const categories = await getAllCategories();
  return res.status(200).json({
    success: true,
    data: categories,
  });
});

module.exports = {
  httpGetAllCategories,
};
