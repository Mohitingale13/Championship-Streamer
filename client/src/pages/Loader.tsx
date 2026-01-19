import "./Loader.css";

export default function Loader() {
  return (
    <div className=" sm:max-h-screen loader-wrapper">
      <video autoPlay muted loop playsInline id="bg-video">
        <source src="/assets/loadingv.mp4" type="video/mp4" className="max-h-screen"/>
      </video>

      <div className="loader">
        <div className="logo-section">
          <div className="searching-text">
            Searching for players...
          </div>
        </div>

        <div className="lottie-section">
          <div className="bar-container">
            <div className="loader-text">Loading...</div>
            <div className="loader-bar-track">
              <div className="loader-bar-fill" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
