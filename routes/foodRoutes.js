// const express = require("express");

// const router = express.Router();

// const {
//     getFoods,
//     addFood,
//     deleteFood
// } = require("../controllers/foodController");

// router.get("/", getFoods);

// router.post("/", addFood);
// router.delete("/:id", deleteFood);

// module.exports = router;
const express = require("express");

const router = express.Router();

const {
  getFoods,
  addFood,
  deleteFood,
} = require("../controllers/foodController");

const authMiddleware = require("../middleware/authMiddleware");

const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/", getFoods);

router.post("/", authMiddleware, adminMiddleware, addFood);

router.delete("/:id", authMiddleware, adminMiddleware, deleteFood);

module.exports = router;
