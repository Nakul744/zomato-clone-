const foodPartnerModel = require("../models/foodPartner.model");
const userModel=require('../models/user.model');
const jwt = require("jsonwebtoken");

const authFoodPartnerMiddle=async(req, res, next)=> {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);  //here we verfiy the present token to the real token with the help of the JWT_SECRET 

    const foodPartner = await foodPartnerModel.findById(decoded.id);

    req.foodPartner = foodPartner; //here we are adding the foodpartner in the req

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}



const authUserMiddleware=async(req,res,next)=>{
  const token=req.cookies.token;

  if(!token){
    return res.status(400).json(
      {
        message:'Please login First'
      }
    )
  }

  try{
    const decoded=jwt.verify(token,process.env.JWT_SECRET);

    const user=await userModel.findById(decoded.id);

    req.user=user

    next()


  }catch(err){

    return res.status(401).json({
      message:'Invalid token'
    })
  }


}

const optionalAuthMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;

  // 🔐 No token → unauthorized
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized. Please login first",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Try user
    const user = await userModel.findById(decoded.id).select("-password");
    if (user) {
      req.user = user;
      req.foodPartner = null;
      return next();
    }

    // Try food partner
    const foodPartner = await foodPartnerModel
      .findById(decoded.id)
      .select("-password");

    if (foodPartner) {
      req.foodPartner = foodPartner;
      req.user = null;
      return next();
    }

    // Token valid but no role found
    return res.status(401).json({
      message: "Invalid token",
    });

  } catch (error) {
    return res.status(401).json({
      message: "Token expired or invalid",
    });
  }
};


module.exports={authFoodPartnerMiddle,authUserMiddleware,optionalAuthMiddleware}
