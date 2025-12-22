const express=require('express');
const authContoller=require('../controllers/auth.controller');

//here we call the router 
const router=express.Router();

//user auth api's
router.post('/user/register',authContoller.register);
router.post('/user/login',authContoller.loginUser);
router.get('/user/logout',authContoller.logoutUser);


//foodpartner auth api's
router.post('/foodpartner/register',authContoller.registerFoodPartner);
router.post('/foodpartner/login',authContoller.loginFoodPartner);
router.get('/foodpartner/logout',authContoller.logoutFoodPartner)






module.exports=router;