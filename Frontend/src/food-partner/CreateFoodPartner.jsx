import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const CreateFoodPartner = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    video: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("video", formData.video);

    try {
      setLoading(true);

      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/food`,
        data,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Food uploaded successfully!");

      setFormData({
        name: "",
        description: "",
        video: null,
      });

    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get(
        `${import.meta.env.VITE_API_URL}/api/auth/foodpartner/logout`,
        { withCredentials: true }
      );
      navigate("/foodpartner/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black items-center justify-center text-white">

      {/* Upload Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[#121212] p-6 rounded-xl space-y-5"
      >
        <h2 className="text-2xl font-bold text-center">
          Upload Food Video
        </h2>

        {/* Food Name */}
        <div>
          <label className="block mb-1 text-sm">Food Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-800 outline-none"
            placeholder="e.g. Cheese Burger"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 text-sm">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
            className="w-full p-3 rounded bg-gray-800 outline-none resize-none"
            placeholder="Describe your food..."
          />
        </div>

        {/* Video Upload */}
        <div>
          <label className="block mb-1 text-sm">Upload Video</label>
          <input
            type="file"
            name="video"
            accept="video/*"
            onChange={handleChange}
            required
            className="w-full text-sm"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {/* Navigation Buttons */}
      <div className="mt-5 w-full max-w-md flex gap-2 justify-center">
        <Link
          to="/"
          className="rounded-md p-3 text-center bg-red-600 w-1/2"
        >
          Watch Videos
        </Link>

        <Link
          to="/foodpartner/profile"
          className="rounded-md p-3 text-center bg-red-600 w-1/2"
        >
          Your Profile
        </Link>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-4 w-full max-w-md border border-gray-600 py-2 rounded-lg text-red-500 hover:bg-gray-800 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default CreateFoodPartner;
