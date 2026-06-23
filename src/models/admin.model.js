const AdminUser = require("./admin.mongo");
const jwt = require("jsonwebtoken");
const { filterObj } = require("../utils/filterobj");

async function getAdmin(adminId) {
  return await AdminUser.findById(adminId);
}

async function createAdmin(data) {
  return await AdminUser.create(data);
}

async function updateAdmin(id, adminData) {
  const filteredData = filterObj(
    adminData,
    "fullName",
    "phoneNumber",
    "address",
  );
  return await AdminUser.findByIdAndUpdate(id, filteredData, {
    returnDocument: "after",
  });
}

module.exports = {
  updateAdmin,
  createAdmin,
  getAdmin,
};
