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
        id="bg-video"
      >
        <source
          src="https://res.cloudinary.com/dp6kjwgui/video/upload/v1768979016/loadvideo_gsnnue.mp4"
          type="video/mp4"
        />
      </video>

      <div className="loader">
        <div className="logo-section">
          <div className="searching-text">
            Searching for sports...
            <br />
          </div>
        </div>
      </div>
      <small style={{ fontSize: "35px" }} className="fixed  bottom-5 right-5">
              🔊
            </small>
    </div>
  );
}
