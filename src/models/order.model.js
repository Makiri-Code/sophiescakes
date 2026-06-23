const Orders = require("./order.mongo");
const ApiFeatures = require("../utils/apiFeatures");
async function createOrder(orderData) {
  return await Orders.create(orderData);
}

async function getAllOrders() {
  return await Orders.find({}, { _id: 0, __v: 0 });
}

async function updateOrder(order) {
  return await Orders.findOneAndUpdate({ orderId: order.orderId }, order);
}

async function getOrderWithUserId(customerId, queryObj) {
  const orders = new ApiFeatures(
    Orders.find({ "customer.id": customerId }, { _id: 0, __v: 0 }, queryObj),
  )
    .sort()
    .paginate();
  return await orders.query;
}

module.exports = {
  createOrder,
  getAllOrders,
  updateOrder,
  getOrderWithUserId,
};
