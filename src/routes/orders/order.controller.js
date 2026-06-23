const {
  getOrderWithUserId,
  createOrder,
  getAllOrders,
} = require("../../models/order.model");
const { catchAsync } = require("../../utils/catchAsync");

const httpGetAllOrders = catchAsync(async function (req, res, next) {
  const orders = await getAllOrders();
  return res.status(200).json({
    success: true,
    data: orders,
  });
});

const httpGetCustomerOrder = catchAsync(async function (req, res, next) {
  const customerId = req.params.customerId;
  console.log(customerId);
  const orderList = await getOrderWithUserId(customerId);
  if (!orderList) return next("No orders found for this customer", 404);
  return res.status(200).json({
    success: true,
    data: orderList,
  });
});

const httpCreateOrder = catchAsync(async function (req, res, next) {
  const newOrder = await createOrder(req.body);
  console.log(req.body);
  return res.status(201).json({
    success: true,
    data: newOrder,
  });
});

module.exports = {
  httpGetCustomerOrder,
  httpCreateOrder,
};
