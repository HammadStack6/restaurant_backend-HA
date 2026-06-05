const orderRepository = require("../repositories/orderRepository");

const emailService = require("./emailService");

const placeOrder = async (userId, customerName, totalAmount, items) => {
  const orderId = await orderRepository.createOrder(userId, totalAmount);

  for (const item of items) {
    await orderRepository.addOrderItem(
      orderId,
      item.foodId,
      item.quantity,
      item.price,
    );
  }

  await emailService.sendOrderEmail(customerName, totalAmount);

  return orderId;
};

module.exports = {
  placeOrder,
};
