import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playSound, playWinSound } from '../utils/SoundManager';

const ROULETTE_NUMBERS = [
  { num: 0, color: 'green' },
  { num: 32, color: 'red' }, { num: 15, color: 'black' }, { num: 19, color: 'red' },
  { num: 4, color: 'black' }, { num: 21, color: 'red' }, { num: 2, color: 'black' },
  { num: 25, color: 'red' }, { num: 17, color: 'black' }, { num: 34, color: 'red' },
  { num: 6, color: 'black' }, { num: 27, color: 'red' }, { num: 13, color: 'black' },
  { num: 36, color: 'red' }, { num: 11, color: 'black' }, { num: 30, color: 'red' },
  { num: 8, color: 'black' }, { num: 23, color: 'red' }, { num: 10, color: 'black' },
  { num: 5, color: 'red' }, { num: 24, color: 'black' }, { num: 16, color: 'red' },
  { num: 33, color: 'black' }, { num: 1, color: 'red' }, { num: 20, color: 'black' },
  { num: 14, color: 'red' }, { num: 31, color: 'black' }, { num: 9, color: 'red' },
  { num: 22, color: 'black' }, { num: 18, color: 'red' }, { num: 29, color: 'black' },
  { num: 7, color: 'red' }, { num: 28, color: 'black' }, { num: 12, color: 'red' },
  { num: 35, color: 'black' }, { num: 3, color: 'red' }, { num: 26, color: 'black' }
];

