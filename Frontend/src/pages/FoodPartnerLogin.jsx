import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const [foodPartnerData, setfoodPartnerData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/foodpartner/login`,
        foodPartnerData,
        { withCredentials: true }
      );
      console.log(res);

      alert("login Succesfully");
      navigate("/createfood");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "login failed");
    }
  };

  const handleChange = (e) => {
    setfoodPartnerData({ ...foodPartnerData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center text-orange-600 mb-2">
            Food Partner Login
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Welcome back, partner
          </p>
          <p className="text-center mb-3">
            Switch:{" "}
            <Link to="/user/login" className="text-orange-600 hover:underline">
              User
            </Link>{" "}
            or{" "}
            <Link
              to="/Foodpartner/login"
              className="text-orange-600 hover:underline"
            >
              Foodpartner
            </Link>
          </p>

          {/* Form */}
          <form onSubmit={(e)=>{
            handleSubmit(e);
          }} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-gray-600 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={foodPartnerData.email}
                onChange={(e)=>{
                  handleChange(e);
                }}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-600 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={foodPartnerData.password}
                onChange={(e)=>{
                  handleChange(e)
                }}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-3 rounded-xl font-semibold hover:bg-orange-700 transition"
            >
              Login
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-500 mt-6">
            New food partner?{" "}
            <Link
              to="/foodpartner/register"
              className="text-orange-600 cursor-pointer hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
