import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerMyProfile = () => {
  const navigate = useNavigate();

  const [foodPartner, setFoodPartner] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/foodpartner/profile`,
          { withCredentials: true }
        );

        setFoodPartner(res.data.foodPartner);
        setFoods(res.data.foods);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          navigate("/foodpartner/login");
        }
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* 🔝 PROFILE HEADER */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-6">

          {/* Avatar */}
          <div className="h-24 w-24 rounded-full bg-gray-700 flex items-center justify-center text-3xl font-bold">
            {foodPartner.name.charAt(0).toUpperCase()}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{foodPartner.name}</h1>
            <p className="text-gray-400">{foodPartner.email}</p>

            <div className="flex gap-6 mt-3 text-sm">
              <span>
                <strong>{foods.length}</strong> posts
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => navigate("/food/create")}
            className="flex-1 bg-red-600 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            ➕ Add Food
          </button>

          <button className="flex-1 border border-gray-600 py-2 rounded-lg hover:bg-gray-800 transition">
            ✏️ Edit Profile
          </button>

          <button
            onClick={async () => {
              await axios.get(
                `${import.meta.env.VITE_API_URL}/api/auth/foodpartner/logout`,
                {},
                { withCredentials: true }
              );
              navigate("/foodpartner/login");
            }}
            className="flex-1 border border-gray-600 py-2 rounded-lg text-red-500 hover:bg-gray-800 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* ⬇️ VIDEOS GRID */}
      {foods.length === 0 ? (
        <div className="text-center text-gray-400 mt-10">
          No videos uploaded yet
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1 p-1">
          {foods.map((food) => (
            <div
              key={food._id}
              className="relative aspect-9/16 bg-gray-800"
            >
              <video
                src={food.video}
                className="h-full w-full object-cover"
                muted
                loop
                playsInline
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FoodPartnerMyProfile;
