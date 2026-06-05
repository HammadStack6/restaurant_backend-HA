const db = require("../config/db");

const createOrder = async (userId, totalAmount) => {
  const [result] = await db.query(
    `
    INSERT INTO orders
    (user_id,total_amount)
    VALUES(?,?)
    `,
    [userId, totalAmount],
  );

  return result.insertId;
};

const addOrderItem = async (orderId, foodId, quantity, price) => {
  await db.query(
    `
    INSERT INTO order_items
    (order_id,food_id,quantity,price)
    VALUES(?,?,?,?)
    `,
    [orderId, foodId, quantity, price],
  );
};

module.exports = {
  createOrder,
  addOrderItem,
};
