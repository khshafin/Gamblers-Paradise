import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { playSound } from '../utils/SoundManager';
import dicepng from '../assets/dice.png';
import pokerpng from '../assets/poker.png';
import roulettepng from '../assets/roulette.png';
import blackjackpng from '../assets/blackjack.png';
import slotspng from '../assets/slots.png';

export default function LandingPage() {
  const [message, setMessage] = useState('');
  const [balance, setBalance] = useState(0);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const fetchUserData = () => {
    fetch('http://localhost:8000/api/userProfile.php', {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          setBalance(data.balance);
          setUsername(data.username);
        }
      })
      .catch(() => console.error('Failed to load user data'));
  };

  useEffect(() => {
    // Fetch user balance and info immediately
    fetchUserData();
    
    // Refresh balance every 5 seconds to keep it in sync across games
    const interval = setInterval(fetchUserData, 5000);
    return () => clearInterval(interval);
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const games = [
    { name: 'Dice', img: dicepng, route: '/Dice' },
    { name: 'Poker', img: pokerpng, route: '/Poker' },
    { name: 'Roulette', img: roulettepng, route: '/Roulette' },
    { name: 'Blackjack', img: blackjackpng, route: '/BlackJ' },
    { name: 'Slots', img: slotspng, route: '/Slots' },
  ];

  return (
    <div className="lp-screen">
      <style>{landingPageCss}</style>
      
      {/* Header Navigation Bar */}
      <header className="lp-header">
        <div className="lp-header-brand">
          <div className="lp-logo">🎲</div>
          <div className="lp-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>GAME LOBBY</p>
          </div>
        </div>
        <div className="lp-header-stats">
          <div className="lp-stat-card">
            <div className="lp-stat-icon">💰</div>
            <div className="lp-stat-info">
              <div className="lp-stat-label">Balance</div>
              <div className="lp-stat-value">${balance === null ? "..." : balance.toLocaleString()}</div>
            </div>
          </div>
          <div className="lp-stat-card">
            <div className="lp-stat-icon">👤</div>
            <div className="lp-stat-info">
              <div className="lp-stat-label">Player</div>
              <div className="lp-stat-value">{username || 'Guest'}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <div className="lp-main">
        <div className="lp-container">
          {/* Page Title */}
          <div className="lp-page-header">
            <h2 className="lp-title">SELECT A GAME TO PLAY</h2>
          </div>

          {/* Games Grid */}
          <div className="lp-games-grid">
            {games.map((game) => (
              <button
                key={game.name}
                className="lp-game-card"
                onClick={() => { playSound('buttonClick'); navigate(game.route); }}
              >
                <div className="lp-card-shine"></div>
                <div className="lp-game-icon">
                  <img src={game.img} alt={game.name} />
                </div>
                <div className="lp-game-name">{game.name}</div>
              </button>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="lp-actions">
            <button
              className="lp-action-btn"
              onClick={() => { playSound('buttonClick'); navigate("/UserProfile"); }}
            >
              👤 User Profile
            </button>
            <button
              className="lp-action-btn secondary"
              onClick={() => { playSound('buttonClick'); navigate("/"); }}
            >
              🚪 Log Out
            </button>
          </div>
        </div>
      </div>

      {/* Message Display */}
      {message && <div className="lp-message">{message}</div>}
    </div>
  );
}

const landingPageCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }

.lp-screen {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #0b1324;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
}

/* Header - Same as Dice Game */
.lp-header {
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.3);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.lp-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.lp-header-brand:hover {
  transform: scale(1.05);
}

.lp-logo {
  font-size: 2.5rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.lp-brand-text h1 {
  font-size: 1.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  line-height: 1.2;
}

.lp-brand-text p {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  letter-spacing: 2px;
}

.lp-header-stats {
  display: flex;
  gap: 16px;
}

.lp-stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  padding: 12px 20px;
  backdrop-filter: blur(10px);
}

.lp-stat-icon {
  font-size: 1.5rem;
}

.lp-stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lp-stat-label {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.lp-stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
}

/* Main Area */
.lp-main {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
  overflow-y: auto;
}

.lp-container {
  width: 100%;
  max-width: 1200px;
}

.lp-page-header {
  text-align: center;
  margin-bottom: 40px;
}

.lp-title {
  font-size: 2.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  letter-spacing: 2px;
}

/* Games Grid */
.lp-games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
}

.lp-game-card {
  position: relative;
  background: rgba(139, 92, 246, 0.1);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 20px;
  padding: 32px 24px;
  cursor: pointer;
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  overflow: hidden;
  transform-style: preserve-3d;
  perspective: 1000px;
}

.lp-game-card:hover {
  transform: translateY(-8px) rotateY(10deg);
  border-color: rgba(139, 92, 246, 0.8);
  box-shadow: 
    0 12px 40px rgba(139, 92, 246, 0.4),
    0 0 60px rgba(139, 92, 246, 0.3);
  background: rgba(139, 92, 246, 0.2);
}

.lp-card-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, 
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.6s;
  z-index: 10;
}

.lp-game-card:hover .lp-card-shine {
  left: 100%;
}

.lp-game-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-style: preserve-3d;
}

.lp-game-card:hover .lp-game-icon {
  transform: rotateY(360deg) scale(1.15);
}

.lp-game-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.4));
  transition: filter 0.3s;
}

.lp-game-card:hover .lp-game-icon img {
  filter: drop-shadow(0 8px 24px rgba(139, 92, 246, 0.8));
}

.lp-game-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Actions */
.lp-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.lp-action-btn {
  padding: 14px 32px;
  font-size: 1rem;
  font-weight: 700;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 16px rgba(139, 92, 246, 0.3);
}

.lp-action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.5);
}

.lp-action-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.lp-action-btn.secondary:hover {
  background: rgba(255, 255, 255, 0.15);
}

/* Message */
.lp-message {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: rgba(139, 92, 246, 0.95);
  color: white;
  padding: 16px 24px;
  border-radius: 12px;
  font-weight: 600;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  z-index: 1000;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .lp-header {
    flex-direction: column;
    gap: 12px;
  }

  .lp-header-stats {
    flex-direction: column;
    width: 100%;
  }

  .lp-stat-card {
    width: 100%;
    justify-content: center;
  }

  .lp-title {
    font-size: 1.8rem;
  }

  .lp-games-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 16px;
  }

  .lp-game-icon {
    width: 80px;
    height: 80px;
  }

  .lp-game-name {
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .lp-logo {
    font-size: 2rem;
  }

  .lp-brand-text h1 {
    font-size: 1.2rem;
  }

  .lp-title {
    font-size: 1.5rem;
  }

  .lp-games-grid {
    grid-template-columns: 1fr;
  }
}
`;
