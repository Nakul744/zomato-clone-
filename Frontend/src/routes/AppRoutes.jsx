import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import UserSignUp from "../pages/UserSignUp";
import UserLogin from "../pages/UserLogin";
import FoodPartnerLogin from "../pages/FoodPartnerLogin";
import FoodPartnerSignUp from "../pages/FoodPartnerSignUp";
import Home from '../general/Home'
import CreateFoodPartner from "../food-partner/CreateFoodPartner";
import FoodpartnerProfile from "../food-partner/FoodpartnerProfile";
import  Foodpartner from "../food-partner/FoodPartnerMyPorfile";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserSignUp />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/foodpartner/register" element={<FoodPartnerSignUp />} />
        <Route path="/foodpartner/login" element={<FoodPartnerLogin />} />
        <Route path="/" element={<Home/>}/>
        <Route path="/createfood" element={<CreateFoodPartner/>}></Route>
        <Route path="/foodpartner/profile/:foodPartnerId" element={<FoodpartnerProfile/>}></Route>
        <Route path="/foodpartner/profile" element={<Foodpartner/>}></Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
