const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: "bsse2380201@szabist.pk",
    pass: "YOUR_APP_PASSWORD",
  },
});

const sendOrderEmail = async (customerName, total) => {
  await transporter.sendMail({
    from: "bsse2380201@szabist.pk",

    to: "bsse2380201@szabist.pk",

    subject: "New Restaurant Order",

    html: `
      <h2>New Order Received</h2>

      <p><b>Customer:</b> ${customerName}</p>

      <p><b>Total:</b> $${total}</p>
    `,
  });
};

module.exports = {
  sendOrderEmail,
};
