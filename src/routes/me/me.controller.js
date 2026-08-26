const {
  getCustomerById,
  updateCustomer,
} = require("../../models/customer.model");
const AppError = require("../../utils/appError");
const { catchAsync } = require("../../utils/catchAsync");

const htppGetMyAccount = catchAsync(async function (req, res, next) {
  console.log(req.user);
  const user = await getCustomerById(req.user.id);
  if (!user) return next(new AppError("No user found", 404));
  res.status(200).json({
    success: true,
    data: user,
  });
});
const httpUpdateMyAccount = catchAsync(async function (req, res, next) {
  const user = await getCustomerById(req.user.id);
  if (!user) return next(new AppError("No user found", 404));
  const updatedUser = await updateCustomer(req.user, req.body);
  res.status(201).json({
    success: true,
    data: updatedUser,
  });
});
module.exports = { htppGetMyAccount, httpUpdateMyAccount };
