import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { playSound, playWinSound } from '../utils/SoundManager';

const SYMBOLS = ['🍒', '🍋', '🍊', '🍉', '⭐', '💎', '7️⃣', '🔔'];
const JACKPOT_SYMBOL = '7️⃣';

export default function SlotsGameEnhanced() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);
  const [bet, setBet] = useState(10);
  const [spinning, setSpinning] = useState(false);
  const [reels, setReels] = useState([0, 0, 0]);
  const [displayReels, setDisplayReels] = useState([[0, 1, 2], [0, 1, 2], [0, 1, 2]]);
  const [message, setMessage] = useState('');
  const [winAmount, setWinAmount] = useState(0);
  const [showWin, setShowWin] = useState(false);
  const [showJackpot, setShowJackpot] = useState(false);
  const [pulsingCoins, setPulsingCoins] = useState([]);
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayResult, setOverlayResult] = useState(null);
  const reelRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const initGame = async () => {
      await fetchBalance();
      // Smooth entrance with minimum loading time
      setTimeout(() => setLoading(false), 500);
    };
    initGame();
  }, []);

  const fetchBalance = async () => {
    try {
      const res = await fetch(
        'http://localhost:8000/api/balance.php',
        { method: 'POST', credentials: 'include' }
      );
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      if (data.ok) setBalance(data.balance);
    } catch (err) {
      console.error('Failed to fetch balance:', err);
    }
  };

  const spin = async () => {
    if (spinning) return;
    if (bet <= 0) {
      showMessage('Please set a bet!');
      playSound('lose', 0.3);
      return;
    }
    if (bet > balance) {
      showMessage('Insufficient balance!');
      playSound('lose', 0.4);
      return;
    }

    setSpinning(true);
    setMessage('');
    setShowWin(false);
    setShowJackpot(false);
    setWinAmount(0);

    playSound('betPlaced');
    playSound('slotSpin');

    // Start spinning animation
    const spinIntervals = reelRefs.map((ref, i) => {
      return setInterval(() => {
        ref.current?.classList.add('slots-reel-spinning');
        const newDisplay = Array(3).fill(0).map(() => Math.floor(Math.random() * SYMBOLS.length));
        setDisplayReels(prev => {
          const updated = [...prev];
          updated[i] = newDisplay;
          return updated;
        });
      }, 50);
    });

    try {
      const res = await fetch(
        'http://localhost:8000/api/slots.php',
        { 
          method: 'POST', 
          credentials: 'include', 
          body: new URLSearchParams({ bet }) 
        }
      );
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};
      
      if (!data.ok) {
        showMessage(data.message || 'Spin failed');
        playSound('lose', 0.4);
        stopSpinning(spinIntervals);
        return;
      }

      // Stop reels one by one
      const results = data.indexes || [0, 0, 0];
      setReels(results);

      setTimeout(() => {
        clearInterval(spinIntervals[0]);
        reelRefs[0].current?.classList.remove('slots-reel-spinning');
        setDisplayReels(prev => {
          const updated = [...prev];
          updated[0] = [results[0], results[0], results[0]];
          return updated;
        });
        playSound('cardDeal', 0.5);
      }, 1000);

      setTimeout(() => {
        clearInterval(spinIntervals[1]);
        reelRefs[1].current?.classList.remove('slots-reel-spinning');
        setDisplayReels(prev => {
          const updated = [...prev];
          updated[1] = [results[1], results[1], results[1]];
          return updated;
        });
        playSound('cardDeal', 0.5);
      }, 1500);

      setTimeout(() => {
        clearInterval(spinIntervals[2]);
        reelRefs[2].current?.classList.remove('slots-reel-spinning');
        setDisplayReels(prev => {
          const updated = [...prev];
          updated[2] = [results[2], results[2], results[2]];
          return updated;
        });
        playSound('cardDeal', 0.5);

        // Show result
        setTimeout(() => {
          if (data.win) {
            setWinAmount(data.winnings);
            setShowWin(true);
            
            // Check for jackpot (all three 7s)
            const isJackpot = results.every(r => SYMBOLS[r] === JACKPOT_SYMBOL);
            
            // Play win sound
            if (isJackpot) {
              playSound('winJackpot');
            } else {
              playWinSound(data.winnings, bet);
            }
            
            setOverlayResult({
              isWin: true,
              isJackpot,
              winnings: data.winnings,
              message: isJackpot ? 'JACKPOT!' : `You won $${data.winnings}!`
            });
            
            // Show overlay after brief delay
            setTimeout(() => {
              setShowOverlay(true);
            }, 800);
            
            // Coin animation
            createCoinExplosion();
          } else {
            playSound('lose');
            
            setOverlayResult({
              isWin: false,
              isJackpot: false,
              winnings: 0,
              message: 'Better luck next time!'
            });
            
            // Show overlay after brief delay
            setTimeout(() => {
              setShowOverlay(true);
            }, 800);
          }
          
          fetchBalance();
          setSpinning(false);
        }, 500);
      }, 2000);

    } catch (err) {
      console.error('Spin error:', err);
      showMessage('Error spinning!');
      playSound('lose', 0.4);
      stopSpinning(spinIntervals);
    }
  };

  const stopSpinning = (intervals) => {
    intervals.forEach(interval => clearInterval(interval));
    reelRefs.forEach(ref => ref.current?.classList.remove('slots-reel-spinning'));
    setSpinning(false);
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const createCoinExplosion = () => {
    const coins = Array(20).fill(0).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5
    }));
    setPulsingCoins(coins);
    setTimeout(() => setPulsingCoins([]), 2000);
  };

  const closeOverlay = () => {
    playSound('buttonClick');
    setShowOverlay(false);
    setOverlayResult(null);
    setShowWin(false);
    setShowJackpot(false);
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="slots-loading-screen">
        <style>{slotsCSS}</style>
        <div className="slots-loading-content">
          <div className="slots-loading-reels">
            <div className="slots-loading-reel">
              <div className="slots-loading-symbol">🍒</div>
              <div className="slots-loading-symbol">🍋</div>
              <div className="slots-loading-symbol">⭐</div>
            </div>
            <div className="slots-loading-reel">
              <div className="slots-loading-symbol">💎</div>
              <div className="slots-loading-symbol">7️⃣</div>
              <div className="slots-loading-symbol">🔔</div>
            </div>
            <div className="slots-loading-reel">
              <div className="slots-loading-symbol">🍉</div>
              <div className="slots-loading-symbol">🍊</div>
              <div className="slots-loading-symbol">⭐</div>
            </div>
          </div>
          <div className="slots-loading-title">Spinning Up the Reels...</div>
          <div className="slots-loading-messages">
            <div className="slots-loading-message">🎰 Warming up the machine</div>
            <div className="slots-loading-message">✨ Polishing the symbols</div>
            <div className="slots-loading-message">💰 Ready to win big!</div>
          </div>
          <div className="slots-loading-spinner">
            <div className="slots-spinner-dot"></div>
            <div className="slots-spinner-dot"></div>
            <div className="slots-spinner-dot"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="slots-screen">
      <style>{slotsCSS}</style>

      {/* Header matching Poker */}
      <div className="slots-header">
        <div className="slots-header-brand" onClick={() => { playSound('buttonClick'); navigate("/LandingPage"); }}>
          <div className="slots-logo">🎰</div>
          <div className="slots-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>SLOTS GAME</p>
          </div>
        </div>
        <div className="slots-header-stats">
          <div className="slots-stat-card">
            <div className="slots-stat-icon">💰</div>
            <div className="slots-stat-info">
              <div className="slots-stat-label">Balance</div>
              <div className="slots-stat-value">${balance.toLocaleString()}</div>
            </div>
          </div>

          <button className="sm-spin-button" onClick={spinRequest} disabled={spinning}>
            {spinning ? "SPINNING..." : "SPIN"}
          </button>

          <div className="sm-result-message">{message}</div>

          <button className="sm-back" onClick={() => navigate(-1)}>← Back</button>
        </div>
      </div>

      {/* Main Container */}
      <div className="slots-main-container">
        <div className="slots-table-wrapper">
          <div className="slots-table">

            {/* Jackpot Overlay */}
            {showJackpot && (
              <div className="slots-jackpot-overlay">
                <div className="slots-jackpot-text">
                  🎰 JACKPOT! 🎰
                </div>
                <div className="slots-jackpot-amount">
                  ${winAmount.toLocaleString()}
                </div>
              </div>
            )}

            {/* Coin Explosion */}
            {pulsingCoins.map(coin => (
              <div
                key={coin.id}
                className="slots-coin"
                style={{
                  left: `${coin.x}%`,
                  top: `${coin.y}%`,
                  animationDelay: `${coin.delay}s`
                }}
              >
                💰
              </div>
            ))}

            {/* Game Content */}
            <div className="slots-game-content">
              <div className="slots-main">
              {/* Slot Machine */}
              <div className="slots-machine">
          {/* Top Decoration */}
          <div className="slots-machine-top">
            <div className="slots-light"></div>
            <div className="slots-light"></div>
            <div className="slots-light"></div>
          </div>

          {/* Display */}
          <div className="slots-display-container">
            <div className="slots-display">
              {displayReels.map((reel, reelIndex) => (
                <div
                  key={reelIndex}
                  ref={reelRefs[reelIndex]}
                  className="slots-reel"
                >
                  {reel.map((symbolIndex, i) => (
                    <div key={i} className="slots-symbol">
                      {SYMBOLS[symbolIndex]}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            
            {/* Win Line */}
            <div className="slots-win-line"></div>
          </div>

          {/* Win Display */}
          {showWin && (
            <div className="slots-win-banner">
              <div className="slots-win-text">WIN!</div>
              <div className="slots-win-value">+${winAmount.toLocaleString()}</div>
            </div>
          )}

          {/* Controls */}
          <div className="slots-controls">
            <div className="slots-bet-section">
              <div className="slots-bet-label">Bet Amount</div>
              <div className="slots-bet-controls">
                <button
                  className="slots-bet-btn"
                  onClick={() => setBet(Math.max(10, bet - 10))}
                  disabled={spinning}
                >
                  -
                </button>
                <div className="slots-bet-display">${bet}</div>
                <button
                  className="slots-bet-btn"
                  onClick={() => setBet(Math.min(balance, bet + 10))}
                  disabled={spinning}
                >
                  +
                </button>
              </div>
              <div className="slots-quick-bets">
                {[10, 50, 100, 500].map(amount => (
                  <button
                    key={amount}
                    className={`slots-quick-bet ${bet === amount ? 'active' : ''}`}
                    onClick={() => setBet(amount)}
                    disabled={spinning}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
            </div>

            <button
              className={`slots-spin-btn ${spinning ? 'spinning' : ''}`}
              onClick={spin}
              disabled={spinning}
            >
              <div className="slots-spin-icon">🎰</div>
              <div className="slots-spin-text">
                {spinning ? 'SPINNING...' : 'SPIN'}
              </div>
            </button>
          </div>

          {/* Bottom Decoration */}
          <div className="slots-machine-bottom"></div>
        </div>

        {/* Paytable Sidebar */}
        <div className="slots-paytable">
          <h3 className="slots-paytable-title">💎 Paytable</h3>
          <div className="slots-paytable-grid">
            <div className="slots-paytable-row">
              <span>7️⃣ 7️⃣ 7️⃣</span>
              <span className="slots-payout jackpot">JACKPOT!</span>
            </div>
            <div className="slots-paytable-row">
              <span>💎 💎 💎</span>
              <span className="slots-payout">×50</span>
            </div>
            <div className="slots-paytable-row">
              <span>⭐ ⭐ ⭐</span>
              <span className="slots-payout">×25</span>
            </div>
            <div className="slots-paytable-row">
              <span>🔔 🔔 🔔</span>
              <span className="slots-payout">×15</span>
            </div>
            <div className="slots-paytable-row">
              <span>🍉 🍉 🍉</span>
              <span className="slots-payout">×10</span>
            </div>
            <div className="slots-paytable-row">
              <span>Any 3 Same</span>
              <span className="slots-payout">×5</span>
            </div>
          </div>
        </div>
      </div>
            </div>

      {/* Message Toast */}
      {message && (
        <div className="slots-toast">
          {message}
        </div>
      )}

      {/* Back Button - Poker Style */}
      <button className="slots-back-link" onClick={() => { playSound('buttonClick'); navigate("/LandingPage"); }}>
        ← Back to Games
      </button>

    </div>
    </div>
    </div>

      {/* Result Overlay */}
      {showOverlay && overlayResult && (
        <div className="slots-overlay" onClick={closeOverlay}>
          <div className={`slots-overlay-content ${overlayResult.isWin ? 'win' : 'loss'}`} onClick={(e) => e.stopPropagation()}>
            {overlayResult.isWin ? (
              <>
                <div className="slots-confetti-overlay">
                  {[...Array(30)].map((_, i) => (
                    <div
                      key={i}
                      className="slots-confetti-piece"
                      style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 0.8}s`,
                        fontSize: `${1.5 + Math.random()}rem`,
                      }}
                    >
                      {['🎉', '✨', '💎', '⭐', '🌟', '💰', '🎊'][i % 7]}
                    </div>
                  ))}
                </div>
                <div className="slots-win-particles">
                  {[...Array(20)].map((_, i) => {
                    const angle = (i / 20) * Math.PI * 2;
                    const distance = 150 + Math.random() * 100;
                    return (
                      <div
                        key={i}
                        className="slots-particle"
                        style={{
                          '--tx': `${Math.cos(angle) * distance}px`,
                          '--ty': `${Math.sin(angle) * distance}px`,
                          animationDelay: `${i * 0.05}s`,
                          top: '50%',
                          left: '50%',
                        }}
                      />
                    );
                  })}
                </div>
                <div className="slots-overlay-icon">{overlayResult.isJackpot ? '🎰' : '🏆'}</div>
                <div className="slots-overlay-title win">{overlayResult.isJackpot ? 'JACKPOT!' : 'WINNER!'}</div>
                <div className="slots-overlay-message">{overlayResult.message}</div>
                <div className="slots-overlay-winnings">+${overlayResult.winnings.toLocaleString()}</div>
                <button className="slots-overlay-btn" onClick={closeOverlay}>
                  ⚡ Spin Again
                </button>
              </>
            ) : (
              <>
                <div className="slots-mining">
                  <div className="slots-miner">⛏️</div>
                  <div className="slots-miner">⛏️</div>
                  <div className="slots-miner">⛏️</div>
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className="slots-diamond"
                      style={{
                        top: `${15 + Math.random() * 70}%`,
                        left: `${5 + Math.random() * 90}%`,
                        animationDelay: `${Math.random() * 2}s`,
                        fontSize: `${1.5 + Math.random() * 1.5}rem`,
                      }}
                    >
                      💎
                    </div>
                  ))}
                </div>
                <div className="slots-overlay-icon">😢</div>
                <div className="slots-overlay-title loss">Better Luck Next Time!</div>
                <div className="slots-overlay-message">{overlayResult.message}</div>
                <div className="slots-motivational">
                  Keep spinning for that jackpot! 💰<br />
                  Your lucky spin is just around the corner!
                </div>
                <button className="slots-overlay-btn" onClick={closeOverlay}>
                  ⚡ Try Again
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const slotsCSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@400;600;700;900&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Loading Screen */
.slots-loading-screen {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slots-loading-content {
  text-align: center;
  color: #fff;
  animation: slideUp 0.6s ease;
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.slots-loading-reels {
  display: flex;
  gap: 24px;
  justify-content: center;
  margin-bottom: 32px;
}

.slots-loading-reel {
  background: rgba(0, 0, 0, 0.4);
  border: 3px solid rgba(139, 92, 246, 0.4);
  border-radius: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: reelGlow 2s ease-in-out infinite;
}

@keyframes reelGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.3); }
  50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.6); }
}

.slots-loading-symbol {
  font-size: 48px;
  animation: symbolSpin 1.5s ease-in-out infinite;
}

.slots-loading-reel:nth-child(1) .slots-loading-symbol { animation-delay: 0s; }
.slots-loading-reel:nth-child(2) .slots-loading-symbol { animation-delay: 0.2s; }
.slots-loading-reel:nth-child(3) .slots-loading-symbol { animation-delay: 0.4s; }

@keyframes symbolSpin {
  0%, 100% { transform: translateY(0) scale(1); opacity: 1; }
  50% { transform: translateY(-10px) scale(1.2); opacity: 0.7; }
}

.slots-loading-title {
  font-size: 36px;
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 24px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.slots-loading-messages {
  margin-bottom: 32px;
}

.slots-loading-message {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin: 8px 0;
  animation: messageFade 3s ease-in-out infinite;
}

.slots-loading-message:nth-child(1) { animation-delay: 0s; }
.slots-loading-message:nth-child(2) { animation-delay: 1s; }
.slots-loading-message:nth-child(3) { animation-delay: 2s; }

@keyframes messageFade {
  0%, 33%, 100% { opacity: 0.4; transform: translateX(0); }
  16% { opacity: 1; transform: translateX(5px); }
}

.slots-loading-spinner {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.slots-spinner-dot {
  width: 12px;
  height: 12px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
}

.slots-spinner-dot:nth-child(1) { animation-delay: 0s; }
.slots-spinner-dot:nth-child(2) { animation-delay: 0.2s; }
.slots-spinner-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-20px); }
}

/* Main Screen - Poker Style */
.slots-screen {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  animation: screenFadeIn 0.6s ease;
}

@keyframes screenFadeIn {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}

/* Header - Poker Style */
.slots-header {
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.3);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.slots-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.slots-header-brand:hover {
  transform: scale(1.05);
}

.slots-logo {
  font-size: 48px;
  filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.8));
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.slots-brand-text h1 {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 2px;
}

.slots-brand-text p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.slots-header-stats {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.slots-stat-card {
  background: rgba(139, 92, 246, 0.15);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 16px;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s;
}

.slots-stat-card:hover {
  background: rgba(139, 92, 246, 0.25);
  border-color: rgba(139, 92, 246, 0.5);
  transform: translateY(-2px);
}

.slots-stat-icon {
  font-size: 32px;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
}

.slots-stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.slots-stat-value {
  font-size: 24px;
  font-weight: 900;
  color: #10b981;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.5);
}

/* Main Container - Poker Style */
.slots-main-container {
  flex: 1;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
}

.slots-table-wrapper {
  width: 100%;
  max-width: 1400px;
}

.slots-table {
  position: relative;
  background: radial-gradient(ellipse at center, #1a1f3a 0%, #0a0e27 100%);
  border-radius: 24px;
  padding: 40px;
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.6), 0 20px 60px rgba(0, 0, 0, 0.5);
  min-height: 500px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
}

.slots-game-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: 2;
}

/* Back Link - Poker Style */
.slots-back-link {
  display: block;
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-weight: 700;
  cursor: pointer;
  background: none;
  border: none;
  padding: 12px;
  font-size: 14px;
  transition: color 0.3s;
}

.slots-back-link:hover {
  color: #fff;
}

/* Jackpot Overlay */
.slots-jackpot-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  animation: jackpotFadeIn 0.5s ease;
}

@keyframes jackpotFadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slots-jackpot-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 8rem;
  color: #ffd700;
  text-shadow: 
    0 0 20px #ffd700,
    0 0 40px #ffd700,
    0 0 60px #ff6b00;
  animation: jackpotPulse 1s ease-in-out infinite;
}

.slots-jackpot-amount {
  font-size: 4rem;
  font-weight: 900;
  color: white;
  margin-top: 2rem;
  text-shadow: 0 0 30px rgba(255, 255, 255, 0.8);
}

@keyframes jackpotPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

/* Coin Explosion */
.slots-coin {
  position: fixed;
  font-size: 3rem;
  z-index: 1500;
  animation: coinExplode 2s ease-out forwards;
  pointer-events: none;
}

@keyframes coinExplode {
  0% {
    transform: translate(0, 0) rotate(0deg) scale(0);
    opacity: 1;
  }
  100% {
    transform: translate(
      calc((var(--random-x, 0.5) - 0.5) * 200vw),
      calc((var(--random-y, 0.5) - 0.5) * 200vh)
    ) rotate(720deg) scale(1);
    opacity: 0;
  }
}

/* Slot Machine */
.slots-main {
  display: flex;
  flex-direction: row;
  gap: 1.5rem;
  width: 100%;
  align-items: flex-start;
}

/* Slot Machine */
.slots-machine {
  flex: 1;
  background: linear-gradient(180deg, #ff6b00 0%, #d35400 100%);
  border-radius: 2rem;
  padding: 1.25rem;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.5),
    inset 0 0 50px rgba(255, 255, 255, 0.1);
  position: relative;
}

.slots-machine-top {
  display: flex;
  justify-content: space-around;
  margin-bottom: 1rem;
}

.slots-light {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: radial-gradient(circle, #fff 0%, #ffd700 100%);
  box-shadow: 0 0 20px #ffd700;
  animation: lightBlink 1s ease-in-out infinite alternate;
}

.slots-light:nth-child(2) {
  animation-delay: 0.33s;
}

.slots-light:nth-child(3) {
  animation-delay: 0.66s;
}

@keyframes lightBlink {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

/* Display */
.slots-display-container {
  position: relative;
  margin-bottom: 1.25rem;
}

.slots-display {
  background: #000;
  border: 8px solid #2c3e50;
  border-radius: 1.5rem;
  padding: 1.25rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  box-shadow: inset 0 10px 30px rgba(0, 0, 0, 0.8);
  overflow: visible;
  min-height: 240px;
}

.slots-reel {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 1rem;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 120px;
  height: fit-content;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease;
}

.slots-reel-spinning {
  animation: reelSpin 0.1s linear infinite;
}

@keyframes reelSpin {
  from { transform: translateY(0); }
  to { transform: translateY(-10px); }
}

.slots-symbol {
  font-size: 4rem;
  text-align: center;
  line-height: 1;
  min-height: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: symbolAppear 0.5s ease-out;
}

.slots-symbol:nth-child(2) {
  transform: scale(1.1);
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
}

@keyframes symbolAppear {
  from {
    transform: scale(0) rotate(180deg);
    opacity: 0;
  }
  to {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

/* Win Line */
.slots-win-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, 
    transparent,
    #ffd700 20%,
    #ffd700 80%,
    transparent
  );
  transform: translateY(-50%);
  box-shadow: 0 0 20px #ffd700;
  pointer-events: none;
}

/* Win Banner */
.slots-win-banner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.9);
  border: 3px solid #ffd700;
  border-radius: 1rem;
  padding: 2rem 3rem;
  text-align: center;
  z-index: 100;
  animation: winBannerAppear 0.5s ease-out;
  box-shadow: 
    0 0 40px rgba(255, 215, 0, 0.8),
    0 10px 30px rgba(0, 0, 0, 0.5);
}

@keyframes winBannerAppear {
  from {
    transform: translate(-50%, -50%) scale(0) rotate(180deg);
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) scale(1) rotate(0deg);
    opacity: 1;
  }
}

.slots-win-text {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 3rem;
  color: #ffd700;
  text-shadow: 0 0 20px #ffd700;
}

.slots-win-value {
  font-size: 2rem;
  font-weight: 900;
  color: white;
  margin-top: 0.5rem;
}

/* Controls */
.slots-controls {
  display: flex;
  gap: 1.25rem;
  align-items: flex-end;
}

.slots-bet-section {
  flex: 1;
}

.slots-bet-label {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
  color: rgba(255, 255, 255, 0.9);
}

.slots-bet-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.slots-bet-btn {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.3);
  background: rgba(0, 0, 0, 0.3);
  color: white;
  font-size: 1.4rem;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s ease;
}

.slots-bet-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.2);
  border-color: #ffd700;
  transform: scale(1.1);
}

.slots-bet-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.slots-bet-display {
  flex: 1;
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 0.75rem;
  padding: 0.6rem;
  text-align: center;
  font-size: 1.4rem;
  font-weight: 900;
  color: #ffd700;
}

.slots-quick-bets {
  display: flex;
  gap: 0.5rem;
}

.slots-quick-bet {
  flex: 1;
  background: rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.slots-quick-bet:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
  border-color: #ffd700;
}

.slots-quick-bet.active {
  background: #ffd700;
  color: #000;
  border-color: #ffd700;
}

.slots-quick-bet:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

/* Spin Button */
.slots-spin-btn {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-radius: 1.5rem;
  padding: 1.25rem 2.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  min-width: 180px;
  box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
}

.slots-spin-btn:hover:not(:disabled) {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(16, 185, 129, 0.6);
  border-color: #ffd700;
}

.slots-spin-btn:active:not(:disabled) {
  transform: translateY(-2px);
}

.slots-spin-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.slots-spin-btn.spinning {
  animation: spinBtnPulse 0.5s ease-in-out infinite alternate;
}

@keyframes spinBtnPulse {
  from { transform: scale(1); }
  to { transform: scale(1.05); }
}

.slots-spin-icon {
  font-size: 2.5rem;
  animation: spinIconRotate 2s linear infinite;
}

.slots-spin-btn.spinning .slots-spin-icon {
  animation: spinIconRotate 0.5s linear infinite;
}

@keyframes spinIconRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.slots-spin-text {
  font-size: 1.25rem;
  font-weight: 900;
  color: white;
}

.slots-machine-bottom {
  height: 30px;
  background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.3));
  border-radius: 0 0 1rem 1rem;
  margin: -1rem -2rem 0;
}

/* Paytable */
.slots-paytable {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 1.5rem;
  padding: 1.5rem;
  min-width: 280px;
  max-width: 280px;
  flex-shrink: 0;
}

.slots-paytable-title {
  font-size: 1.25rem;
  font-weight: 900;
  margin-bottom: 1rem;
  text-align: center;
  color: #ffd700;
}

.slots-paytable-grid {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.slots-paytable-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  font-size: 1rem;
}

.slots-payout {
  font-weight: 900;
  color: #10b981;
}

.slots-payout.jackpot {
  color: #ffd700;
  font-size: 1.1rem;
  animation: jackpotGlow 1s ease-in-out infinite alternate;
}

@keyframes jackpotGlow {
  from { text-shadow: 0 0 10px #ffd700; }
  to { text-shadow: 0 0 20px #ffd700; }
}

/* Toast */
.slots-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  z-index: 2000;
  animation: toastSlideUp 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

@keyframes toastSlideUp {
  from {
    transform: translate(-50%, 20px);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}

/* Overlay Styles */
.slots-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  animation: fadeIn 0.3s ease;
}

.slots-overlay-content {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
  border-radius: 2rem;
  padding: 3rem;
  text-align: center;
  position: relative;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  overflow: hidden;
}

.slots-overlay-content.win {
  border: 3px solid #10b981;
  box-shadow: 0 0 60px rgba(16, 185, 129, 0.4);
}

.slots-overlay-content.loss {
  border: 3px solid #ef4444;
  box-shadow: 0 0 60px rgba(239, 68, 68, 0.4);
}

@keyframes popIn {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.slots-overlay-icon {
  font-size: 6rem;
  margin-bottom: 1rem;
  animation: bounceIn 0.8s ease;
}

@keyframes bounceIn {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-30px);
  }
  60% {
    transform: translateY(-15px);
  }
}

.slots-overlay-title {
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  animation: glow 2s ease-in-out infinite;
}

.slots-overlay-title.win {
  color: #10b981;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.8);
}

.slots-overlay-title.loss {
  color: #ef4444;
  text-shadow: 0 0 20px rgba(239, 68, 68, 0.8);
}

@keyframes glow {
  0%, 100% { text-shadow: 0 0 20px currentColor; }
  50% { text-shadow: 0 0 40px currentColor, 0 0 60px currentColor; }
}

.slots-overlay-message {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1rem;
}

.slots-overlay-winnings {
  font-size: 2rem;
  font-weight: 900;
  color: #10b981;
  margin-bottom: 2rem;
  text-shadow: 0 0 20px rgba(16, 185, 129, 0.6);
}

.slots-motivational {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.slots-overlay-btn {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  border: none;
  color: white;
  padding: 1rem 3rem;
  font-size: 1.25rem;
  font-weight: 900;
  border-radius: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
}

.slots-overlay-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(139, 92, 246, 0.6);
}

.slots-confetti-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.slots-confetti-piece {
  position: absolute;
  animation: confettiFall 3s ease-in-out forwards;
  top: -10%;
}

@keyframes confettiFall {
  to {
    transform: translateY(120vh) rotate(720deg);
    opacity: 0;
  }
}

.slots-win-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.slots-particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: radial-gradient(circle, #10b981, transparent);
  border-radius: 50%;
  animation: particleExplode 1.5s ease-out forwards;
}

@keyframes particleExplode {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--tx), var(--ty)) scale(0);
    opacity: 0;
  }
}

.slots-mining {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.slots-miner {
  position: absolute;
  font-size: 2.5rem;
  animation: mining 2s ease-in-out infinite;
}

.slots-miner:nth-child(1) {
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.slots-miner:nth-child(2) {
  top: 60%;
  right: 15%;
  animation-delay: 0.5s;
}

.slots-miner:nth-child(3) {
  bottom: 25%;
  left: 20%;
  animation-delay: 1s;
}

@keyframes mining {
  0%, 100% { transform: rotate(-10deg); }
  50% { transform: rotate(10deg); }
}

.slots-diamond {
  position: absolute;
  animation: floatDiamond 3s ease-in-out infinite;
  opacity: 0.6;
}

@keyframes floatDiamond {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .slots-header {
    padding: 14px 20px;
  }
  
  .slots-logo {
    font-size: 40px;
  }
  
  .slots-brand-text h1 {
    font-size: 24px;
  }
  
  .slots-main {
    flex-direction: column;
  }
  
  .slots-paytable {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .slots-header {
    padding: 12px 16px;
    flex-direction: column;
    gap: 12px;
  }
  
  .slots-logo {
    font-size: 36px;
  }
  
  .slots-brand-text h1 {
    font-size: 20px;
  }
  
  .slots-brand-text p {
    font-size: 10px;
  }
  
  .slots-stat-card {
    padding: 10px 16px;
  }
  
  .slots-stat-icon {
    font-size: 28px;
  }
  
  .slots-stat-value {
    font-size: 20px;
  }
  
  .slots-main-container {
    padding: 16px;
  }
  
  .slots-table {
    padding: 24px;
    border-radius: 16px;
    min-height: 350px;
    gap: 24px;
  }
  
  .slots-display {
    gap: 0.5rem;
    padding: 1rem;
  }
  
  .slots-reel {
    min-width: 80px;
  }
  
  .slots-symbol {
    font-size: 2.5rem;
  }
  
  .slots-controls {
    flex-direction: column;
  }
  
  .slots-spin-btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .slots-header {
    padding: 10px 12px;
  }
  
  .slots-header-brand {
    gap: 10px;
  }
  
  .slots-logo {
    font-size: 32px;
  }
  
  .slots-brand-text h1 {
    font-size: 18px;
  }
  
  .slots-stat-card {
    padding: 8px 12px;
  }
  
  .slots-stat-icon {
    font-size: 24px;
  }
  
  .slots-stat-value {
    font-size: 18px;
  }
  
  .slots-main-container {
    padding: 12px;
  }
  
  .slots-table {
    padding: 20px;
    border-radius: 12px;
    min-height: 300px;
    gap: 20px;
  }
}
`;