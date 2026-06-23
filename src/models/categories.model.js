const categories = require("./categories.mongo");
const categoriesList = [
  {
    name: "ready-to-go",
  },
  { name: "cake-slice" },
  { name: "custom-cake" },
  { name: "cake-bouquet" },
  { name: "cupcakes" },
];

// categoriesList.forEach((item) => saveCategory(item));

// saveCategory(category);

async function saveCategory(category) {
  await categories.findOneAndUpdate({ name: category.name }, category, {
    upsert: true,
  });
}

async function getAllCategories() {
  return await categories.find({}, { _id: 0, __v: 0 });
}
module.exports = { getAllCategories };
