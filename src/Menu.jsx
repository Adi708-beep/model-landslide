import React, { useState, useEffect } from "react";
import "./Menu.css";

const drinks = [
  {
    id: 1,
    name: "Artisan Espresso",
    category: "Signature Roast",
    description: "A double shot of our exclusive house blend, rich with notes of dark cocoa, toasted hazelnut, and a velvety crema.",
    price: "$8.50",
    // Replace with your actual file names inside the public folder
    image: "/images/orange.png", 
    bgColor: "#EAEAE6", // The exact editorial off-white
    accentColor: "#C0A080", // Premium muted bronze
  },
  {
    id: 2,
    name: "Velvet Matcha",
    category: "Ceremonial Grade",
    description: "Stone-ground Japanese matcha whisked to perfection with steamed oat milk. Earthy, smooth, and beautifully balanced.",
    price: "$9.50",
    image: "/images/velvet.png",
    bgColor: "#E8EDE6", // Muted Sage/Editorial Green
    accentColor: "#7A8F75", // Deep muted forest
  },
  {
    id: 3,
    name: "Caramel Macchiato",
    category: "Sweet Indulgence",
    description: "Velvety steamed milk and vanilla syrup, marked with a bold espresso shot and finished with a rich caramel drizzle.",
    price: "$10.00",
    image: "/images/caramel.png",
    bgColor: "#F6EBE6", // Editorial Warm Clay
    accentColor: "#C4886F", // Deep terracotta
  },
];

export default function Menu() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % drinks.length);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + drinks.length) % drinks.length);
  };

  // Reset animation lock after transition completes
  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 800);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Auto-rotate logic
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      handleNext();
    }, 4000); 

    return () => clearInterval(interval);
  }, [activeIndex, isPaused, isAnimating]);

  const activeDrink = drinks[activeIndex];

  return (
    <div 
      className="premium-menu" 
      style={{ backgroundColor: activeDrink.bgColor }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Premium Grain Overlay */}
      <div className="grain-overlay"></div>

      {/* Dynamic Background Glow */}
      <div 
        className="dynamic-orb" 
        style={{ 
          backgroundColor: activeDrink.accentColor,
          boxShadow: `0 0 180px 100px ${activeDrink.accentColor}30`
        }}
      ></div>

      <div className="carousel-stage">
        
        {/* Left Navigation - Editorial Style */}
        <button className="editorial-nav left" onClick={handlePrev} aria-label="Previous">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* 3D Massive Image Container */}
        <div className="cups-3d-wrapper">
          {drinks.map((drink, index) => {
            const offset = (index - activeIndex + drinks.length) % drinks.length;
            let positionClass = "hidden";
            
            if (offset === 0) positionClass = "active";
            else if (offset === 1) positionClass = "right";
            else if (offset === drinks.length - 1) positionClass = "left";

            return (
              <div key={drink.id} className={`cup-slide ${positionClass}`}>
                {/* Floating Particles */}
                {positionClass === "active" && (
                  <div className="particles">
                    <span className="p p1"></span>
                    <span className="p p2"></span>
                    <span className="p p3"></span>
                    <span className="p p4"></span>
                    <span className="p p5"></span>
                  </div>
                )}
                
                <div className="cup-image-container">
                  <img src={drink.image} alt={drink.name} className="cup-img" />
                </div>
                
                {/* Floor Reflection/Shadow */}
                <div className="cup-shadow"></div>
              </div>
            );
          })}
        </div>

        {/* Right Navigation - Editorial Style */}
        <button className="editorial-nav right" onClick={handleNext} aria-label="Next">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Editorial Text Content */}
      <div className="content-panel" key={activeIndex}>
        <div className="category-wrap">
          <span className="drink-category" style={{ color: activeDrink.accentColor }}>
            {activeDrink.category}
          </span>
          <span className="slash">/</span>
          <span className="price-tag">{activeDrink.price}</span>
        </div>
        
        <h1 className="drink-title">{activeDrink.name}</h1>
        <p className="drink-desc">{activeDrink.description}</p>
        
        {/* Editorial Button */}
        <button className="editorial-btn">
          <span className="slashes">//</span>
          <span className="btn-text">ADD TO CART</span>
          <span className="slashes">//</span>
        </button>
      </div>

      {/* Editorial Pagination Controls */}
      <div className="editorial-pagination">
        <span className="page-num">
          ( {activeIndex + 1} / {drinks.length} )
        </span>
        <div className="indicator-line">
          <div 
            className="indicator-progress" 
            style={{ 
              width: `${((activeIndex + 1) / drinks.length) * 100}%`,
              backgroundColor: '#111111'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}