import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const UserSignUp = () => {
  const navigate = useNavigate();
  const [userData, setuserData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/user/register`,
        userData,
        { withCredentials: true }
      );

      console.log(res.data.message);
      alert("SignUp SuccessFull ");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "signup failed");

    }
  };

  const handleChange = (e) => {
    setuserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          {/* Title */}
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Create Account
          </h2>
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
          <form
            onSubmit={(e) => {
              handleSubmit(e);
            }}
            className="space-y-5"
          >
            {/* Full Name */}
            <div>
              <label className="block text-gray-600 mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={userData.fullName}
                placeholder="Enter your full name"
                onChange={(e)=>{
                  handleChange(e)
                }}
                className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-600 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={userData.email}
                onChange={(e)=>{
                  handleChange(e)
                }}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-600 mb-1">Password</label>
              <input
                type="password"
                name="password"
                onChange={(e)=>{
                  handleChange(e)
                }}
                value={userData.password}
                placeholder="Create a password"
                className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Sign Up
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/user/login"
              className="text-blue-600 cursor-pointer hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserSignUp;
