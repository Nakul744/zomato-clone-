const express = require("express");
const router = express.Router();
const foodController = require("../controllers/food.controller");
const authFoodPartnerMiddle = require("../middlewares/auth.middleware");
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
});
router.post(
  "/",
  authFoodPartnerMiddle.authFoodPartnerMiddle,
  upload.single("video"),
  foodController.createFood
);

router.get("/",authFoodPartnerMiddle.optionalAuthMiddleware,foodController.getFoodItems);

module.exports = router;
