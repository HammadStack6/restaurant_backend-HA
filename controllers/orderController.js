const orderService = require("../services/orderService");

const placeOrder = async (req, res) => {
  try {
    const { customerName, totalAmount, items } = req.body;

    const userId = req.user.id;

    const orderId = await orderService.placeOrder(
      userId,
      customerName,
      totalAmount,
      items,
    );

    res.status(201).json({
      message: "Order Placed Successfully",
      orderId,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  placeOrder,
};
