const Customer = require("./customer.mongo");
const { filterObj } = require("../utils/filterobj");

async function saveCustomer(customerData) {
  return await Customer.findOneAndUpdate(
    {
      email: customerData?.email,
    },
    { $set: customerData },
    { upsert: true, returnDocument: "after" },
  );
  // const existingUser = await Customer.findOne({ email: customerData.email });
  // if (!existingUser) {
  //   return await Customer.create(customerData);
  // }
}

async function updateCustomer(googleId, data) {
  const filteredData = filterObj(
    data,
    "fullName",
    "deliveryAddress",
    "phoneNumber",
    "email",
    "image",
  );

  return await Customer.findOneAndUpdate({ googleId }, filteredData, {
    returnDocument: "after",
  });
}

async function getCustomerById(googleId) {
  return await Customer.findOne({ googleId });
}

module.exports = { saveCustomer, updateCustomer, getCustomerById };
