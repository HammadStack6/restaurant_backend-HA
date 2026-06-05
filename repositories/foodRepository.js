const db = require("../config/db");

const getAllFoods = async () => {
  const [rows] = await db.query("SELECT * FROM foods ORDER BY id DESC");

  return rows;
};

const addFood = async (food) => {
  const { name, description, category, price, image } = food;

  const [result] = await db.query(
    `
    INSERT INTO foods
    (name,description,category,price,image)
    VALUES(?,?,?,?,?)
    `,
    [name, description, category, price, image],
  );

  return result;
};

const deleteFood = async (id) => {
  const [result] = await db.query("DELETE FROM foods WHERE id=?", [id]);

  return result;
};

module.exports = {
  getAllFoods,
  addFood,
  deleteFood,
};
