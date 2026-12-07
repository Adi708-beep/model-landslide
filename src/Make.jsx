import React, { useState, useRef } from "react";
import "./Make.css";

export default function Make() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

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
    <div className="make-container">
      {/* Premium Grain Overlay */}
      <div className="grain-overlay"></div>

      <div className="editorial-split">
        
        {/* LEFT: Vertical Video Container */}
        <div className="video-section">
          <div className="video-wrapper">
            <video
              ref={videoRef}
              className="video-element"
              src="/vids/making.mp4"
              poster="/shake-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
            />
            
            {/* Video Overlay Controls */}
            <div className="video-overlay">
              
              
              <div className="video-controls">
                <button className="icon-btn" onClick={togglePlay} aria-label="Play/Pause">
                  {isPlaying ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 4h4v16H6zM14 4h4v16h-4z"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>
                <button className="icon-btn" onClick={toggleMute} aria-label="Mute/Unmute">
                  {isMuted ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>
            
            {/* Subtle video shadow */}
            <div className="video-shadow"></div>
          </div>
        </div>

        {/* RIGHT: Editorial Content */}
        <div className="text-section">
          <div className="content-wrapper">
            <span className="editorial-badge">BEST SELLER</span>
            
            <h1 className="editorial-title">
              Dark Cocoa<br />
              <span className="outline-text">Shake</span>
            </h1>
            
            <div className="meta-info">
              <span className="meta-item">Signature Blend</span>
              <span className="slash">/</span>
              <span className="meta-item">Rs. 150</span>
            </div>

            <p className="editorial-desc">
              Watch the craft behind our most celebrated creation. We start with 
              single-origin dark cocoa, folded into velvety steamed milk and a 
              secret blend of warm spices. Every glass is hand-spun, topped with 
              a cloud of cold foam, and finished with a delicate dust of 
              Madagascar vanilla.
            </p>

            <div className="action-area">
              <button className="editorial-btn">
                <span className="slashes">//</span>
                <span className="btn-text">ORDER THE BEST SELLER</span>
                <span className="slashes">//</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}