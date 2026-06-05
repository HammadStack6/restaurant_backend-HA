const foodRepository = require("../repositories/foodRepository");

const getFoods = async () => {
  return await foodRepository.getAllFoods();
};

const addFood = async (food) => {
  return await foodRepository.addFood(food);
};

const deleteFood = async (id) => {
  return await foodRepository.deleteFood(id);
};

module.exports = {
  getFoods,
  addFood,
  deleteFood,
};
