const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const foodPartnerModel=require("../models/foodPartner.model");

//user sign in logic
const register = async (req, res) => {
  const { fullName, email, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    email,
  });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "Register Email is alredy Exists",
    }).alert("Register Email is alredy Exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User register Sucessfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
};

//user login logic
const  loginUser=async(req,res)=>{
    const {email,password}=req.body;

    const UserAllReadyExist=await userModel.findOne({email});

    if(!UserAllReadyExist){
        return res.status(400).json({
            message:"User does not Exist You need to Signin First"
        })
    }

    const isPasswordValid=await bcrypt.compare(password,UserAllReadyExist.password); 
    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }


    const token=jwt.sign({
        id:UserAllReadyExist._id,

    },process.env.JWT_SECRET)

    res.cookie('token',token);


    res.status(200).json({
        message:'User log in Successfully ',
        user:{
            _id:UserAllReadyExist._id,
            email:UserAllReadyExist.email,
            fullname:UserAllReadyExist.fullName
        }

    })
};

//user log out logic
const  logoutUser=async(req,res)=>{
    res.clearCookie("token");
    res.status(200).json({
        message:"User logged out successfully"
    });

};


//foodpartner sign in logic 
const registerFoodPartner=async(req,res)=>{
    const {email,password,name}=req.body;

    const foodPartnerExist=await foodPartnerModel.findOne({
        email
    })

    if(foodPartnerExist){
        return res.status(400).json({
            message:"User already exists. you can move to the login page directly" 
        })
    }

    const hashedPassword=await bcrypt.hash(password,10);

    const foodpartner=await foodPartnerModel.create({
        name,email,password:hashedPassword
    })

    const token=jwt.sign({
        id:foodpartner._id
    },process.env.JWT_SECRET);

    res.cookie('token',token);

    res.status(201).json({
        message:'Foodpartner signup successfully',
        user:{
            _id:foodpartner._id,
            name:foodpartner._name,
            email:foodpartner.email,

        }
    })

}

//foodpartner login logic
const loginFoodPartner=async(req,res)=>{
    const {email,password}=req.body;

    const foodPartnerNotExist=await foodPartnerModel.findOne({
        email
    })

    if(!foodPartnerNotExist){
        return res.status(400).json({
            message:'Foodpartner not Exist please signup'
        })
    }

    const hashedPassword=await bcrypt.compare(password,foodPartnerNotExist.password);

    if(!hashedPassword){
        return res.status(400).json({
            message:'Invalid Password'
        })
    }

    const token=jwt.sign({
        id:foodPartnerNotExist._id
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(200).json({
        message:"Foodpartner log in succesfully",
        foodpartner:{
            id:foodPartnerNotExist._id,
            name:foodPartnerNotExist.name,
            email:foodPartnerNotExist.email
        }
    })

}


//foodpartner log out logic
const logoutFoodPartner=(req,res)=>{
    res.clearCookie("token");
    res.status(200).json({
        message:"FoodPartner Logout Successfully"
    })
}


//this is module are exporting in the form of the object 
module.exports = { register ,loginUser,logoutUser,registerFoodPartner,loginFoodPartner,logoutFoodPartner};
