const express=require("express");
const router=express.Router();

const {
  optionalAuthMiddleware,
  authFoodPartnerMiddle,
} = require("../middlewares/auth.middleware");
const { getFoodPartnerProfile,foodpartnerProfile}= require('../controllers/foodPartnerProfile.controller');


router.get(
  "/profile/:foodPartnerId",
  optionalAuthMiddleware,
  getFoodPartnerProfile
);


router.get('/profile',authFoodPartnerMiddle,foodpartnerProfile);

module.exports = router;