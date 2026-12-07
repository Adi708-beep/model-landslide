import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="premium-footer">
      {/* The Background Image Layer */}
      <div className="footer-bg-beans"></div>

      {/* Main Footer Content */}
      <div className="footer-content">
        
        {/* Top Section: Massive CTA */}
        <div className="footer-top">
          <h2 className="footer-massive-title">
            Let's Get<br />
            <span className="outline-text">Brewing</span>
          </h2>
          
          <div className="newsletter-box">
            <p className="newsletter-text">Join our newsletter for exclusive drops and brewing secrets.</p>
            <div className="input-group">
              <input type="email" placeholder="Enter your email" className="footer-input" />
              <button className="footer-submit-btn">
                <span className="slashes">//</span>
                <span>SUBSCRIBE</span>
              </button>
            </div>
          </div>
        </div>

        {/* Middle Section: Links Grid */}
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <h3 className="footer-brand">CaféCrave</h3>
            <p className="brand-desc">
              Crafting extraordinary coffee experiences from our high-altitude 
              farms directly to your cup.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="col-title">Explore</h4>
            <ul className="footer-links">
              <li><a href="#">Shop All</a></li>
              <li><a href="#">Subscriptions</a></li>
              <li><a href="#">Brewing Guides</a></li>
              <li><a href="#">Our Story</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="col-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Track Order</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="col-title">Social</h4>
            <ul className="footer-links">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Pinterest</a></li>
              <li><a href="#">TikTok</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright & Legal */}
        <div className="footer-bottom">
          <p className="copyright">© 2024 CaféCrave. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <span className="slash">/</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        
      </div>
    </footer>
  );
}