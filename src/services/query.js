const DEFAULT_CATEGORY = "";

function getProductsByQuery(query) {
  const category = query.category || DEFAULT_CATEGORY;
  const sales = query.sales;
  return {
    category,
    sales,
  };
}

module.exports = {
  getProductsByQuery,
};
