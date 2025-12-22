import { useEffect, useState } from "react";
import axios from "axios";
import VideoCard from "./VideoCard";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/food`,
          { withCredentials: true }
        );

        setVideos(shuffleArray(res.data.foodItems));
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) {
          navigate("/user/login");
        }
      }
    };

    fetchVideos();
  }, [navigate]);

  // 🔴 Logout handler
  const handleLogout = async () => {
    try {
      await axios.get(
        `${import.meta.env.VITE_API_URL}/api/auth/user/logout`,
        { withCredentials: true }
      );
      navigate("/user/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="relative h-screen bg-black">

      {/* 🔝 TOP BAR */}
      <div className="fixed top-0 right-0 z-50 p-4">
        <button
          onClick={handleLogout}
          className="border border-gray-600 px-4 py-2 rounded-lg text-red-500 bg-black/70 hover:bg-gray-800 transition"
        >
          Logout
        </button>
      </div>

      {/* 🎥 VIDEO FEED */}
      <div
        id="scrollbar"
        className="h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
      >
        {videos.map((video) => (
          <VideoCard
            key={video._id}
            video={{
              src: video.video,
              description: video.description,
              foodPartner: video.foodPartner,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
