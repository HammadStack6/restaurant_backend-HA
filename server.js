// const express = require("express");
// const cors = require("cors");

// const foodRoutes = require("./routes/foodRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/foods", foodRoutes);

// app.listen(3000, () => {
//     console.log("Server Running on Port 3000");
// });

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const foodRoutes = require("./routes/foodRoutes");

const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Restaurant API Running");
});

app.use("/api/auth", authRoutes);

app.use("/api/foods", foodRoutes);

app.use("/api/orders", orderRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
