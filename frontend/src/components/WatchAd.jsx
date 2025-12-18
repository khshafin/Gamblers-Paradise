import React, { useState, useEffect, useRef } from "react";
import { playSound } from '../utils/SoundManager';
import { useNavigate } from "react-router-dom";
import "./WatchAd.css";

import ad10 from "../assets/ad10.mp4";
import ad30 from "../assets/ad30.mp4";
import ad60 from "../assets/ad60.mp4"; // still using your file

const WatchAd = () => {
  const [balance, setBalance] = useState(0);
  const [videoSrc, setVideoSrc] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [adDuration, setAdDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  // Fetch balance
  const fetchBalance = async () => {
    try {
      const res = await fetch(
        "http://localhost:8000/api/balance.php",
        { method: "POST", credentials: "include" }
      );
      const data = await res.json();
      if (data.ok) setBalance(data.balance);
    } catch (err) {
      console.error("Balance fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  // Start ad playback
  const handleWatchAd = (duration) => {
    const sources = { 10: ad10, 30: ad30, 60: ad60 };
    setVideoSrc(sources[duration]);
    setAdDuration(duration);
    setTimeLeft(duration);
    setIsPlaying(true);
  };

  // Timer countdown
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, timeLeft]);

  // When video finishes
  const handleVideoEnd = async () => {
    setIsPlaying(false);

    const rewards = { 10: 10, 30: 50, 60: 100 };
    const reward = rewards[adDuration] || 0;

    // Send POST to WatchAd.php (no response expected)
    try {
      await fetch(
        "http://localhost:8000/api/WatchAd.php",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: `duration=${adDuration}&reward=${reward}`,
        }
      );
    } catch (err) {
      console.error("WatchAd.php request failed:", err);
    }

    // Update balance locally
    setBalance((prev) => prev + reward);

    setVideoSrc(null);
  };

  // Prevent skipping
  const handleTimeUpdate = () => {
    if (!videoRef.current || !isPlaying) return;

    const current = videoRef.current.currentTime;
    const allowedTime = adDuration - timeLeft;

    if (timeLeft > 0 && current > allowedTime) {
      videoRef.current.currentTime = allowedTime;
    }
  };

  return (
    <div className="wa-screen">
      <div className="wa-side">
        <h1 className="wa-brand">
          GAMBLERS<br />PARADISE
        </h1>
        <div className="wa-logo">🎥</div>
        <div className="wa-balance">
          <div className="wa-balance-label">BALANCE</div>
          <div className="wa-balance-value">${balance}</div>
        </div>
      </div>

      <div className="wa-main">
        <div className="wa-container">
          <h2 className="wa-title">WATCH ADS • EARN REWARDS</h2>

          {!isPlaying ? (
            <div className="wa-buttons">

              <button onClick={() => { playSound('buttonClick'); handleWatchAd(10); }} className="wa-btn short">
                10 sec (+10)
              </button>
              <button onClick={() => { playSound('buttonClick'); handleWatchAd(30); }} className="wa-btn medium">
                30 sec (+50)
              </button>
              <button onClick={() => { playSound('buttonClick'); handleWatchAd(60); }} className="wa-btn long">
                60 sec (+100)
              </button>
            </div>
          ) : (
            <div className="wa-video-box">
              <video
                ref={videoRef}
                src={videoSrc}
                autoPlay
                onEnded={handleVideoEnd}
                onTimeUpdate={handleTimeUpdate}
                disablePictureInPicture
                controls={false}
                className="wa-video-player"
              />
              <div className="wa-timer">⏳ Watching Ad... {timeLeft}s left</div>
            </div>
          )}

        <button
          className="wa-back"
          onClick={() => { playSound('buttonClick'); navigate("/UserProfile"); }}
        >
          ← Back
        </button>
        </div>
      </div>
    </div>
  );
};

export default WatchAd;
