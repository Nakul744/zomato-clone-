import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const VideoCard = ({ video }) => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  // Auto play / pause based on visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      async ([entry]) => {
        const videoEl = videoRef.current;
        if (!videoEl) return;

        if (entry.isIntersecting) {
          try {
            await videoEl.play(); // 👈 auto play
          } catch (err) {
            console.log("Autoplay blocked");
          }
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.6 }
    );

    if (videoRef.current) observer.observe(videoRef.current);

    return () => {
      if (videoRef.current) observer.unobserve(videoRef.current);
    };
  }, []);

  // Toggle sound only
  const toggleSound = (e) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = !videoEl.muted;
    setIsMuted(videoEl.muted);
  };

  return (
    <div className="relative h-screen w-screen snap-start flex justify-center items-center bg-black">
      <div className="relative h-full w-full max-w-md">

        {/* 🎥 Video auto-plays */}
        <video
          ref={videoRef}
          src={video.src}
          className="h-[98%] mt-2 w-full rounded-2xl object-cover"
          muted={isMuted}   // must be true initially
          loop
          playsInline
        />

        {/* Overlay */}
        <div className="absolute bottom-10 left-4 right-4 text-white">
          <p className="text-sm line-clamp-2 mb-3">
            {video.description}
          </p>

          <Link
            to={`/foodpartner/profile/${video.foodPartner}`}
            className="inline-block border px-3 py-1 rounded-lg text-sm bg-black/50"
          >
            Visit Store
          </Link>
        </div>

        {/* 🔊 Sound Toggle */}
        <button
          onClick={toggleSound}
          className="absolute top-6 right-4 bg-black/60 text-white p-2 rounded-full"
        >
          {isMuted ? "🔇" : "🔊"}
        </button>
      </div>
    </div>
  );
};

export default VideoCard;
