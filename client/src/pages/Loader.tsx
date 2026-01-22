import { useEffect, useRef } from "react";
import "./Loader.css";

export default function Loader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioUnlocked = useRef(false);

  useEffect(() => {
    const unlockAudio = () => {
      if (audioUnlocked.current) return;

      audioUnlocked.current = true;

      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1;

        // OPTIONAL: delay audio after interaction
        setTimeout(() => {
          videoRef.current?.play();
        }, 500); // adjust delay if needed
      }

      // remove listeners after first interaction
      document.removeEventListener("click", unlockAudio);
      document.removeEventListener("touchstart", unlockAudio);
      document.removeEventListener("keydown", unlockAudio);
    };

    document.addEventListener("click", unlockAudio);
    document.addEventListener("touchstart", unlockAudio);
    document.addEventListener("keydown", unlockAudio);

    return () => {
      document.removeEventListener("click", unlockAudio);
      document.removeEventListener("touchstart", unlockAudio);
      document.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  return (
    <div className="loader-wrapper">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        id="bg-video"
      >
        <source
          src="https://res.cloudinary.com/dp6kjwgui/video/upload/q_auto,f_auto,vc_auto,w_1280/v1768979016/loadvideo_gsnnue.mp4"
          type="video/mp4"
        />
      </video>

      <div className="loader">
        <div className="logo-section">
          
          {/* --- UPDATED TEXT STRUCTURE START --- */}
          {/* This matches the new CSS classes for the delay animation */}
          <div className="flex lg:hidden loader-text-container">
            <div className="typewriter-line line-1">
              SEARCHING
            </div>
            <div className="typewriter-line line-2">
              FOR PLAYERS...
            </div>
          </div>
          {/* --- UPDATED TEXT STRUCTURE END --- */}

        </div>
      </div>

      <small style={{ fontSize: "35px" }} className="fixed bottom-5 right-5 cursor-pointer">
        🔊
      </small>
    </div>
  );
}