import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const FoodpartnerProfile = () => {
  const { foodPartnerId } = useParams();
  const navigate = useNavigate();

  const [foodPartner, setFoodPartner] = useState(null);
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchFoodPartnerProfile = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/foodpartner/profile/${foodPartnerId}`,
          { withCredentials: true }
        );
        console.log(res.data);
        setFoodPartner(res.data.foodPartner);
        setFoods(res.data.foods);
      } catch (err) {
        console.error(err);

        if (err.response?.status === 401) {
          navigate("/user/login");
        }
      }
    };

    fetchFoodPartnerProfile();
  }, [foodPartnerId, navigate]);

  if (!foodPartner) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-black text-white overflow-y-auto">

      {/* 🔝 PROFILE HEADER */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-6">

          {/* Profile Circle */}
          <div className="h-24 w-24 rounded-full bg-gray-700 flex items-center justify-center text-3xl font-bold">
            {foodPartner.name.charAt(0).toUpperCase()}
          </div>

          {/* Profile Info */}
          <div>
            <h1 className="text-2xl font-bold">{foodPartner.name}</h1>
            <p className="text-gray-400">{foodPartner.email}</p>

            <div className="flex gap-6 mt-3 text-sm">
              <span>
                <strong>{foods.length}</strong> posts
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ⬇️ FOOD VIDEOS GRID */}
      {foods.length === 0 ? (
        <div className="text-center mt-10 text-gray-400">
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

export default FoodpartnerProfile;
