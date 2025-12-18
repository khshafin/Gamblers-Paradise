import React from "react";
import { useNavigate } from "react-router-dom";
import "./Homepage.css";
import { playSound } from './utils/SoundManager';
// import { useAudio } from './contexts/AudioContext';

const Homepage = () => {
  const navigate = useNavigate();


  return (
    <div className="homepage">
      <div className="homepage-wrapper">
        {/* Left Section */}
        <div className="left-section">
          <h1 className="title-left">GAMBLERS</h1>
          <h1 className="title-right">PARADISE</h1>
          <div className="homepage-logo">♠♥♦♣</div>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <div className="content">
            <h2 className="welcome">Welcome to</h2>
            <h1 className="main-title">Gamblers Paradise</h1>
            <div className="button-container">
              <button className="btn login-btn" onClick={() => { playSound('buttonClick'); navigate("/login"); }}>
                Login
              </button>
              <button className="btn register-btn" onClick={() => { playSound('buttonClick'); navigate("/register"); }}>
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;