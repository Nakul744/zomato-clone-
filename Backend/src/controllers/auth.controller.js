const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodPartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "none",
};

// ================= USER REGISTER =================
const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      fullName,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, cookieOptions);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= USER LOGIN =================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= USER LOGOUT =================
const logoutUser = async (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.status(200).json({
    message: "User logged out successfully",
  });
};

// ================= FOODPARTNER REGISTER =================
const registerFoodPartner = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await foodPartnerModel.findOne({ email });
    if (exists) {
      return res.status(400).json({
        message: "Food partner already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: foodPartner._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, cookieOptions);

    res.status(201).json({
      message: "Food partner registered successfully",
      foodPartner: {
        _id: foodPartner._id,
        name: foodPartner.name,
        email: foodPartner.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= FOODPARTNER LOGIN =================
const loginFoodPartner = async (req, res) => {
  try {
    const { email, password } = req.body;

    const foodPartner = await foodPartnerModel.findOne({ email });
    if (!foodPartner) {
      return res.status(400).json({
        message: "Food partner not found",
      });
    }

    const valid = await bcrypt.compare(password, foodPartner.password);
    if (!valid) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: foodPartner._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      message: "Food partner login successful",
      foodPartner: {
        _id: foodPartner._id,
        name: foodPartner.name,
        email: foodPartner.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= FOODPARTNER LOGOUT =================
const logoutFoodPartner = (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.status(200).json({
    message: "Food partner logged out successfully",
  });
};

module.exports = {
  register,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
