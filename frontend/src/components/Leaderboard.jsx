import { useState, useEffect } from 'react';
import { playSound } from '../utils/SoundManager';
import { useNavigate } from 'react-router-dom';

export default function Leaderboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('balance');
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  const [userBalance, setUserBalance] = useState(0);

  useEffect(() => {
    // Fetch current user info
    fetch('http://localhost:8000/api/userProfile.php', {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          setCurrentUser(data.username);
          setUserBalance(data.balance);
        }
      })
      .catch(() => console.error('Failed to load user data'));
  }, []);

  useEffect(() => {
    fetchLeaderboard(activeTab);
  }, [activeTab]);

  const fetchLeaderboard = async (type) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8000/api/leaderboard.php?type=${type}`,
        { credentials: 'include' }
      );
      const data = await response.json();
      
      if (data.ok) {
        setLeaderboard(data.leaderboard);
      } else {
        showMessage('Failed to load leaderboard');
      }
    } catch (err) {
      showMessage('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const getValueKey = (type) => {
    switch (type) {
      case 'balance': return 'balance';
      case 'wins': return 'lifeWin';
      case 'games': return 'totalGames';
      case 'bigwin': return 'biggestWin';
      default: return 'balance';
    }
  };

  const getTabLabel = (type) => {
    switch (type) {
      case 'balance': return 'Balance';
      case 'wins': return 'Lifetime Wins';
      case 'games': return 'Games Played';
      case 'bigwin': return 'Biggest Win';
      default: return 'Balance';
    }
  };

  const formatValue = (value, type) => {
    // Handle undefined or null values
    if (value === undefined || value === null) {
      return type === 'games' ? '0' : '$0';
    }
    
    if (type === 'games') {
      return value;
    }
    return `$${value.toLocaleString()}`;
  };

  const getMedalEmoji = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '🏅';
  };

  return (
    <div className="lb-screen">
      <style>{leaderboardCss}</style>
      
      {/* Header Navigation Bar */}
      <header className="lb-header-nav">
        <div className="lb-header-brand" onClick={() => navigate("/LandingPage")}>
          <div className="lb-logo">🎲</div>
          <div className="lb-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>LEADERBOARD</p>
          </div>
        </div>
        <div className="lb-header-stats">
          <div className="lb-stat-card">
            <div className="lb-stat-icon">💰</div>
            <div className="lb-stat-info">
              <div className="lb-stat-label">Balance</div>
              <div className="lb-stat-value">${userBalance === null ? "..." : userBalance.toLocaleString()}</div>
            </div>
          </div>
          <div className="lb-stat-card">
            <div className="lb-stat-icon">👤</div>
            <div className="lb-stat-info">
              <div className="lb-stat-label">Player</div>
              <div className="lb-stat-value">{currentUser || 'Guest'}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Leaderboard Area */}
      <div className="lb-main">
        <div className="lb-container">
          {/* Header */}
          <div className="lb-header">
            <h2 className="lb-title">🏆 LEADERBOARD</h2>
            <p className="lb-subtitle">Top 10 Players</p>
          </div>

          {/* Tab Navigation */}
          <div className="lb-tabs">
            <button
              className={`lb-tab ${activeTab === 'balance' ? 'active' : ''}`}
              onClick={() => { playSound('buttonClick'); setActiveTab('balance'); }}
            >
              <span className="lb-tab-icon">💰</span>
              <span className="lb-tab-text">Balance</span>
            </button>
            <button
              className={`lb-tab ${activeTab === 'wins' ? 'active' : ''}`}
              onClick={() => { playSound('buttonClick'); setActiveTab('wins'); }}
            >
              <span className="lb-tab-icon">🎯</span>
              <span className="lb-tab-text">Wins</span>
            </button>
            <button
              className={`lb-tab ${activeTab === 'games' ? 'active' : ''}`}
              onClick={() => { playSound('buttonClick'); setActiveTab('games'); }}
            >
              <span className="lb-tab-icon">🎮</span>
              <span className="lb-tab-text">Games</span>
            </button>
            <button
              className={`lb-tab ${activeTab === 'bigwin' ? 'active' : ''}`}
              onClick={() => { playSound('buttonClick'); setActiveTab('bigwin'); }}
            >
              <span className="lb-tab-icon">⭐</span>
              <span className="lb-tab-text">Big Win</span>
            </button>
          </div>

          {/* Leaderboard Content */}
          <div className="lb-content">
            {loading ? (
              <div className="lb-loading">
                <div className="lb-spinner"></div>
                <div>Loading leaderboard...</div>
              </div>
            ) : leaderboard.length === 0 ? (
              <div className="lb-empty">
                <div className="lb-empty-icon">🎲</div>
                <div>No players yet. Be the first!</div>
              </div>
            ) : (
              <div className="lb-list">
                {leaderboard.map((player) => (
                  <div
                    key={player.rank}
                    className={`lb-item ${player.username === currentUser ? 'highlight' : ''} ${player.rank <= 3 ? 'podium' : ''}`}
                  >
                    <div className="lb-rank">
                      <span className="lb-rank-medal">{getMedalEmoji(player.rank)}</span>
                      <span className="lb-rank-number">#{player.rank}</span>
                    </div>
                    <div className="lb-username">
                      {player.username}
                      {player.username === currentUser && (
                        <span className="lb-you-badge">YOU</span>
                      )}
                    </div>
                    <div className="lb-value">
                      {formatValue(player[getValueKey(activeTab)], activeTab)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Back Button */}
          <button
            className="lb-back"
            onClick={() => { playSound('buttonClick'); navigate('/LandingPage'); }}
          >
            ← Back to Games
          </button>
        </div>
      </div>

      {/* Message Display */}
      {message && <div className="lb-message">{message}</div>}
    </div>
  );
}

const leaderboardCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }

.lb-screen {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  height: 100vh;
  background: #0b1324;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
  overflow: hidden;
}

/* Header - Same as Landing Page */
.lb-header-nav {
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

.lb-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.lb-header-brand:hover {
  transform: scale(1.05);
}

.lb-logo {
  font-size: 2.5rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.lb-brand-text h1 {
  font-size: 1.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  line-height: 1.2;
}

.lb-brand-text p {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  letter-spacing: 2px;
}

.lb-header-stats {
  display: flex;
  gap: 16px;
}

.lb-stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  padding: 12px 20px;
  backdrop-filter: blur(10px);
}

.lb-stat-icon {
  font-size: 1.5rem;
}

.lb-stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lb-stat-label {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.lb-stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
}

/* Main Area */
.lb-main {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
}

.lb-container {
  max-width: 1000px;
  margin: 0 auto;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.lb-header {
  text-align: center;
  margin-bottom: 20px;
}

.lb-title {
  color: #fff;
  font-weight: 900;
  letter-spacing: 2px;
  font-size: 32px;
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
  margin-bottom: 8px;
}

.lb-subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
  font-weight: 600;
}

/* Tabs */
.lb-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 30px;
}

.lb-tab {
  padding: 12px 16px;
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.15);
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.lb-tab-icon {
  font-size: 20px;
}

.lb-tab-text {
  font-size: 13px;
}

.lb-tab:hover {
  background: rgba(139, 92, 246, 0.25);
  border-color: rgba(139, 92, 246, 0.5);
  transform: translateY(-2px);
}

.lb-tab.active {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border-color: #8b5cf6;
  color: #fff;
  box-shadow: 0 4px 16px rgba(139, 92, 246, 0.5);
}

/* Content */
.lb-content {
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 20px;
  min-height: 400px;
  max-height: 600px;
  overflow-y: auto;
  margin-bottom: 20px;
  /* Custom scrollbar */
  scrollbar-width: thin;
  scrollbar-color: rgba(139, 92, 246, 0.5) rgba(255, 255, 255, 0.1);
}

.lb-content::-webkit-scrollbar {
  width: 8px;
}

.lb-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.lb-content::-webkit-scrollbar-thumb {
  background: rgba(139, 92, 246, 0.5);
  border-radius: 4px;
}

.lb-content::-webkit-scrollbar-thumb:hover {
  background: rgba(139, 92, 246, 0.7);
}

/* Loading */
.lb-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
}

.lb-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Empty State */
.lb-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 18px;
}

.lb-empty-icon {
  font-size: 64px;
  opacity: 0.5;
}

/* Leaderboard List */
.lb-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lb-item {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 16px;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px 20px;
  transition: all 0.3s;
}

.lb-item:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(139, 92, 246, 0.3);
  transform: translateX(4px);
}

.lb-item.podium {
  border-color: rgba(255, 193, 7, 0.4);
  background: rgba(255, 193, 7, 0.08);
}

.lb-item.highlight {
  border-color: rgba(74, 222, 128, 0.5);
  background: rgba(74, 222, 128, 0.1);
  box-shadow: 0 0 20px rgba(74, 222, 128, 0.2);
}

.lb-rank {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lb-rank-medal {
  font-size: 28px;
}

.lb-rank-number {
  font-size: 20px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.9);
}

.lb-username {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.lb-you-badge {
  background: #4ade80;
  color: #000;
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 1px;
}

.lb-value {
  font-size: 24px;
  font-weight: 900;
  color: #ffc107;
  text-align: right;
  white-space: nowrap;
}

/* Back Button */
.lb-back {
  display: block;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.85);
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 800;
  font-size: 16px;
  padding: 12px 24px;
  transition: all 0.2s;
}

.lb-back:hover {
  color: #fff;
  transform: translateX(-4px);
}

/* Message Popup */
.lb-message {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90%;
  text-align: center;
}

/* Tablet (768px - 1024px) */
@media (max-width: 1024px) {
  .lb-title {
    font-size: 32px;
  }
  
  .lb-tabs {
    gap: 10px;
  }
  
  .lb-tab {
    padding: 10px 12px;
  }
  
  .lb-item {
    grid-template-columns: 70px 1fr auto;
    gap: 14px;
  }
}

/* Mobile Landscape & Tablet Portrait (max-width: 768px) */
@media (max-width: 768px) {
  .lb-screen {
    flex-direction: column;
    height: auto;
    min-height: 100vh;
  }
  
  .lb-header-nav {
    flex-direction: column;
    padding: 16px 20px;
    gap: 12px;
  }
  
  .lb-header-brand {
    width: 100%;
    justify-content: center;
  }
  
  .lb-brand-text h1 {
    font-size: 1.2rem;
  }
  
  .lb-brand-text p {
    font-size: 0.65rem;
  }
  
  .lb-logo {
    font-size: 2rem;
  }
  
  .lb-header-stats {
    width: 100%;
    flex-direction: column;
    gap: 8px;
  }
  
  .lb-stat-card {
    width: 100%;
    justify-content: center;
  }
  
  .lb-main {
    padding: 16px;
    height: auto;
    overflow-y: visible;
  }
  
  .lb-container {
    padding: 20px;
  }
  
  .lb-title {
    font-size: 28px;
  }
  
  .lb-subtitle {
    font-size: 16px;
  }
  
  .lb-tabs {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  
  .lb-tab {
    padding: 12px 10px;
  }
  
  .lb-tab-icon {
    font-size: 22px;
  }
  
  .lb-tab-text {
    font-size: 12px;
  }
  
  .lb-content {
    max-height: 500px;
  }
  
  .lb-item {
    grid-template-columns: 60px 1fr auto;
    gap: 12px;
    padding: 14px 16px;
  }
  
  .lb-rank-medal {
    font-size: 24px;
  }
  
  .lb-rank-number {
    font-size: 16px;
  }
  
  .lb-username {
    font-size: 16px;
  }
  
  .lb-value {
    font-size: 18px;
  }
  
  .lb-you-badge {
    font-size: 10px;
    padding: 3px 8px;
  }
}

/* Mobile Portrait (max-width: 480px) */
@media (max-width: 480px) {
  .lb-header-nav {
    padding: 12px 16px;
  }
  
  .lb-brand-text h1 {
    font-size: 1rem;
  }
  
  .lb-brand-text p {
    font-size: 0.6rem;
  }
  
  .lb-logo {
    font-size: 1.8rem;
  }
  
  .lb-stat-card {
    padding: 10px 16px;
  }
  
  .lb-stat-icon {
    font-size: 1.2rem;
  }
  
  .lb-stat-label {
    font-size: 0.65rem;
  }
  
  .lb-stat-value {
    font-size: 0.95rem;
  }
  
  .lb-main {
    padding: 12px;
  }
  
  .lb-container {
    padding: 16px;
  }
  
  .lb-header {
    margin-bottom: 20px;
  }
  
  .lb-title {
    font-size: 24px;
  }
  
  .lb-subtitle {
    font-size: 14px;
  }
  
  .lb-tabs {
    gap: 8px;
  }
  
  .lb-tab {
    padding: 10px 8px;
  }
  
  .lb-tab-icon {
    font-size: 20px;
  }
  
  .lb-tab-text {
    font-size: 11px;
  }
  
  .lb-content {
    padding: 16px;
    max-height: 400px;
  }
  
  .lb-item {
    grid-template-columns: 50px 1fr;
    grid-template-rows: auto auto;
    gap: 8px;
    padding: 12px 14px;
  }
  
  .lb-rank {
    gap: 6px;
  }
  
  .lb-rank-medal {
    font-size: 20px;
  }
  
  .lb-rank-number {
    font-size: 14px;
  }
  
  .lb-username {
    font-size: 14px;
    gap: 8px;
  }
  
  .lb-value {
    grid-column: 2;
    text-align: left;
    font-size: 16px;
  }
  
  .lb-you-badge {
    padding: 2px 6px;
    font-size: 9px;
  }
  
  .lb-back {
    font-size: 14px;
    padding: 10px 20px;
  }
}

/* Extra Small Mobile (max-width: 360px) */
@media (max-width: 360px) {
  .lb-brand {
    font-size: 14px;
  }
  
  .lb-logo {
    font-size: 28px;
  }
  
  .lb-title {
    font-size: 20px;
  }
  
  .lb-subtitle {
    font-size: 12px;
  }
  
  .lb-tabs {
    gap: 6px;
  }
  
  .lb-tab {
    padding: 8px 6px;
  }
  
  .lb-tab-icon {
    font-size: 18px;
  }
  
  .lb-tab-text {
    font-size: 10px;
  }
  
  .lb-content {
    padding: 12px;
    max-height: 350px;
  }
  
  .lb-item {
    padding: 10px 12px;
  }
  
  .lb-username {
    font-size: 13px;
  }
  
  .lb-value {
    font-size: 14px;
  }
}

/* Landscape mode adjustments */
@media (max-height: 600px) and (orientation: landscape) {
  .lb-side {
    padding: 12px 16px;
  }
  
  .lb-brand {
    font-size: 16px;
  }
  
  .lb-logo {
    font-size: 28px;
  }
  
  .lb-main {
    padding: 12px;
  }
  
  .lb-container {
    padding: 16px;
  }
  
  .lb-header {
    margin-bottom: 16px;
  }
  
  .lb-title {
    font-size: 24px;
  }
  
  .lb-content {
    max-height: 300px;
    min-height: 250px;
  }
}
`;