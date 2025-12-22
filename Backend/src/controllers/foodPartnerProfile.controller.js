const foodPartnerModel = require("../models/foodPartner.model");
const foodModel = require("../models/food.model");

const getFoodPartnerProfile = async (req, res) => {
  try {
    const { foodPartnerId } = req.params;

    if (!foodPartnerId) {
      return res.status(400).json({
        message: "FoodPartner ID is required",
      });
    }

    const foodPartner = await foodPartnerModel
      .findById(foodPartnerId)
      .select("-password");

    if (!foodPartner) {
      return res.status(404).json({
        message: "Food partner not found",
      });
    }

    const foods = await foodModel.find({
      foodPartner: foodPartnerId,
    });

    return res.status(200).json({
      message: "Food partner profile fetched successfully",
      foodPartner,
      foods,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};



const foodpartnerProfile = async (req, res) => {
    try {
    if (!req.foodPartner) {
      return res.status(403).json({
        message: "Only food partners can access this route",
      });
    }

    // 🧑 Food partner info
    const foodPartner = {
      _id: req.foodPartner._id,
      name: req.foodPartner.name,
      email: req.foodPartner.email,
    };

    // 🍔 All foods uploaded by this partner
    const foods = await foodModel
      .find({ foodPartner: req.foodPartner._id })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Food partner profile fetched successfully",
      foodPartner,
      foods,
    });

  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
}

module.exports = {
  getFoodPartnerProfile,
  foodpartnerProfile, // ✅ MUST be inside an object
};
