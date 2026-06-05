const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userRepository = require("../repositories/userRepository");

const register = async (name, email, password) => {
  const user = await userRepository.findByEmail(email);

  if (user) {
    throw new Error("Email already exists");
  }

  const hashed = await bcrypt.hash(password, 10);

  await userRepository.createUser(name, email, hashed);

  return {
    message: "Signup successful",
  };
};

const login = async (email, password) => {
  const user = await userRepository.findByEmail(email);

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Invalid credentials");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    "restaurant_secret_key",
    {
      expiresIn: "7d",
    },
  );

  return {
    token,
    user,
  };
};

module.exports = {
  register,
  login,
};
