import "./Loader.css";

export default function Loader() {
  return (
    <div className="max-h-screen loader-wrapper">
      <video autoPlay muted loop playsInline id="bg-video">
        <source src="https://res.cloudinary.com/dp6kjwgui/video/upload/v1768979016/loadvideo_gsnnue.mp4" type="video/mp4" className="max-h-screen"/>
      </video>

      <div className="loader">
        <div className="logo-section">
          <div className="searching-text">
            Searching for sports...
          </div>
        </div>

        
      </div>
    </div>
  );
}