export default function Roulette() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);
  const [selectedChip, setSelectedChip] = useState(10);
  const [bets, setBets] = useState({});
  const [isSpinning, setIsSpinning] = useState(false);
  const [winningNumber, setWinningNumber] = useState(null);
  const [message, setMessage] = useState('');
  const [rotation, setRotation] = useState(0);
  const [ballKey, setBallKey] = useState(0);
  const [showResultOverlay, setShowResultOverlay] = useState(false);
  const [resultData, setResultData] = useState(null);

  useEffect(() => {
    // Show loading screen
    setTimeout(() => setLoading(false), 500);
    
    // Fetch user balance
    fetch('http://localhost:8000/api/balance.php', {
      method: 'POST',
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok) {
          setBalance(data.balance);
        } else {
          showMessage('Failed to load balance');
        }
      })
      .catch(() => showMessage('Error connecting to server'));
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const placeBet = (betType, value) => {
    if (isSpinning) return;
    
    const totalBets = Object.values(bets).reduce((sum, bet) => sum + bet.amount, 0);
    if (totalBets + selectedChip > balance) {
      playSound('lose', 0.3);
      showMessage('Insufficient balance!');
      return;
    }

    playSound('chipSound', 0.7);
    const betKey = `${betType}-${value}`;
    setBets((prev) => ({
      ...prev,
      [betKey]: {
        type: betType,
        value: value,
        amount: (prev[betKey]?.amount || 0) + selectedChip,
      },
    }));
  };

  const clearBets = () => {
    if (!isSpinning) {
      playSound('buttonClick');
      setBets({});
    }
  };

  const spin = async () => {
    const totalBets = Object.values(bets).reduce((sum, bet) => sum + bet.amount, 0);
    if (totalBets === 0) {
      playSound('lose', 0.3);
      showMessage('Place a bet first!');
      return;
    }

    playSound('betPlaced');
    setTimeout(() => playSound('slotSpin'), 300);
    setIsSpinning(true);
    setWinningNumber(null);
    setBallKey(prev => prev + 1); // Restart ball animation

    // Send bet to backend
    try {
      const response = await fetch(
        'http://localhost:8000/api/play-roulette.php',
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bets: Object.values(bets) }),
        }
      );

      const data = await response.json();

      if (data.ok) {
        // Calculate the exact angle for the winning number
        const winningIndex = ROULETTE_NUMBERS.findIndex(n => n.num === data.winningNumber);
        const anglePerNumber = 360 / ROULETTE_NUMBERS.length;
        
        // Always do exactly 8 full rotations for consistent timing
        const spins = 8;
        
        // The ball is positioned at 0 degrees (top of wheel)
        // When wheel rotates clockwise, we need the winning number to end up at 0 degrees
        // Calculate the winning number's position on the wheel
        const winningNumberAngle = winningIndex * anglePerNumber;
        
        // Current position: normalize rotation to 0-360 range
        const normalizedRotation = ((rotation % 360) + 360) % 360;
        
        // To get winning number at top (0 deg), we need to rotate the wheel
        // so that the winning number's angle aligns with 0
        // Since we rotate clockwise (positive), we need to rotate to position the number
        let targetRotation = (spins * 360) + (360 - winningNumberAngle);
        
        // Adjust for current position to ensure continuous forward rotation
        const rotationNeeded = targetRotation - normalizedRotation;
        const finalRotation = rotation + rotationNeeded;
        
        setRotation(finalRotation);

        setTimeout(() => {
          setWinningNumber(data.winningNumber);
          setBalance(data.newBalance);
          
          // Play result sound
          if (data.totalWin > 0) {
            playWinSound(data.totalWin, totalBets);
          } else {
            playSound('lose');
          }
          
          // Show result overlay with dynamic messages
          const winMessages = [
            `Amazing! You won $${data.totalWin}! 🎉`,
            `Jackpot! $${data.totalWin} is yours! 💰`,
            `Winner! You claimed $${data.totalWin}! 🏆`,
            `Incredible! $${data.totalWin} won! ✨`,
          ];
          const loseMessages = [
            `Not this time! Lost $${totalBets}`,
            `So close! Better luck next spin!`,
            `The wheel wasn't in your favor today`,
            `Keep spinning! Your big win is coming!`,
          ];
          
          setResultData({
            won: data.totalWin > 0,
            amount: data.totalWin > 0 ? data.totalWin : totalBets,
            winningNumber: data.winningNumber,
            message: data.totalWin > 0 
              ? winMessages[Math.floor(Math.random() * winMessages.length)]
              : loseMessages[Math.floor(Math.random() * loseMessages.length)]
          });
          setShowResultOverlay(true);
          
          setIsSpinning(false);
          setBets({});
        }, 6500);
      } else {
        showMessage(data.message || 'Error occurred');
        setIsSpinning(false);
      }
    } catch (err) {
      showMessage('Error connecting to server');
      setIsSpinning(false);
    }
  };

  const getNumberColor = (num) => {
    if (num === 0) return 'green';
    const found = ROULETTE_NUMBERS.find((n) => n.num === num);
    return found ? found.color : 'black';
  };

  const getTotalBetAmount = () => {
    return Object.values(bets).reduce((sum, bet) => sum + bet.amount, 0);
  };

  // Loading Screen
  if (loading) {
    return (
      <>
        <style>{loadingCss}</style>
        <div className="rt-loading-screen">
          <div className="rt-loading-content">
            <div className="rt-loading-wheel">
              <div className="rt-loading-roulette">🎲</div>
            </div>
            <div className="rt-loading-title">Spinning Up...</div>
            <div className="rt-loading-subtitle">Place your bets and test your luck!</div>
            <div className="rt-loading-messages">
              <div className="rt-loading-message">🎲 Setting up the wheel</div>
              <div className="rt-loading-message">⚪ Polishing the ball</div>
              <div className="rt-loading-message">💰 Ready to spin!</div>
            </div>
            <div className="rt-loading-spinner">
              <div className="rt-spinner-dot"></div>
              <div className="rt-spinner-dot"></div>
              <div className="rt-spinner-dot"></div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="rt-screen">
      <style>{rouletteCss}</style>
      
      {/* Poker-Style Header */}
      <div className="rt-header">
        <div className="rt-header-brand" onClick={() => { playSound('buttonClick'); navigate('/LandingPage'); }}>
          <div className="rt-logo">🎡</div>
          <div className="rt-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>ROULETTE</p>
          </div>
        </div>
        <div className="rt-header-stats">
          <div className="rt-stat-card">
            <div className="rt-stat-icon">💰</div>
            <div className="rt-stat-info">
              <div className="rt-stat-label">Balance</div>
              <div className="rt-stat-value">${balance}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="rt-main">
        <div className="rt-container">

          {/* Game Layout */}
          <div className="rt-layout">
            {/* Roulette Wheel Section */}
            <div className="rt-wheel-section">
              <div className="rt-wheel-outer-container">
                {/* Chrome rim */}
                <div className="rt-wheel-chrome-rim"></div>
                
                <div className="rt-wheel-container">
                  {/* Spinning wheel */}
                  <div
                    className="rt-wheel"
                    style={{
                      transform: `rotate(${rotation}deg)`,
                      transition: isSpinning ? 'transform 6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
                    }}
                  >
                    {/* Wooden base */}
                    <div className="rt-wheel-wood-base"></div>
                    
                    {/* Numbers around the wheel */}
                    {ROULETTE_NUMBERS.map((item, index) => {
                      const angle = (index * 360) / ROULETTE_NUMBERS.length;
                      return (
                        <div
                          key={index}
                          className={`rt-number ${item.color}`}
                          style={{
                            transform: `rotate(${angle}deg) translateY(-135px)`,
                          }}
                        >
                          <span style={{ transform: `rotate(-${angle}deg)` }}>
                            {item.num}
                          </span>
                        </div>
                      );
                    })}
                    
                    {/* Center hub with metallic finish */}
                    <div className="rt-wheel-center-hub">
                      <div className="rt-hub-inner"></div>
                    </div>
                    
                    {/* Ball fixed on wheel - spins with the wheel */}
                    <div 
                      key={ballKey}
                      className={`rt-ball ${isSpinning ? 'rt-ball-spinning' : ''}`}
                      style={{
                        transform: 'rotate(0deg) translateY(-135px)',
                      }}
                    >
                      <div className="rt-ball-inner">
                        <div className="rt-ball-shine"></div>
                      </div>
                      {isSpinning && <div className="rt-ball-trail"></div>}
                    </div>
                  </div>
                  
                  {/* Gold pointer at top */}
                  <div className="rt-pointer">
                    <div className="rt-pointer-inner"></div>
                  </div>
                </div>
              </div>
              
              {winningNumber !== null && (
                <div className={`rt-winning ${getNumberColor(winningNumber)}`}>
                  {winningNumber}
                </div>
              )}
            </div>

            {/* Betting Table Section */}
            <div className="rt-betting">
              {/* Chip Selection */}
              <div className="rt-chips">
                {[10, 25, 50, 100].map((chip) => (
                  <button
                    key={chip}
                    className={`rt-chip ${selectedChip === chip ? 'active' : ''}`}
                    onClick={() => { playSound('buttonClick'); setSelectedChip(chip); }}
                    onMouseEnter={() => playSound('buttonHover', 0.3)}
                    disabled={isSpinning}
                  >
                    ${chip}
                  </button>
                ))}
              </div>

              {/* Betting Grid */}
              <div className="rt-grid">
                {/* Zero */}
                <div className="rt-zero-col">
                  <button
                    className="rt-spot zero"
                    onClick={() => { playSound('buttonClick'); placeBet('number', 0); }}
                    disabled={isSpinning}
                  >
                    0
                    {bets['number-0'] && <span className="rt-bet-marker">{bets['number-0'].amount}</span>}
                  </button>
                </div>

                {/* Numbers 1-36 */}
                <div className="rt-numbers">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="rt-row">
                      {Array.from({ length: 12 }, (_, i) => {
                        const num = row + (i * 3) + 1;
                        return (
                          <button
                            key={num}
                            className={`rt-spot ${getNumberColor(num)}`}
                            onClick={() => { playSound('buttonClick'); placeBet('number', num); }}
                            disabled={isSpinning}
                          >
                            {num}
                            {bets[`number-${num}`] && (
                              <span className="rt-bet-marker">{bets[`number-${num}`].amount}</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Outside Bets */}
              <div className="rt-outside">
                <button
                  className="rt-outside-btn"
                  onClick={() => { playSound('buttonClick'); placeBet('range', 'low'); }}
                  disabled={isSpinning}
                >
                  1-18
                  {bets['range-low'] && <span className="rt-bet-marker">{bets['range-low'].amount}</span>}
                </button>
                
                <button
                  className="rt-outside-btn"
                  onClick={() => { playSound('buttonClick'); placeBet('parity', 'even'); }}
                  disabled={isSpinning}
                >
                  EVEN
                  {bets['parity-even'] && <span className="rt-bet-marker">{bets['parity-even'].amount}</span>}
                </button>

                <button
                  className="rt-outside-btn red"
                  onClick={() => { playSound('buttonClick'); placeBet('color', 'red'); }}
                  disabled={isSpinning}
                >
                  RED
                  {bets['color-red'] && <span className="rt-bet-marker">{bets['color-red'].amount}</span>}
                </button>
                
                <button
                  className="rt-outside-btn black"
                  onClick={() => { playSound('buttonClick'); placeBet('color', 'black'); }}
                  disabled={isSpinning}
                >
                  BLACK
                  {bets['color-black'] && <span className="rt-bet-marker">{bets['color-black'].amount}</span>}
                </button>
                
                <button
                  className="rt-outside-btn"
                  onClick={() => { playSound('buttonClick'); placeBet('parity', 'odd'); }}
                  disabled={isSpinning}
                >
                  ODD
                  {bets['parity-odd'] && <span className="rt-bet-marker">{bets['parity-odd'].amount}</span>}
                </button>
                
                <button
                  className="rt-outside-btn"
                  onClick={() => { playSound('buttonClick'); placeBet('range', 'high'); }}
                  disabled={isSpinning}
                >
                  19-36
                  {bets['range-high'] && <span className="rt-bet-marker">{bets['range-high'].amount}</span>}
                </button>
              </div>

              {/* Controls */}
              <div className="rt-controls">
                <div className="rt-total">
                  Total Bet: ${getTotalBetAmount()}
                </div>
                <button
                  className="rt-btn clear"
                  onClick={clearBets}
                  disabled={isSpinning}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  CLEAR
                </button>
                <button
                  className="rt-btn spin"
                  onClick={spin}
                  disabled={isSpinning || getTotalBetAmount() === 0}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  {isSpinning ? 'SPINNING...' : 'SPIN'}
                </button>
              </div>
            </div>
          </div>

          {/* Back Link */}
          <button
            className="rt-back"
            onClick={() => { playSound('buttonClick'); navigate('/LandingPage'); }}
            onMouseEnter={() => playSound('buttonHover', 0.3)}
          >
            ← Back to Games
          </button>
        </div>
      </div>

      {/* Message Display */}
      {message && <div className="rt-message">{message}</div>}

      {/* Result Overlay - Premium Design */}
      {showResultOverlay && resultData && (
        <div className="rt-result-overlay" onClick={() => { playSound('buttonClick'); setShowResultOverlay(false); }}>
          <div className={`rt-result-content ${resultData.won ? 'win' : 'loss'}`} onClick={(e) => e.stopPropagation()}>
            {resultData.won ? (
              <>
                {/* Fireworks Effect */}
                <div className="rt-fireworks">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="rt-firework"
                      style={{
                        '--angle': `${i * 45}deg`,
                        '--delay': `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
                {/* Confetti Rain */}
                <div className="rt-confetti">
                  {[...Array(80)].map((_, i) => (
                    <div
                      key={i}
                      className="rt-confetti-piece"
                      style={{
                        '--left': `${Math.random() * 100}%`,
                        '--delay': `${Math.random() * 2}s`,
                        '--duration': `${3 + Math.random() * 2}s`,
                        '--rotation': `${Math.random() * 360}deg`,
                        '--color': ['#ffd700', '#ff6b6b', '#51cf66', '#339af0', '#ff6b9d', '#a78bfa'][Math.floor(Math.random() * 6)]
                      }}
                    />
                  ))}
                </div>
                {/* Radial Burst */}
                <div className="rt-burst">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="rt-burst-line"
                      style={{ '--rotation': `${i * 30}deg` }}
                    />
                  ))}
                </div>
                <div className="rt-result-icon win">🏆</div>
                <div className="rt-winning-label">WINNING NUMBER</div>
                <div className="rt-result-number-display">
                  <div className={`rt-result-number ${getNumberColor(resultData.winningNumber)}`}>
                    {resultData.winningNumber}
                  </div>
                </div>
                <div className="rt-result-title win">
                  <span className="rt-title-main">WINNER!</span>
                  <span className="rt-title-sub">Congratulations!</span>
                </div>
                <div className="rt-result-amount win">
                  <span className="rt-amount-label">You Won</span>
                  <span className="rt-amount-value">+${resultData.amount}</span>
                </div>
                <div className="rt-result-message">{resultData.message}</div>
                <button className="rt-result-btn win" onClick={() => { playSound('buttonClick'); setShowResultOverlay(false); }} onMouseEnter={() => playSound('buttonHover', 0.3)}>
                  <span>🎲</span> SPIN AGAIN <span>🎲</span>
                </button>
              </>
            ) : (
              <>
                {/* Floating Particles */}
                <div className="rt-particles">
                  {[...Array(30)].map((_, i) => (
                    <div
                      key={i}
                      className="rt-particle"
                      style={{
                        '--top': `${Math.random() * 100}%`,
                        '--left': `${Math.random() * 100}%`,
                        '--delay': `${Math.random() * 2}s`,
                        '--duration': `${2 + Math.random() * 2}s`,
                        '--size': `${4 + Math.random() * 8}px`
                      }}
                    />
                  ))}
                </div>
                {/* Shimmer Effect */}
                <div className="rt-shimmer">
                  {[...Array(15)].map((_, i) => (
                    <div
                      key={i}
                      className="rt-shimmer-star"
                      style={{
                        '--top': `${Math.random() * 100}%`,
                        '--left': `${Math.random() * 100}%`,
                        '--delay': `${Math.random() * 3}s`,
                        '--size': `${1 + Math.random() * 1.5}rem`
                      }}
                    >
                      ✨
                    </div>
                  ))}
                </div>
                <div className="rt-result-icon loss">🎰</div>
                <div className="rt-winning-label">RESULT</div>
                <div className="rt-result-number-display">
                  <div className={`rt-result-number ${getNumberColor(resultData.winningNumber)}`}>
                    {resultData.winningNumber}
                  </div>
                </div>
                <div className="rt-result-title loss">
                  <span className="rt-title-main">ALMOST!</span>
                  <span className="rt-title-sub">Try Again</span>
                </div>
                <div className="rt-result-amount loss">
                  <span className="rt-amount-label">You Lost</span>
                  <span className="rt-amount-value">-${resultData.amount}</span>
                </div>
                <div className="rt-result-message">{resultData.message}</div>
                <div className="rt-motivational">
                  🍀 The next spin could change everything!<br />
                  💫 Stay in the game and claim your fortune!
                </div>
                <button className="rt-result-btn loss" onClick={() => { playSound('buttonClick'); setShowResultOverlay(false); }} onMouseEnter={() => playSound('buttonHover', 0.3)}>
                  <span>🔥</span> TRY AGAIN <span>🔥</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const rouletteCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes ballOrbit {
  0% { 
    transform: rotate(0deg) translateX(140px) rotate(0deg);
    opacity: 1;
  }
  70% {
    transform: rotate(-1600deg) translateX(140px) rotate(1600deg);
    opacity: 1;
  }
  85% {
    transform: rotate(-1700deg) translateX(140px) rotate(1700deg);
    opacity: 0.8;
  }
  100% { 
    transform: rotate(-1800deg) translateX(140px) rotate(1800deg);
    opacity: 1;
  }
}

@keyframes confettiFall {
  0% { 
    transform: translateY(-100vh) rotate(0deg);
    opacity: 1;
  }
  100% { 
    transform: translateY(100vh) rotate(var(--rotation, 720deg));
    opacity: 0;
  }
}

@keyframes starTwinkle {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.3); }
}

@keyframes resultPop {
  0% { 
    transform: scale(0.3) rotate(-5deg);
    opacity: 0;
  }
  50% { 
    transform: scale(1.05) rotate(1deg);
  }
  100% { 
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

@keyframes winGlow {
  0%, 100% { 
    filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.8));
    transform: scale(1);
  }
  50% { 
    filter: drop-shadow(0 0 40px rgba(255, 215, 0, 1));
    transform: scale(1.05);
  }
}

@keyframes fireworkBurst {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0) scale(0);
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(var(--angle)) translateY(-200px) scale(1);
  }
}

@keyframes burstLine {
  0% {
    transform: rotate(var(--rotation)) scaleY(0);
    opacity: 1;
  }
  100% {
    transform: rotate(var(--rotation)) scaleY(1.5);
    opacity: 0;
  }
}

@keyframes particleFloat {
  0% {
    transform: translate(0, 0) scale(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translate(var(--tx, 0), var(--ty, -100px)) scale(1);
    opacity: 0;
  }
}

@keyframes shimmerTwinkle {
  0%, 100% {
    opacity: 0.2;
    transform: scale(0.8) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.2) rotate(180deg);
  }
}

@keyframes numberReveal {
  0% {
    transform: scale(0) rotateY(180deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.2) rotateY(90deg);
  }
  100% {
    transform: scale(1) rotateY(0deg);
    opacity: 1;
  }
}

.rt-screen {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #0b1324;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
}

/* Poker-Style Header */
.rt-header {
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

.rt-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.rt-header-brand:hover {
  transform: scale(1.05);
}

.rt-logo {
  font-size: 2.5rem;
  animation: float 3s ease-in-out infinite;
}

.rt-brand-text h1 {
  font-size: 1.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  line-height: 1.2;
}

.rt-brand-text p {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  letter-spacing: 2px;
}

.rt-header-stats {
  display: flex;
  gap: 16px;
}

.rt-stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  padding: 12px 20px;
  backdrop-filter: blur(10px);
}

.rt-stat-icon {
  font-size: 1.5rem;
}

.rt-stat-label {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.rt-stat-value {
  font-size: 1.3rem;
  font-weight: 900;
  color: #ffd700;
}

/* Main Game Area */
.rt-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: radial-gradient(circle at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
}

.rt-container {
  max-width: 1400px;
  margin: 0 auto;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}


/* Game Layout */
.rt-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

/* Wheel Section */
.rt-wheel-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 20px;
}

/* Outer container for chrome rim */
.rt-wheel-outer-container {
  position: relative;
  padding: 15px;
}

/* Chrome/Metallic Rim */
.rt-wheel-chrome-rim {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(135deg, 
    #b8860b 0%,
    #ffd700 25%,
    #ffed4e 50%,
    #ffd700 75%,
    #b8860b 100%
  );
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.6),
    inset 0 2px 10px rgba(255, 255, 255, 0.5),
    inset 0 -2px 10px rgba(0, 0, 0, 0.5),
    0 0 20px rgba(255, 215, 0, 0.4);
  z-index: 1;
}

.rt-wheel-container {
  position: relative;
  width: 320px;
  height: 320px;
  z-index: 2;
}

.rt-wheel {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle, #2a1810 0%, #1a0f0a 60%, #0a0505 100%);
  box-shadow: 
    inset 0 0 60px rgba(0, 0, 0, 0.9),
    inset 0 0 30px rgba(139, 69, 19, 0.3),
    0 5px 30px rgba(0, 0, 0, 0.8);
  overflow: visible;
  will-change: transform;
  transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Subtle motion blur during fast rotation */
.rt-wheel-container:has(.rt-wheel[style*="transition"]) .rt-wheel {
  filter: blur(0.3px);
}

/* Enhanced number visibility during spin */
.rt-wheel-container:has(.rt-wheel[style*="transition"]) .rt-number {
  filter: brightness(1.1);
}

/* Wood texture base layer */
.rt-wheel-wood-base {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: 
    repeating-radial-gradient(
      circle at 30% 30%,
      rgba(139, 69, 19, 0.1) 0px,
      transparent 2px,
      transparent 4px
    ),
    radial-gradient(circle, #2a1810 0%, #1a0f0a 100%);
  opacity: 0.8;
}

.rt-number {
  position: absolute;
  width: 32px;
  height: 32px;
  top: 50%;
  left: 50%;
  margin-left: -16px;
  margin-top: -16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 900;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.15);
  box-shadow: 
    inset 0 -3px 8px rgba(0, 0, 0, 0.7),
    inset 0 3px 5px rgba(255, 255, 255, 0.15),
    0 2px 5px rgba(0, 0, 0, 0.5);
}

.rt-number span {
  display: block;
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));
}

.rt-number.red {
  background: linear-gradient(145deg, #ff4444 0%, #dd0000 50%, #aa0000 100%);
  color: #fff;
  text-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.8),
    0 0 10px rgba(255, 0, 0, 0.5);
}

.rt-number.black {
  background: linear-gradient(145deg, #444 0%, #222 50%, #000 100%);
  color: #fff;
  text-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.8),
    0 0 10px rgba(255, 255, 255, 0.3);
}

.rt-number.green {
  background: linear-gradient(145deg, #00dd55 0%, #00aa33 50%, #007722 100%);
  color: #fff;
  text-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.8),
    0 0 10px rgba(0, 255, 100, 0.5);
}

/* Center metallic hub */
.rt-wheel-center-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 70px;
  height: 70px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: linear-gradient(135deg,
    #c0c0c0 0%,
    #e8e8e8 25%,
    #ffffff 50%,
    #e8e8e8 75%,
    #a0a0a0 100%
  );
  box-shadow: 
    0 5px 20px rgba(0, 0, 0, 0.6),
    inset 0 2px 10px rgba(255, 255, 255, 0.8),
    inset 0 -2px 10px rgba(0, 0, 0, 0.4);
  z-index: 15;
}

.rt-hub-inner {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%,
    #ffffff 0%,
    #d0d0d0 50%,
    #a0a0a0 100%
  );
  box-shadow: 
    inset 0 2px 8px rgba(0, 0, 0, 0.3),
    0 0 15px rgba(255, 255, 255, 0.5);
}

.rt-pointer {
  position: absolute;
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 14px solid transparent;
  border-right: 14px solid transparent;
  border-top: 28px solid #ffd700;
  z-index: 25;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
}

.rt-pointer-inner {
  position: absolute;
  top: -26px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 20px solid #ffed4e;
  filter: drop-shadow(0 0 6px rgba(255, 237, 78, 0.6));
}

/* Ball - Fixed position on wheel */
.rt-ball {
  position: absolute;
  width: 20px;
  height: 20px;
  background: radial-gradient(circle at 35% 35%, 
    #ffffff 0%,
    #f5f5f5 30%,
    #d0d0d0 60%,
    #a0a0a0 100%
  );
  border-radius: 50%;
  top: 50%;
  left: 50%;
  margin-left: -10px;
  margin-top: -10px;
  transform-origin: 0 0;
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.7),
    inset 0 2px 4px rgba(255, 255, 255, 0.9),
    inset 0 -2px 4px rgba(0, 0, 0, 0.4),
    0 0 20px rgba(255, 255, 255, 0.6);
  z-index: 20;
  border: 2px solid rgba(255, 255, 255, 0.4);
  transition: box-shadow 0.3s ease;
}

/* Enhanced ball effects during spin */
.rt-ball-spinning {
  box-shadow: 
    0 0 40px rgba(255, 255, 255, 1),
    0 0 80px rgba(255, 215, 0, 0.6),
    0 4px 20px rgba(0, 0, 0, 0.8),
    inset 0 2px 4px rgba(255, 255, 255, 0.9);
  animation: ballPulse 0.5s ease-in-out infinite alternate;
}

/* Ball trail effect */
.rt-ball-trail {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: radial-gradient(circle,
    rgba(255, 255, 255, 0.6) 0%,
    rgba(255, 215, 0, 0.3) 50%,
    transparent 100%
  );
  animation: trailPulse 1s ease-in-out infinite;
}

@keyframes ballPulse {
  0% {
    filter: brightness(1);
  }
  100% {
    filter: brightness(1.3);
  }
}

@keyframes trailPulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.3);
  }
}

.rt-ball-inner {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 70%
  );
}

.rt-ball-shine {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 0 4px rgba(255, 255, 255, 0.8);
}

.rt-winning {
  padding: 16px 32px;
  border-radius: 16px;
  font-size: 40px;
  font-weight: 900;
  text-align: center;
  border: 3px solid white;
  color: white;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
}

.rt-winning.red { background: #d63031; }
.rt-winning.black { background: #2d3436; }
.rt-winning.green { background: #00b894; }

/* Betting Section */
.rt-betting {
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 16px;
}

/* Chip Selector */
.rt-chips {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.rt-chip {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 3px solid #fdcb6e;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  font-size: 16px;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.rt-chip:hover:not(:disabled) {
  transform: scale(1.1);
}

.rt-chip.active {
  background: #fdcb6e;
  color: #333;
  transform: scale(1.15);
  border-color: #8b5cf6;
}

.rt-chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Betting Grid */
.rt-grid {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.rt-zero-col {
  display: flex;
  align-items: center;
}

.rt-numbers {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rt-row {
  display: flex;
  gap: 4px;
}

.rt-spot {
  position: relative;
  flex: 1;
  padding: 12px 8px;
  min-height: 44px;
  border: 2px solid white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 900;
  color: white;
  transition: all 0.2s;
}

.rt-spot:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.rt-spot:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.rt-spot.red { background: #d63031; }
.rt-spot.black { background: #2d3436; }
.rt-spot.green { background: #00b894; }
.rt-spot.zero {
  writing-mode: vertical-rl;
  text-orientation: upright;
  padding: 20px 8px;
  background: #00b894;
}

.rt-bet-marker {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #fdcb6e;
  color: #333;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 900;
  border: 2px solid white;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* Outside Bets */
.rt-outside {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.rt-outside-btn {
  position: relative;
  padding: 14px 10px;
  font-size: 13px;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  min-height: 44px;
}

.rt-outside-btn:hover:not(:disabled) {
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.5);
  transform: translateY(-2px);
}

.rt-outside-btn.red {
  background: #d63031;
  border-color: #b22222;
}

.rt-outside-btn.black {
  background: #2d3436;
  border-color: #1a1a1a;
}

.rt-outside-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Controls */
.rt-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.rt-total {
  font-size: 18px;
  font-weight: 900;
  color: #fdcb6e;
  min-width: 140px;
  text-align: center;
}

.rt-btn {
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-weight: 900;
  font-size: 16px;
  letter-spacing: 0.5px;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: all 0.2s;
}

.rt-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.rt-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.rt-btn.clear {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.rt-btn.spin {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

/* Back Button */
.rt-back {
  display: block;
  margin: 20px auto 0;
  color: rgba(255, 255, 255, 0.85);
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 800;
  font-size: 16px;
  padding: 10px 20px;
}

.rt-back:hover {
  color: #fff;
}

/* Message Popup */
.rt-message {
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

/* Result Overlay - Premium Design */
.rt-result-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at center, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.98) 100%);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  cursor: pointer;
  animation: fadeIn 0.3s ease;
}

.rt-result-content {
  position: relative;
  text-align: center;
  animation: resultPop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  max-width: 600px;
  padding: 50px 40px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 30px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

/* Fireworks Effect */
.rt-fireworks {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
}

.rt-firework {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  background: radial-gradient(circle, #ffd700, #ff6b6b);
  border-radius: 50%;
  animation: fireworkBurst 1.5s ease-out var(--delay) infinite;
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
}

/* Radial Burst */
.rt-burst {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 300px;
  height: 300px;
  pointer-events: none;
}

.rt-burst-line {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 150px;
  background: linear-gradient(to top, transparent, rgba(255, 215, 0, 0.8), transparent);
  transform-origin: bottom center;
  animation: burstLine 1s ease-out forwards;
  transform: rotate(var(--rotation)) scaleY(0);
  margin-left: -2px;
}

/* Confetti Enhancement */
.rt-confetti {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
}

.rt-confetti-piece {
  position: absolute;
  width: 12px;
  height: 12px;
  background: var(--color);
  top: -10%;
  left: var(--left);
  animation: confettiFall var(--duration) linear var(--delay) infinite;
  opacity: 0.9;
  border-radius: 2px;
}

/* Floating Particles */
.rt-particles {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.rt-particle {
  position: absolute;
  top: var(--top);
  left: var(--left);
  width: var(--size);
  height: var(--size);
  background: radial-gradient(circle, rgba(139, 92, 246, 0.8), transparent);
  border-radius: 50%;
  animation: particleFloat var(--duration) ease-in-out var(--delay) infinite;
}

/* Shimmer Stars */
.rt-shimmer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.rt-shimmer-star {
  position: absolute;
  top: var(--top);
  left: var(--left);
  font-size: var(--size);
  animation: shimmerTwinkle 2s ease-in-out var(--delay) infinite;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8));
}

.rt-result-icon {
  font-size: 7rem;
  margin-bottom: 20px;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.5));
}

.rt-result-icon.win {
  animation: winGlow 1.5s ease-in-out infinite;
}

.rt-result-icon.loss {
  animation: float 2s ease-in-out infinite;
  filter: drop-shadow(0 8px 20px rgba(0, 0, 0, 0.4));
}

/* Winning Label */
.rt-winning-label {
  font-size: 0.9rem;
  letter-spacing: 3px;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  margin-bottom: 15px;
  font-weight: 600;
}

/* Number Display */
.rt-result-number-display {
  margin-bottom: 25px;
  display: flex;
  justify-content: center;
}

.rt-result-number {
  font-size: 5rem;
  font-weight: 900;
  padding: 20px 40px;
  border-radius: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  min-width: 140px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.1);
  animation: numberReveal 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.3s both;
}

.rt-result-number.red { 
  background: linear-gradient(135deg, #d63031 0%, #c92a2a 100%);
  color: white;
  box-shadow: 0 10px 40px rgba(214, 48, 49, 0.5), inset 0 0 30px rgba(255, 255, 255, 0.2);
}

.rt-result-number.black { 
  background: linear-gradient(135deg, #2d3436 0%, #1a1a1a 100%);
  color: white;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6), inset 0 0 30px rgba(255, 255, 255, 0.1);
}

.rt-result-number.green { 
  background: linear-gradient(135deg, #00b894 0%, #00a383 100%);
  color: white;
  box-shadow: 0 10px 40px rgba(0, 184, 148, 0.5), inset 0 0 30px rgba(255, 255, 255, 0.2);
}

/* Title Styling */
.rt-result-title {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rt-title-main {
  font-size: 3.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 4px;
  line-height: 1;
}

.rt-result-title.win .rt-title-main {
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffd700 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 30px rgba(255, 215, 0, 0.6));
}

.rt-result-title.loss .rt-title-main {
  background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.4));
}

.rt-title-sub {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* Amount Display */
.rt-result-amount {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.rt-amount-label {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 600;
}

.rt-amount-value {
  font-size: 3rem;
  font-weight: 900;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}

.rt-result-amount.win .rt-amount-value { 
  color: #51cf66;
  filter: drop-shadow(0 0 20px rgba(81, 207, 102, 0.5));
}

.rt-result-amount.loss .rt-amount-value { 
  color: #ff6b6b;
  filter: drop-shadow(0 0 20px rgba(255, 107, 107, 0.5));
}

.rt-result-message {
  font-size: 1.4rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 15px;
  font-weight: 600;
  line-height: 1.5;
}

.rt-motivational {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 30px;
  font-style: italic;
  line-height: 1.6;
}

.rt-result-btn {
  padding: 18px 50px;
  font-size: 1.4rem;
  font-weight: 900;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  text-transform: uppercase;
  letter-spacing: 2px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
}

.rt-result-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.rt-result-btn:hover::before {
  width: 300px;
  height: 300px;
}

.rt-result-btn.win {
  background: linear-gradient(135deg, #51cf66 0%, #37b24d 100%);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.rt-result-btn.loss {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.rt-result-btn:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
}

.rt-result-btn span {
  position: relative;
  z-index: 1;
}

  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
}

.rt-result-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .rt-layout {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .rt-wheel-section {
    flex-direction: row;
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .rt-header {
    padding: 14px 20px;
    flex-direction: column;
    gap: 12px;
  }
  
  .rt-header-brand {
    gap: 12px;
  }
  
  .rt-logo {
    font-size: 2rem;
  }
  
  .rt-brand-text h1 {
    font-size: 1.2rem;
  }
  
  .rt-stat-card {
    padding: 10px 16px;
  }
  
  .rt-main {
    padding: 16px;
  }
  
  .rt-container {
    padding: 16px;
  }
  
  .rt-layout {
    grid-template-columns: 1fr;
  }
  
  .rt-wheel-container {
    width: 240px;
    height: 240px;
  }
  
  .rt-number {
    font-size: 13px;
  }
  
  .rt-chip {
    width: 52px;
    height: 52px;
    font-size: 14px;
  }
  
  .rt-outside {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .rt-result-content {
    padding: 30px 20px;
    max-width: 90%;
  }
  
  .rt-result-icon {
    font-size: 5rem;
  }
  
  .rt-result-number {
    font-size: 4rem;
    padding: 15px 30px;
  }
  
  .rt-title-main {
    font-size: 2.5rem;
  }
  
  .rt-title-sub {
    font-size: 1rem;
  }
  
  .rt-amount-value {
    font-size: 2.5rem;
  }
  
  .rt-result-message {
    font-size: 1.2rem;
  }
  
  .rt-motivational {
    font-size: 1rem;
  }
  
  .rt-result-btn {
    padding: 16px 35px;
    font-size: 1.2rem;
  }
}

@media (max-width: 480px) {
  .rt-header {
    padding: 12px 16px;
  }
  
  .rt-header-brand {
    gap: 10px;
  }
  
  .rt-logo {
    font-size: 1.5rem;
  }
  
  .rt-brand-text h1 {
    font-size: 1rem;
  }
  
  .rt-brand-text p {
    font-size: 0.65rem;
  }
  
  .rt-stat-card {
    padding: 8px 12px;
  }
  
  .rt-stat-value {
    font-size: 1.1rem;
  }
  
  .rt-main {
    padding: 12px;
  }
  
  .rt-container {
    padding: 12px;
  }
  
  .rt-wheel-container {
    width: 180px;
    height: 180px;
  }
  
  .rt-number {
    font-size: 11px;
  }
  
  .rt-ball {
    width: 12px;
    height: 12px;
    margin-left: -6px;
    margin-top: -6px;
  }
  
  .rt-chip {
    width: 48px;
    height: 48px;
    font-size: 13px;
  }
  
  .rt-spot {
    padding: 10px 6px;
    font-size: 12px;
    min-height: 40px;
  }
  
  .rt-outside {
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }
  
  .rt-outside-btn {
    padding: 12px 8px;
    font-size: 11px;
  }
  
  .rt-btn {
    padding: 12px 20px;
    font-size: 14px;
  }
  
  .rt-total {
    font-size: 16px;
    min-width: 120px;
  }
  
  .rt-winning {
    padding: 12px 24px;
    font-size: 32px;
  }
  
  .rt-result-content {
    padding: 25px 15px;
    max-width: 95%;
  }
  
  .rt-result-icon {
    font-size: 4rem;
  }
  
  .rt-result-number {
    font-size: 3.5rem;
    padding: 12px 25px;
    min-width: 110px;
  }
  
  .rt-title-main {
    font-size: 2rem;
  }
  
  .rt-title-sub {
    font-size: 0.9rem;
  }
  
  .rt-amount-value {
    font-size: 2.2rem;
  }
  
  .rt-result-message {
    font-size: 1rem;
  }
  
  .rt-motivational {
    font-size: 0.9rem;
  }
  
  .rt-result-btn {
    padding: 14px 28px;
    font-size: 1.1rem;
  }
}
`;

const loadingCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }

.rt-loading-screen {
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

.rt-loading-content {
  text-align: center;
  color: #fff;
  animation: slideUp 0.6s ease;
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.rt-loading-wheel {
  display: flex;
  justify-content: center;
  margin-bottom: 32px;
}

.rt-loading-roulette {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #8b5cf6, #6366f1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
  animation: wheelSpin 2s linear infinite;
  box-shadow: 0 0 40px rgba(139, 92, 246, 0.6);
  border: 4px solid rgba(255, 255, 255, 0.2);
}

@keyframes wheelSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.rt-loading-title {
  font-size: 36px;
  font-weight: 900;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 8px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.rt-loading-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 24px;
}

.rt-loading-messages {
  margin-bottom: 32px;
}

.rt-loading-message {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin: 8px 0;
  animation: messageFade 3s ease-in-out infinite;
}

.rt-loading-message:nth-child(1) { animation-delay: 0s; }
.rt-loading-message:nth-child(2) { animation-delay: 1s; }
.rt-loading-message:nth-child(3) { animation-delay: 2s; }

@keyframes messageFade {
  0%, 33%, 100% { opacity: 0.4; transform: translateX(0); }
  16% { opacity: 1; transform: translateX(5px); }
}

.rt-loading-spinner {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.rt-spinner-dot {
  width: 12px;
  height: 12px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
}

.rt-spinner-dot:nth-child(1) { animation-delay: 0s; }
.rt-spinner-dot:nth-child(2) { animation-delay: 0.2s; }
.rt-spinner-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-20px); }
}
`;
