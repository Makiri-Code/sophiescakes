const {
  getCustomerById,
  updateCustomer,
} = require("../../models/customer.model");
const { catchAsync } = require("../../utils/catchAsync");
const AppError = require("../../utils/appError");

const httpGetCustomerById = catchAsync(async function (req, res, next) {
  const id = req.params.id;
  const customer = await getCustomerById(id);
  if (!customer) {
    return next(new AppError("No customer available with this ID", 404));
  }
  res.status(200).json({
    success: true,
    data: customer,
  });
});

const httpUpdateCustomer = catchAsync(async function (req, res, next) {
  const id = req.params;
  const data = req.body;
  const customer = await getCustomerById(id);
  if (!customer) {
    return next(new AppError("No customer available with this ID", 404));
  }
  const updatedCustomer = await updateCustomer(id, data);
  res.status(201).json({
    success: true,
    data: updatedCustomer,
  });
});

module.exports = { httpGetCustomerById, httpUpdateCustomer };
