import { useEffect, useRef, useState } from "react";

export default function Loader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioUnlocked = useRef(false);

  const [showLine2, setShowLine2] = useState(false);
  const [caretOnLine1, setCaretOnLine1] = useState(true);
  const [showLight, setShowLight] = useState(false);

  /* ---------------- AUDIO UNLOCK ---------------- */
  useEffect(() => {
    const unlockAudio = () => {
      if (audioUnlocked.current) return;
      audioUnlocked.current = true;

      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1;
        setTimeout(() => videoRef.current?.play(), 500);
      }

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

  /* ---------------- SEQUENTIAL TEXT + CARET HANDOFF ---------------- */
  useEffect(() => {
    const startLine2 = setTimeout(() => {
      setCaretOnLine1(false); // 🔹 remove caret from SEARCHING
      setShowLine2(true);     // 🔹 start FOR PLAYERS...
    }, 1700);

    return () => clearTimeout(startLine2);
  }, []);

      useEffect(() => {
      const lightTimer = setTimeout(() => {
        setShowLight(true);
      }, 7500); // starts 1s before loader ends

      return () => clearTimeout(lightTimer);
    }, []);

  return (
    <div className="relative min-h-[100svh] overflow-hidden font-sans">
      {/* ---------------- BACKGROUND VIDEO ---------------- */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-full h-full object-cover -z-10
          md:w-[100vh] md:h-[100vw] md:rotate-90
        "
      >
        <source
          src="https://res.cloudinary.com/dp6kjwgui/video/upload/q_auto,f_auto,vc_auto,w_1280/v1768979016/loadvideo_gsnnue.mp4"
          type="video/mp4"
        />
      </video>
      {/* ---------------- LIGHT OVERLAY ---------------- */}
      {showLight && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
          <div className="light-burst" />
        </div>
      )}


      {/* ---------------- CONTENT ---------------- */}
      <div className="relative z-10 min-h-[100svh] flex flex-col mt-0">
        <div className="h-full flex items-center justify-center mt-[20%] px-4 sm:px-10">
          <div className="flex flex-col items-center lg:hidden">
            {/* LINE 1 */}
            <div
              className={`typewriter-line line-1 ${
                caretOnLine1 ? "caret-active" : "caret-hidden"
              }`}
            >
              SEARCHING
            </div>

            {/* LINE 2 */}
            {showLine2 && (
              <div className="typewriter-line line-2 caret-active">
                FOR PLAYERS...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AUDIO ICON */}
      <small className="fixed bottom-5 right-5 cursor-pointer text-[35px]">
        🔊
      </small>

      {/* ---------------- INLINE STYLES ---------------- */}
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap");

        .typewriter-line {
          font-family: 'Share Tech Mono', monospace;
          font-size: clamp(1.4rem, 4vw, 3rem);
          letter-spacing: clamp(0.08em, 0.15vw, 0.18em);
          color: white;
          text-transform: uppercase;
          white-space: nowrap;
          overflow: hidden;
          display: inline-block;
          width: 0;
          max-width: 90vw;
          border-right: clamp(2px, 0.25vw, 4px) solid transparent;
          text-shadow:
            0 0 5px rgba(255,255,255,0.8),
            0 0 10px rgba(0,255,255,0.5);
        }

        .caret-active {
          animation: blink-caret 0.75s step-end infinite;
          border-right-color: rgba(0,255,255,0.8);
        }

        .caret-hidden {
          border-right-color: transparent;
          animation: none;
        }

        .line-1 {
          animation: typing-line1 1.5s steps(10, end) forwards;
        }

        .line-2 {
          animation: typing-line2 2s steps(15, end) forwards;
        }

        .light-burst {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(180,255,255,1) 0%,
    rgba(0,255,255,0.9) 30%,
    rgba(0,255,255,0.4) 55%,
    rgba(0,255,255,0) 70%
  );
  animation: light-expand 1.2s ease-out forwards;
  }

  @keyframes light-expand {
    0% {
      transform: scale(1);
      opacity: 0.8;
    }
    60% {
      opacity: 1;
    }
    100% {
      transform: scale(120);
      opacity: 0;
    }
  }


        @keyframes typing-line1 {
          from { width: 0; }
          to   { width: 100%; }
        }

        @keyframes typing-line2 {
          from { width: 0; }
          to   { width: 100%; }
        }

        @keyframes blink-caret {
          from, to { border-color: transparent; }
          50% { border-color: rgba(0,255,255,0.8); }
        }

        @media (max-width: 600px) {
          .typewriter-line {
            font-size: clamp(1.2rem, 6vw, 1.6rem);
            letter-spacing: 0.12em;
          }
        }
      `}</style>
    </div>
  );
}
