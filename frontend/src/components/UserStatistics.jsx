import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { playSound } from '../utils/SoundManager';

const API_URL = 'http://localhost:8000/api/statistics.php';

export default function UserStatistics() {
  const [username, setUsername] = useState("Guest");
  const [lifetimeWinnings, setLifetimeWinnings] = useState(0);
  const [lifetimeLoss, setLifetimeLoss] = useState(0);
  const [gamesPlayed, setGamesPlayed] = useState(0);
  const [favoriteGame, setFavoriteGame] = useState("None");
  const [biggestWin, setBiggestWin] = useState(0);
  const [biggestLoss, setBiggestLoss] = useState(0);
  const [loading, setLoading] = useState(true);
  const [animatedValues, setAnimatedValues] = useState({
    winnings: 0,
    loss: 0,
    games: 0,
    bigWin: 0,
    bigLoss: 0
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(API_URL, { 
          method: "GET",
          credentials: "include"
        });
        
        if (!res.ok) {
          console.warn("Failed to fetch statistics");
          setLoading(false);
          return;
        }

        const data = await res.json();

        if (data.ok) {
          setUsername(data.username || "Guest");
          setLifetimeWinnings(data.lifeWin || 0);
          setLifetimeLoss(data.lifeLoss || 0);
          setGamesPlayed(data.gamesPlayed || 0);
          setFavoriteGame(data["Favourite Game"] || "None");
          setBiggestWin(data.biggestWin || 0);
          setBiggestLoss(data.biggestLoss || 0);
        } else {
          console.warn("Statistics not found:", data.message);
        }
      } catch (err) {
        console.error("Failed to fetch statistics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Counter animation effect
  useEffect(() => {
    if (!loading) {
      const duration = 1500;
      const steps = 60;
      const interval = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setAnimatedValues({
          winnings: Math.floor(lifetimeWinnings * progress),
          loss: Math.floor(lifetimeLoss * progress),
          games: Math.floor(gamesPlayed * progress),
          bigWin: Math.floor(biggestWin * progress),
          bigLoss: Math.floor(biggestLoss * progress)
        });

        if (step >= steps) {
          clearInterval(timer);
          setAnimatedValues({
            winnings: lifetimeWinnings,
            loss: lifetimeLoss,
            games: gamesPlayed,
            bigWin: biggestWin,
            bigLoss: biggestLoss
          });
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [loading, lifetimeWinnings, lifetimeLoss, gamesPlayed, biggestWin, biggestLoss]);

  const netProfit = lifetimeWinnings - lifetimeLoss;
  const winRate = gamesPlayed > 0 ? ((lifetimeWinnings / (lifetimeWinnings + lifetimeLoss)) * 100).toFixed(1) : 0;

  if (loading) {
    return (
      <div className="st-screen">
        <style>{statsCSS}</style>
        <div className="st-loader">
          <div className="st-spinner"></div>
          <div className="st-loader-text">Loading Your Epic Stats...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="st-screen">
      <style>{statsCSS}</style>
      
      {/* Animated Background */}
      <div className="st-bg-animation">
        <div className="st-orb st-orb-1"></div>
        <div className="st-orb st-orb-2"></div>
        <div className="st-orb st-orb-3"></div>
        <div className="st-orb st-orb-4"></div>
      </div>

      {/* Particles */}
      <div className="st-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="st-particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }}></div>
        ))}
      </div>

      {/* Header */}
      <div className="st-header">
        <div className="st-header-bg"></div>
        <div className="st-header-content">
          <button className="st-back-btn" onClick={() => { playSound('buttonClick'); navigate("/UserProfile"); }}>
            <span className="st-back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="st-title-group">
            <div className="st-icon-wrapper">
              <div className="st-icon-ring"></div>
              <div className="st-icon">📊</div>
            </div>
            <h1 className="st-title">PERFORMANCE DASHBOARD</h1>
            <p className="st-subtitle">Your Gaming Journey Unveiled</p>
          </div>
          <div className="st-user-badge">
            <div className="st-user-avatar">👤</div>
            <div className="st-user-info">
              <div className="st-user-label">Player</div>
              <div className="st-user-name">{username}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="st-main">
        <div className="st-container">
          
          {/* Hero Stats */}
          <div className="st-hero-stats">
            <div className="st-hero-card st-profit">
              <div className="st-hero-bg"></div>
              <div className="st-hero-content">
                <div className="st-hero-icon">💰</div>
                <div className="st-hero-label">Net Profit/Loss</div>
                <div className={`st-hero-value ${netProfit >= 0 ? 'st-positive' : 'st-negative'}`}>
                  {netProfit >= 0 ? '+' : ''}${netProfit.toLocaleString()}
                </div>
                <div className="st-hero-badge">
                  {netProfit >= 0 ? '📈 Winning' : '📉 Recovering'}
                </div>
              </div>
            </div>

            <div className="st-hero-card st-winrate">
              <div className="st-hero-bg"></div>
              <div className="st-hero-content">
                <div className="st-hero-icon">🎯</div>
                <div className="st-hero-label">Win Rate</div>
                <div className="st-hero-value st-accent">{winRate}%</div>
                <div className="st-hero-progress">
                  <div className="st-progress-bar" style={{ width: `${winRate}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Primary Stats Grid */}
          <div className="st-section-title">
            <span className="st-section-icon">🏆</span>
            <span>Your Achievements</span>
          </div>
          <div className="st-stats-grid">
            <div className="st-stat-card st-card-1">
              <div className="st-card-glow"></div>
              <div className="st-card-inner">
                <div className="st-card-header">
                  <div className="st-card-icon">💸</div>
                  <div className="st-card-badge">Total</div>
                </div>
                <div className="st-card-label">Lifetime Winnings</div>
                <div className="st-card-value st-value-green">
                  ${animatedValues.winnings.toLocaleString()}
                </div>
                <div className="st-card-footer">
                  <div className="st-card-trend st-trend-up">↗ All Time High</div>
                </div>
              </div>
            </div>

            <div className="st-stat-card st-card-2">
              <div className="st-card-glow"></div>
              <div className="st-card-inner">
                <div className="st-card-header">
                  <div className="st-card-icon">💔</div>
                  <div className="st-card-badge">Total</div>
                </div>
                <div className="st-card-label">Lifetime Losses</div>
                <div className="st-card-value st-value-red">
                  ${animatedValues.loss.toLocaleString()}
                </div>
                <div className="st-card-footer">
                  <div className="st-card-trend st-trend-down">Learning Curve</div>
                </div>
              </div>
            </div>

            <div className="st-stat-card st-card-3">
              <div className="st-card-glow"></div>
              <div className="st-card-inner">
                <div className="st-card-header">
                  <div className="st-card-icon">🎲</div>
                  <div className="st-card-badge">Count</div>
                </div>
                <div className="st-card-label">Games Played</div>
                <div className="st-card-value st-value-blue" data-testid="gamesPlayed">
                  {animatedValues.games.toLocaleString()}
                </div>
                <div className="st-card-footer">
                  <div className="st-card-trend">Experience Points</div>
                </div>
              </div>
            </div>

            <div className="st-stat-card st-card-4">
              <div className="st-card-glow"></div>
              <div className="st-card-inner">
                <div className="st-card-header">
                  <div className="st-card-icon">⭐</div>
                  <div className="st-card-badge">Preference</div>
                </div>
                <div className="st-card-label">Favorite Game</div>
                <div className="st-card-value st-value-purple" data-testid="favoriteGame">
                  {favoriteGame}
                </div>
                <div className="st-card-footer">
                  <div className="st-card-trend">Most Played</div>
                </div>
              </div>
            </div>
          </div>

          {/* Record Breakers */}
          <div className="st-section-title">
            <span className="st-section-icon">🔥</span>
            <span>Record Breakers</span>
          </div>
          <div className="st-records-grid">
            <div className="st-record-card st-record-win">
              <div className="st-record-bg"></div>
              <div className="st-record-content">
                <div className="st-record-icon-wrapper">
                  <div className="st-record-icon">🏅</div>
                  <div className="st-record-ring"></div>
                </div>
                <div className="st-record-label">Biggest Win</div>
                <div className="st-record-value st-win-glow">
                  ${animatedValues.bigWin.toLocaleString()}
                </div>
                <div className="st-record-subtitle">Your Greatest Victory</div>
              </div>
            </div>

            <div className="st-record-card st-record-loss">
              <div className="st-record-bg"></div>
              <div className="st-record-content">
                <div className="st-record-icon-wrapper">
                  <div className="st-record-icon">⚡</div>
                  <div className="st-record-ring"></div>
                </div>
                <div className="st-record-label">Biggest Loss</div>
                <div className="st-record-value st-loss-glow">
                  ${animatedValues.bigLoss.toLocaleString()}
                </div>
                <div className="st-record-subtitle">The One That Got Away</div>
              </div>
            </div>
          </div>

          {/* Motivational Footer */}
          <div className="st-motivational">
            <div className="st-motivational-bg"></div>
            <div className="st-motivational-content">
              <div className="st-quote-icon">💬</div>
              <div className="st-quote-text">
                {netProfit >= 0 
                  ? "Fortune favors the bold! Keep riding your winning streak! 🚀"
                  : "Every loss is a lesson. Your comeback story starts now! 💪"
                }
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const statsCSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  height: 100%;
  overflow: auto;
}

@keyframes st-orb-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(30px, -30px) scale(1.1); }
  50% { transform: translate(-20px, 20px) scale(0.9); }
  75% { transform: translate(40px, 10px) scale(1.05); }
}

@keyframes st-particle-rise {
  0% {
    opacity: 0;
    transform: translateY(0) scale(0);
  }
  50% {
    opacity: 0.8;
  }
  100% {
    opacity: 0;
    transform: translateY(-100vh) scale(1);
  }
}

@keyframes st-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes st-pulse-ring {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(1.3);
    opacity: 0;
  }
}

@keyframes st-slide-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes st-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes st-glow-pulse {
  0%, 100% {
    box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(139, 92, 246, 0.8);
  }
}

@keyframes st-shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes st-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.st-screen {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #050812;
  font-family: "Inter", "Work Sans", system-ui, -apple-system, sans-serif;
  color: #fff;
  position: relative;
  overflow: hidden;
}

/* Background Animation */
.st-bg-animation {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.st-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.25;
  animation: st-orb-float 25s ease-in-out infinite;
}

.st-orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #8b5cf6, transparent);
  top: -10%;
  left: -10%;
  animation-delay: 0s;
}

.st-orb-2 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, #06b6d4, transparent);
  top: 40%;
  right: -15%;
  animation-delay: 8s;
}

.st-orb-3 {
  width: 450px;
  height: 450px;
  background: radial-gradient(circle, #ec4899, transparent);
  bottom: -10%;
  left: 20%;
  animation-delay: 16s;
}

.st-orb-4 {
  width: 550px;
  height: 550px;
  background: radial-gradient(circle, #10b981, transparent);
  top: 20%;
  left: 40%;
  animation-delay: 12s;
}

/* Particles */
.st-particles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.st-particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(139, 92, 246, 0.6);
  border-radius: 50%;
  animation: st-particle-rise linear infinite;
  bottom: -10px;
}

/* Loader */
.st-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 24px;
}

.st-spinner {
  width: 80px;
  height: 80px;
  border: 6px solid rgba(139, 92, 246, 0.2);
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: st-spin 1s linear infinite;
}

.st-loader-text {
  font-size: 20px;
  font-weight: 700;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Header */
.st-header {
  position: relative;
  padding: 18px 24px;
  animation: st-slide-up 0.6s ease;
  z-index: 10;
  flex-shrink: 0;
}

.st-header-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, transparent 100%);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
}

.st-header-content {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 24px;
}

.st-back-btn {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #fff;
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.st-back-icon {
  font-size: 18px;
  transition: transform 0.3s;
}

.st-back-btn:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateX(-4px);
}

.st-back-btn:hover .st-back-icon {
  transform: translateX(-4px);
}

.st-title-group {
  text-align: center;
}

.st-icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
}

.st-icon {
  font-size: 48px;
  filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.8));
  animation: st-bounce 2s ease-in-out infinite;
}

.st-icon-ring {
  position: absolute;
  inset: -10px;
  border: 3px solid rgba(139, 92, 246, 0.5);
  border-radius: 50%;
  animation: st-pulse-ring 2s ease-out infinite;
}

.st-title {
  font-size: 42px;
  font-weight: 900;
  background: linear-gradient(135deg, #fff 0%, #8b5cf6 50%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 2px;
  margin-bottom: 8px;
}

.st-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.st-user-badge {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.st-user-avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.st-user-info {
  text-align: left;
}

.st-user-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

.st-user-name {
  font-size: 16px;
  font-weight: 700;
  color: #fff;
}

/* Main Content */
.st-main {
  flex: 1;
  position: relative;
  z-index: 2;
  padding: 20px 16px 40px;
  animation: st-fade-in 0.8s ease;
  overflow-y: auto;
}

.st-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Hero Stats */
.st-hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 12px;
  margin-bottom: 14px;
  animation: st-slide-up 0.6s ease 0.2s both;
}

.st-hero-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 140px;
  cursor: pointer;
  transition: all 0.4s;
}

.st-hero-card:hover {
  transform: translateY(-8px) scale(1.02);
}

.st-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(99, 102, 241, 0.15));
  backdrop-filter: blur(10px);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  transition: all 0.4s;
}

.st-hero-card:hover .st-hero-bg {
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 20px 60px rgba(139, 92, 246, 0.4);
}

.st-hero-content {
  position: relative;
  padding: 18px;
  text-align: center;
}

.st-hero-icon {
  font-size: 36px;
  margin-bottom: 10px;
  filter: drop-shadow(0 4px 20px rgba(139, 92, 246, 0.6));
}

.st-hero-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
  margin-bottom: 8px;
}

.st-hero-value {
  font-size: 34px;
  font-weight: 900;
  margin-bottom: 10px;
  letter-spacing: 1px;
}

.st-positive {
  color: #10b981;
  text-shadow: 0 0 30px rgba(16, 185, 129, 0.6);
}

.st-negative {
  color: #ef4444;
  text-shadow: 0 0 30px rgba(239, 68, 68, 0.6);
}

.st-accent {
  color: #06b6d4;
  text-shadow: 0 0 30px rgba(6, 182, 212, 0.6);
}

.st-hero-badge {
  display: inline-block;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.4);
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.st-hero-progress {
  margin-top: 16px;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.st-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #06b6d4, #8b5cf6);
  border-radius: 4px;
  transition: width 1.5s ease;
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.8);
}

/* Section Title */
.st-section-title {
  font-size: 20px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  letter-spacing: 1.5px;
  animation: st-slide-up 0.6s ease 0.3s both;
}

.st-section-icon {
  font-size: 24px;
  filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.6));
}

/* Stats Grid */
.st-stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
  margin-bottom: 14px;
  animation: st-slide-up 0.6s ease 0.4s both;
}

.st-stat-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.st-stat-card:hover {
  transform: translateY(-12px) scale(1.03);
}

.st-card-glow {
  position: absolute;
  inset: -3px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  opacity: 0;
  filter: blur(20px);
  transition: opacity 0.4s;
  z-index: 0;
}

.st-stat-card:hover .st-card-glow {
  opacity: 0.7;
}

.st-card-inner {
  position: relative;
  background: rgba(10, 14, 26, 0.9);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 18px;
  padding: 20px 18px;
  z-index: 1;
  transition: all 0.3s;
}

.st-stat-card:hover .st-card-inner {
  background: rgba(10, 14, 26, 0.7);
  border-color: rgba(139, 92, 246, 0.6);
}

.st-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.st-card-icon {
  font-size: 28px;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.6));
}

.st-card-badge {
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.4);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.st-card-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  margin-bottom: 8px;
}

.st-card-value {
  font-size: 28px;
  font-weight: 900;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.st-value-green {
  color: #10b981;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.5);
}

.st-value-red {
  color: #ef4444;
  text-shadow: 0 0 20px rgba(239, 68, 68, 0.5);
}

.st-value-blue {
  color: #06b6d4;
  text-shadow: 0 0 20px rgba(6, 182, 212, 0.5);
}

.st-value-purple {
  color: #8b5cf6;
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.st-card-footer {
  border-top: 1px solid rgba(139, 92, 246, 0.2);
  padding-top: 12px;
}

.st-card-trend {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
}

.st-trend-up {
  color: #10b981;
}

.st-trend-down {
  color: #ef4444;
}

/* Records Grid */
.st-records-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 18px;
  animation: st-slide-up 0.6s ease 0.5s both;
}

.st-record-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  min-height: 180px;
  cursor: pointer;
  transition: all 0.4s;
}

.st-record-card:hover {
  transform: translateY(-12px) scale(1.02);
}

.st-record-bg {
  position: absolute;
  inset: 0;
  backdrop-filter: blur(10px);
  border: 2px solid;
  border-radius: 24px;
  transition: all 0.4s;
}

.st-record-win .st-record-bg {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.15));
  border-color: rgba(16, 185, 129, 0.3);
}

.st-record-win:hover .st-record-bg {
  border-color: rgba(16, 185, 129, 0.6);
  box-shadow: 0 20px 60px rgba(16, 185, 129, 0.4);
}

.st-record-loss .st-record-bg {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.15));
  border-color: rgba(239, 68, 68, 0.3);
}

.st-record-loss:hover .st-record-bg {
  border-color: rgba(239, 68, 68, 0.6);
  box-shadow: 0 20px 60px rgba(239, 68, 68, 0.4);
}

.st-record-content {
  position: relative;
  padding: 24px;
  text-align: center;
}

.st-record-icon-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 8px;
}

.st-record-icon {
  font-size: 48px;
  filter: drop-shadow(0 8px 24px rgba(139, 92, 246, 0.8));
  position: relative;
  z-index: 2;
}

.st-record-ring {
  position: absolute;
  inset: -20px;
  border: 4px solid rgba(139, 92, 246, 0.4);
  border-radius: 50%;
  animation: st-pulse-ring 2s ease-out infinite;
}

.st-record-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 700;
  margin-bottom: 10px;
}

.st-record-value {
  font-size: 38px;
  font-weight: 900;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.st-win-glow {
  color: #10b981;
  text-shadow: 0 0 40px rgba(16, 185, 129, 0.8), 0 0 80px rgba(16, 185, 129, 0.4);
}

.st-loss-glow {
  color: #ef4444;
  text-shadow: 0 0 40px rgba(239, 68, 68, 0.8), 0 0 80px rgba(239, 68, 68, 0.4);
}

.st-record-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  font-style: italic;
  font-weight: 500;
}

/* Motivational Section */
.st-motivational {
  display: none;
}

.st-motivational-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2));
  backdrop-filter: blur(10px);
  border: 2px solid rgba(139, 92, 246, 0.4);
  border-radius: 24px;
}

.st-motivational-content {
  position: relative;
  padding: 40px 32px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.st-quote-icon {
  font-size: 48px;
  filter: drop-shadow(0 4px 20px rgba(139, 92, 246, 0.8));
}

.st-quote-text {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  line-height: 1.6;
  max-width: 800px;
  background: linear-gradient(135deg, #fff, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .st-header-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .st-back-btn {
    justify-self: start;
  }
  
  .st-user-badge {
    justify-self: end;
  }
}

@media (max-width: 768px) {
  .st-title {
    font-size: 32px;
  }
  
  .st-subtitle {
    font-size: 13px;
  }
  
  .st-hero-stats,
  .st-stats-grid,
  .st-records-grid {
    grid-template-columns: 1fr;
  }
  
  .st-hero-value {
    font-size: 40px;
  }
  
  .st-card-value {
    font-size: 32px;
  }
  
  .st-record-value {
    font-size: 44px;
  }
  
  .st-quote-text {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .st-header {
    padding: 20px 16px;
  }
  
  .st-title {
    font-size: 24px;
  }
  
  .st-icon {
    font-size: 36px;
  }
  
  .st-main {
    padding: 24px 16px 60px;
  }
  
  .st-hero-value {
    font-size: 32px;
  }
  
  .st-card-value {
    font-size: 28px;
  }
  
  .st-record-value {
    font-size: 36px;
  }
  
  .st-record-icon {
    font-size: 56px;
  }
  
  .st-section-title {
    font-size: 22px;
  }
  
  .st-quote-text {
    font-size: 18px;
  }
}
`;
