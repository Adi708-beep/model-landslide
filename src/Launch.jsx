import React, { useState, useRef, useEffect } from "react";
import "./Launch.css";

export default function Launch() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  // Optimization: Load video source only when component mounts
  useEffect(() => {
    setVideoLoaded(true);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="launch-container">
      {/* Premium Grain Overlay */}
      <div className="grain-overlay"></div>

      {/* Massive Background Watermark */}
      <div className="bg-watermark">NEW</div>

      <div className="editorial-tri-split">
        
        {/* LEFT: Launch Story */}
        <div className="side-text left-text">
          <div className="badge-wrap">
            <span className="editorial-badge">NEW RELEASE</span>
            <span className="badge-line"></span>
          </div>
          
          <h1 className="massive-title">
            Midnight<br />
            <span className="outline-text">Caramel</span>
          </h1>
          
          <p className="editorial-desc">
            We’ve pushed the boundaries of flavor with our latest creation. 
            The Midnight Caramel is a bold exploration of contrasting textures— 
            deep, smoky espresso perfectly balanced by a slow-cooked, 
            burnt-caramel infusion.
          </p>

          <div className="meta-info">
            <span className="meta-item">Limited Batch</span>
            <span className="slash">/</span>
            <span className="meta-item">Rs. 180</span>
          </div>
        </div>

        {/* CENTER: Massive Vertical Video Container */}
        <div className="video-section">
          <div className="video-wrapper">
            <video
              ref={videoRef}
              className="video-element"
              src={videoLoaded ? "/vids/launch.mp4" : ""} 
              poster="/launch-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
            
            {/* Video Overlay */}
            <div className="video-overlay">
              
              {/* Glassmorphic Controls Dock - Small & At Bottom */}
              <div className="video-controls-dock">
                <button className="icon-btn" onClick={togglePlay} aria-label="Play/Pause">
                  {isPlaying ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>
                <div className="control-divider"></div>
                <button className="icon-btn" onClick={toggleMute} aria-label="Mute/Unmute">
                  {isMuted ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>
            
            {/* Video Ambient Shadow */}
            <div className="video-shadow"></div>
          </div>
        </div>

        {/* RIGHT: Flavor Profile */}
        <div className="side-text right-text">
          <h2 className="sub-title">The Flavor Profile</h2>
          
          <ul className="flavor-list">
            <li>
              <span className="flavor-num">01</span>
              <div className="flavor-desc">
                <strong>Smoked Sea Salt</strong>
                <p>Adds a savory depth to cut through the sweetness.</p>
              </div>
            </li>
            <li>
              <span className="flavor-num">02</span>
              <div className="flavor-desc">
                <strong>Burnt Caramel</strong>
                <p>Slow-cooked for 4 hours to achieve a bitter-sweet complexity.</p>
              </div>
            </li>
            <li>
              <span className="flavor-num">03</span>
              <div className="flavor-desc">
                <strong>Single Origin Espresso</strong>
                <p>A robust, cocoa-forward shot to anchor the blend.</p>
              </div>
            </li>
          </ul>

          <div className="action-area">
            <button className="editorial-btn">
              <span className="slashes">//</span>
              <span className="btn-text">PRE-ORDER NOW</span>
              <span className="slashes">//</span>
            </button>
            <span className="btn-underline"></span>
          </div>
          
          <p className="launch-date">Available exclusively from Oct 24.</p>
        </div>

      </div>
    </div>
  );
}