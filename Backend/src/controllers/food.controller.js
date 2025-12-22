const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const { v4: uuid } = require("uuid");

const createFood = async (req, res) => {
  try {
    // validation
    if (!req.file) {
      return res.status(400).json({ message: "File is required" });
    }

    if (!req.body.name || !req.body.description) {
      return res.status(400).json({ message: "Name and description required" });
    }

    // upload file
    const fileUploadResult = await storageService.uploadFile(
      req.file.buffer,
      uuid()
    );

    // create food
    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUploadResult.url,
      foodPartner: req.foodPartner._id,
    });

    res.status(201).json({
      message: "Food created successfully",
      food: foodItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};

const getFoodItems = async (req, res) => {
  try {
    const foodItems = await foodModel.find({});

    res.status(200).json({
      message: "Food items Fetched successfully",
      foodItems,
    });
  } catch (err) {
    return res.status(400).json({
        message:`Something Went Wrong ${err}`
    })
  }
};

module.exports = { createFood, getFoodItems };
