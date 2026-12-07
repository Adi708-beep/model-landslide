import React from "react";
import "./Coffee.css";

export default function Coffee() {
  return (
    <div className="coffee-container">
      {/* Premium Grain Overlay */}
      <div className="grain-overlay"></div>

      {/* Massive Background Watermark */}
      <div className="bg-watermark">ORIGIN</div>

      <div className="editorial-split">
        
        {/* LEFT: The Story */}
        <div className="text-section">
          <div className="badge-wrap">
            <span className="editorial-badge">SINGLE ORIGIN</span>
            <span className="badge-line"></span>
          </div>
          
          <h1 className="massive-title">
            The Perfect<br />
            <span className="outline-text">Bean</span>
          </h1>
          
          <p className="editorial-desc">
            Sourced from the high altitudes of the Ethiopian Highlands, our 
            signature beans are hand-picked at peak ripeness. We believe that 
            extraordinary coffee starts long before the roast—it begins with 
            the soil, the shade, and the meticulous care of the farmers who 
            cultivate it.
          </p>

          <p className="editorial-desc">
            Every batch is micro-roasted to unlock a complex symphony of 
            flavors: bright floral notes, a hint of bergamot, and a smooth, 
            chocolatey finish.
          </p>

          {/* Premium Stats Grid */}
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Altitude</span>
              <span className="stat-value">2,100m</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Varietal</span>
              <span className="stat-value">Heirloom</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Process</span>
              <span className="stat-value">Washed</span>
            </div>
          </div>

          <div className="action-area">
            <button className="editorial-btn">
              <span className="slashes">//</span>
              <span className="btn-text">EXPLORE THE ROAST</span>
              <span className="slashes">//</span>
            </button>
            <span className="btn-underline"></span>
          </div>
        </div>

        {/* RIGHT: Big Image (No Background, Bleeding to Center) */}
        <div className="image-section">
          {/* Subtle glow behind the beans for depth */}
          <div className="image-glow"></div>
          
          <img 
            src="/images/coffee.png" 
            alt="Premium Coffee Beans" 
            className="coffee-image" 
          />
        </div>

      </div>
    </div>
  );
}