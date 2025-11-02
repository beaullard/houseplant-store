import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

// Landing page with background image and company info
const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>GreenThumb Plants</h1>
          <p>Bring nature indoors with our curated collection of beautiful houseplants. 
             From low-light tolerant varieties to statement pieces for bright spaces, 
             we have the perfect plant for every home and skill level.</p>
          <Link to="/products" className="cta-button">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
