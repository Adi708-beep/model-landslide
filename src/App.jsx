import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="crave-container">
      {/* HEADER NAVIGATION */}
      <header className="crave-nav">
        <div className="nav-left">
          <a href="#" className="nav-shop">[ SHOP ]</a>
          <nav className="nav-links">
            <a href="#">SPECIAL OFFERS</a>
            <span className="divider">/</span>
            <a href="#">OUR STORY</a>
            <span className="divider">/</span>
            <a href="#">STORE LOCATOR</a>
            <span className="divider">/</span>
            <a href="#">CONTACT</a>
          </nav>
        </div>
        <div className="nav-right">
          <a href="#">SEARCH</a>
          <a href="#">LOG IN</a>
          <a href="#">CART (0)</a>
        </div>

        {/* Mobile Hamburger Button */}
        <button className="hamburger-btn" onClick={toggleMenu} aria-label="Toggle Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 12H21M3 6H21M3 18H21" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </header>

      {/* MOBILE FULL-SCREEN MENU */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <a href="#" className="nav-shop">[ SHOP ]</a>
          <button className="close-btn" onClick={toggleMenu} aria-label="Close Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6L18 18" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="mobile-menu-links">
          <a href="#" onClick={toggleMenu}>SPECIAL OFFERS</a>
          <a href="#" onClick={toggleMenu}>OUR STORY</a>
          <a href="#" onClick={toggleMenu}>STORE LOCATOR</a>
          <a href="#" onClick={toggleMenu}>CONTACT</a>
        </div>

        <div className="mobile-menu-footer">
          <a href="#" onClick={toggleMenu}>SEARCH</a>
          <a href="#" onClick={toggleMenu}>LOG IN</a>
          <a href="#" onClick={toggleMenu}>CART (0)</a>
        </div>
      </div>

      {/* HUGE HERO TITLE */}
      <main className="crave-main">
        <div className="hero-title-wrapper">
          <h1 className="hero-title">CaféCrave</h1>
        </div>

        {/* PRODUCT SHOWCASE GRID */}
        <div className="product-showcase">
          
          {/* LEFT: Primary Product Info */}
          <div className="product-info-left">
            <h2 className="product-title">
              Espresso Coffee<br />Machine C10-2
            </h2>
            <p className="product-desc">
              Featuring 15-bar pressure for rich, full-bodied espresso, a steam wand for creamy froth, and a large 1.5L water tank for convenience.
            </p>
            
            <button className="add-to-cart-btn">
              <span className="slashes">//</span>
              <span className="btn-text">Tastes Well Good</span>
              <span className="slashes">//</span>
            </button>
          </div>

          {/* CENTER: Massive Main Image */}
          <div className="product-image-center">
            <div className="image-shadow"></div>
            <img 
              src="/images/expresso.png" 
              alt="Espresso Coffee Machine C10-2" 
              className="main-img" 
            />
          </div>

          {/* RIGHT: Secondary Product */}
          <div className="product-info-right">
            <div className="secondary-img-wrapper">
              <img 
                src="/images/matcha.png" 
                alt="Espresso Coffee Machine C20-3" 
                className="secondary-img" 
              />
            </div>
            <h3 className="secondary-title">The Best Exortic Coffee Beans</h3>
            <p className="secondary-price">Rs. 859.99</p>
          </div>

        </div>
      </main>

      {/* BOTTOM CONTROLS */}
      <footer className="crave-footer">
        {/* Center thin line indicator */}
        <div className="bottom-indicator-line"></div>
        
        {/* Right pagination */}
        <div className="pagination-controls">
          <span className="page-num">( 2 / 7 )</span>
          <button className="arrow-btn" aria-label="Previous">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="arrow-btn" aria-label="Next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </footer>
    </div>
  );
}