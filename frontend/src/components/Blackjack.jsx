import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { playSound, playWinSound } from '../utils/SoundManager';

const API = 'http://localhost:8000/api/Blackjack.php';
const BAL = 'http://localhost:8000/api/balance.php';

export default function Blackjack() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [balance, setBalance] = useState(0);
  const [bet, setBet] = useState(0);
  const [dealer_faceup, setFaceup] = useState(0);
  const [dealer_facedown, setFacedown] = useState(0);
  const [current_player_cards, setCurrentPlayerCards] = useState("");
  const [all_player_cards, setAllPlayerCards] = useState("");
  const [dealer_extra_cards, setDealerExtraCards] = useState("");
  const [all_dealer_extra_cards, setAllDealerExtraCards] = useState("");
  const [numHits, setNumHits] = useState(0);
  const [isFacedown, setisFacedown] = useState(true);
  const [result_message, setResultMessage] = useState("");
  const [isGameEnded, setGameEnd] = useState(false);
  const [cardsDealt, setCardsDealt] = useState(false);
  const [betZero, setBetZero] = useState(false);
  const [balanceLow, setBalanceLow] = useState(false);
  const [animatingCards, setAnimatingCards] = useState(false);
  const bustProcessedRef = useRef(false);
  const [showWinOverlay, setShowWinOverlay] = useState(false);
  const [showLoseOverlay, setShowLoseOverlay] = useState(false);
  const [showPushOverlay, setShowPushOverlay] = useState(false);
  const [showBlackjackOverlay, setShowBlackjackOverlay] = useState(false);
  const [particles, setParticles] = useState([]);
  const [cardHistory, setCardHistory] = useState([]);
  const [winStreak, setWinStreak] = useState(0);
  const [totalGamesPlayed, setTotalGamesPlayed] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  const createWinParticles = () => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 1 + Math.random() * 0.5
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 2000);
  };

  // Sound is now handled by SoundManager

  const formatBet = (num) => num.toString().padStart(3, "0");
  const increaseBet = () => { playSound('buttonClick'); setBet((prev) => Math.min(prev + 1, 999)); };
  const decreaseBet = () => { playSound('buttonClick'); setBet((prev) => Math.max(prev - 1, 0)); };

  const fetchGameData = async () => {
    try {
      const res = await fetch(API, { credentials: 'include' });
      const data = await res.json();
      if (data && typeof data === 'object') {
        if ('bet' in data) setBet(Number(data.bet) || 0);
        if ('dealer_faceup' in data) setFaceup(data.dealer_faceup);
        if ('dealer_facedown' in data) setFacedown(data.dealer_facedown);
        // Store all cards but don't display them yet
        if ('player_cards' in data) setAllPlayerCards(data.player_cards);
        if ('dealer_extra_cards' in data) setAllDealerExtraCards(data.dealer_extra_cards);
        // Don't automatically set current cards - only on deal
      }
      if (data?.error) {
        console.error(data.error);
        showMessage('Failed to load game info: ' + data.error);
      }
      return data;
    } catch (err) {
      console.error('Fetch error:', err);
      showMessage('Error connecting to server: ' + err.message);
      return null;
    }
  };

  const fetchBalance = async () => {
    //setBalance(1000);
    try {
      const res = await fetch(BAL, { method: "GET", credentials: "include" });
      const data = await res.json();
      if (data.ok) setBalance(data.balance);
    } catch (err) {
      console.error("Failed to fetch balance:", err);
    }
  };

  const setValues = async (overrideBet = bet) => {
    try {
      const response = await fetch(API, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bet: overrideBet }),
      });
      let data = null;
      try { data = await response.json(); } catch {}
      if (response.ok) {
        //showMessage('Initialized successfully');
      } else {
        if (data) console.error(data);
        //showMessage((data && (data.message || data.error)) || 'Failed to initialize');
      }
    } catch (err) {
      console.error(err);
      showMessage('Error connecting to server');
    }
  };

  const updateBalance = async () => {
    try {
      const response = await fetch(API, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hits: numHits }),
      });
      let data = null;
      try { data = await response.json(); } catch {}
      if (response.ok) {
        //showMessage('Updated balance successfully');
      } else {
        if (data) console.error(data);
        //showMessage((data && (data.message || data.error)) || 'Failed to update');
      }
    } catch (err) {
      console.error(err);
      showMessage('Error connecting to server');
    }
  };

  useEffect(() => {
    fetchGameData();
    fetchBalance();
    // Ensure game starts fresh - no cards dealt yet
    setCurrentPlayerCards("");
    setDealerExtraCards("");
    setCardsDealt(false);
    setGameEnd(false);
    // Show loading for 0.5 seconds
    setTimeout(() => setLoading(false), 500);
  }, []);

  // ---- Card component ----
  const Card = ({ number, faceUp = true, index = 0 }) => {
    const delay = `${index * 0.08}s`;
    if (!number || !faceUp) {
      return (
        <div className={`bj-card bj-back ${animatingCards ? "bj-deal" : ""}`} style={{ animationDelay: delay }}>
          <div className="bj-back-tex" />
        </div>
      );
    }

    // Validate card number (1-52)
    const cardNumber = parseInt(number);
    if (isNaN(cardNumber) || cardNumber < 1 || cardNumber > 52) {
      console.error('Invalid card number:', number);
      return null;
    }

    const cardnum = cardNumber - 1;
    const cardvalue = Math.floor(cardnum / 4) + 1;
    const suitIndex = cardnum % 4;
    const suits = ["spades", "hearts", "clubs", "diamonds"];
    const cardsuit = suits[suitIndex];
    const suitSymbol = { spades: "♠", hearts: "♥", clubs: "♣", diamonds: "♦" }[cardsuit] || "•";
    const red = cardsuit === "hearts" || cardsuit === "diamonds";
    
    const rankMap = { 1: "A", 11: "J", 12: "Q", 13: "K" };
    const rank = rankMap[cardvalue] || String(cardvalue);

    return (
      <div className={`bj-card ${red ? "bj-red" : "bj-blue"} bj-flip-in ${animatingCards ? "bj-deal" : ""}`} style={{ animationDelay: delay }}>
        <div className="bj-corner bj-tl">
          <div className="bj-rank">{rank}</div>
          <div className="bj-suit">{suitSymbol}</div>
        </div>
        <div className="bj-center">{suitSymbol}</div>
        <div className="bj-corner bj-br">
          <div className="bj-rank">{rank}</div>
          <div className="bj-suit">{suitSymbol}</div>
        </div>
      </div>
    );
  };

  const playerCardsCreate = useMemo(() => {
    const cards = current_player_cards.split(',').filter(s => s && s.trim());
    console.log('Current player cards state:', current_player_cards);
    console.log('Filtered cards array:', cards);
    console.log('Number of cards to display:', cards.length);
    return cards.map((element, index) => (
      <Card key={index} number={parseInt(element)} faceUp={true} index={index} />
    ));
  }, [current_player_cards, animatingCards]);

  const dealerCardsCreate = useMemo(() => {
    // Only show dealer's initial two cards until game ends
    const extra = isGameEnded ? (dealer_extra_cards || "").split(',').filter(s => s && s !== '0').map(s => parseInt(s)) : [];
    const cards = [dealer_faceup, dealer_facedown, ...extra].filter(n => n);
    return cards.map((num, index) => {
      if (index === 1 && isFacedown) {
        return <Card key={index} number={null} faceUp={false} index={index} />;
      }
      return <Card key={index} number={parseInt(num)} faceUp={true} index={index} />;
    });
  }, [dealer_faceup, dealer_facedown, dealer_extra_cards, isFacedown, isGameEnded, animatingCards]);

  // ---- Game logic ----
  function getDealerTotal() {
    // Only include extra cards if game has ended
    const cards = isGameEnded 
      ? dealer_extra_cards.split(",").filter(s => s && s.trim() && s !== '0') 
      : [];
    let total = 0;
    let numAces = 0;

    let faceup_value = Math.floor((parseInt(dealer_faceup)-1)/4) + 1;
    let facedown_value = Math.floor((parseInt(dealer_facedown)-1)/4) + 1;
    if (faceup_value > 10) {
        faceup_value = 10;
    }
    if (facedown_value > 10) {
        facedown_value = 10;
    }

    if ((faceup_value == 1 && facedown_value == 10) || (faceup_value == 10 && facedown_value == 1)) {
        return 21;
    }

    //add faceup value
    if (faceup_value == 1) {
        numAces++;
    } else {
        total += faceup_value;
    }

    //add facedown value
    if (facedown_value == 1) {
        numAces++;
    } else {
        total += facedown_value;
    }

    cards.forEach(element => {
      if (!element || element === '0') return;
      let e = Math.floor((parseInt(element)-1)/4)+1;
      if (e > 10) {
        e = 10;
      }
      if (e == 1) {
        numAces++;
      }
      else {
        total += e;
      }
    });

    while (numAces != 0) {
        if ((total + 11) > (21 - (numAces-1))) { //if adding 11 would bust, add 1 instead
            total += 1;
        } else {
            total += 11;
        }
        numAces--;
    }

    if (total > 21) {
        return "BUST";
    } else {
        return total;
    }
  }

  function getPlayerTotal() {
    const cards = current_player_cards.split(",").filter(s => s && s.trim() && s !== '0');
    let total = 0;
    let numAces = 0;

    cards.forEach(element => {
      let e = Math.floor((parseInt(element) - 1) / 4) + 1;
      if (e > 10) {
        e = 10;
      }
      if (e == 1) {
        numAces++;
      }
      else {
        total += e;
      }
    });

    
    
    while (numAces != 0) {
        if ((total + 11) > (21 - (numAces-1))) { //if adding 11 would bust, add 1 instead
            total += 1;
        } else {
            total += 11;
        }
        numAces--;
    }
    

    if (total > 21) {
        if (!isGameEnded && !bustProcessedRef.current) {
          bustProcessedRef.current = true;
          playerBusted();
        }
        return "BUST";
    }
    return total;
  }

  function hit() {
    playSound('cardDeal', 0.7);
    setAnimatingCards(true);
    setTimeout(() => setAnimatingCards(false), 600);
    const cards = all_player_cards.split(',').filter(c => c && c.trim());
    const nextCardIndex = numHits + 2;
    if (nextCardIndex < cards.length) {
      const newCard = cards[nextCardIndex];
      const updatedCards = current_player_cards + "," + newCard;
      setNumHits(numHits + 1);
      return updatedCards;
    }
    return current_player_cards;
  }

  async function deal() {
    setBetZero(false);
    setBalanceLow(false);
    bustProcessedRef.current = false;
    setNumHits(0); // Reset hit count
    if (bet === 0) {
      setBetZero(true);
      playSound('lose', 0.3);
    } else if (bet > balance) {
      setBalanceLow(true);
      playSound('lose', 0.4);
    } else {
      playSound('betPlaced');
      playSound('cardShuffle');
      setAnimatingCards(true);
      setTimeout(() => setAnimatingCards(false), 600);
      await setValues();
      const data = await fetchGameData();
      if (data && typeof data === 'object') {
        // Clean and parse player cards - ensure only first 2
        const rawCards = (data.player_cards || '').trim();
        const pcs = rawCards.split(',').filter(c => c && c.trim());
        const firstTwo = pcs.slice(0, 2);
        const twocs = firstTwo.join(',');
        
        console.log('Raw player cards from server:', data.player_cards);
        console.log('Parsed cards array:', pcs);
        console.log('First two cards:', firstTwo);
        console.log('Cards to set in state:', twocs);
        
        setFacedown(data.dealer_facedown);
        setFaceup(data.dealer_faceup);
        setCurrentPlayerCards(twocs); // Only first 2 cards
        setAllPlayerCards(rawCards); // Store all for later hits
        setDealerExtraCards(""); // Clear dealer extra cards on new deal
        setisFacedown(true);
        setCardsDealt(true);
        setGameEnd(false); // Ensure game is not ended
      }
    }
  }

  async function stand() {
    // Check if player is busted first
    const playerTotal = getPlayerTotal();
    if (playerTotal === "BUST") {
      // Player busted, handle as loss
      await playerBusted();
      return;
    }
    
    playSound('cardFlip', 0.6);
    await updateBalance();
    const data = await fetchGameData();
    if (data && typeof data === 'object') {
      setisFacedown(false);
      setResultMessage(data.result_message);
      setGameEnd(true);
      setDealerExtraCards(all_dealer_extra_cards);
      setTotalGamesPlayed(prev => prev + 1);
      
      // Handle win/lose overlays with epic animations
      setTimeout(() => {
        if (data.result_message.toLowerCase().includes('win') || data.result_message.toLowerCase().includes('you won')) {
          if (data.result_message.toLowerCase().includes('blackjack')) {
            playSound('winJackpot');
            setShowBlackjackOverlay(true);
            setTimeout(() => setShowBlackjackOverlay(false), 3000);
          } else {
            playWinSound(bet, bet);
            setShowWinOverlay(true);
            setTimeout(() => setShowWinOverlay(false), 2500);
          }
          setWinStreak(prev => prev + 1);
          createWinParticles();
        } else if (data.result_message.toLowerCase().includes('lose') || data.result_message.toLowerCase().includes('you lost') || data.result_message.toLowerCase().includes('bust')) {
          playSound('lose');
          setShowLoseOverlay(true);
          setTimeout(() => setShowLoseOverlay(false), 2500);
          setWinStreak(0);
        } else if (data.result_message.toLowerCase().includes('push') || data.result_message.toLowerCase().includes('tie')) {
          playSound('winSmall', 0.5);
          setShowPushOverlay(true);
          setTimeout(() => setShowPushOverlay(false), 2500);
        }
      }, 800);
    }
  }

  async function playerBusted() {
    await updateBalance();
    const data = await fetchGameData();
    if (data && typeof data === 'object') {
      setisFacedown(false);
      setResultMessage(data.result_message);
      setGameEnd(true);
      setDealerExtraCards("");
      setTotalGamesPlayed(prev => prev + 1);
      setWinStreak(0);
      
      setTimeout(() => {
        playSound('lose');
        setShowLoseOverlay(true);
        setTimeout(() => setShowLoseOverlay(false), 2500);
      }, 500);
    }
  }

  async function playAgain() {
    playSound('buttonClick');
    setBet(0);
    await setValues(0);
    setCurrentPlayerCards("");
    setDealerExtraCards("");
    setisFacedown(true);
    setResultMessage("");
    setGameEnd(false);
    setBetZero(false);
    setBalanceLow(false);
    setCardsDealt(false);
    setNumHits(0);
    bustProcessedRef.current = false;
    await fetchBalance();
  }

  // Loading Screen
  if (loading) {
    return (
      <div className="bj-loading-screen">
        <style>{baseCss}</style>
        <div className="bj-loading-content">
          <div className="bj-loading-cards">
            <div className="bj-loading-card bj-card-1">🂡</div>
            <div className="bj-loading-card bj-card-2">🂭</div>
            <div className="bj-loading-card bj-card-3">🃁</div>
            <div className="bj-loading-card bj-card-4">🃝</div>
          </div>
          <div className="bj-loading-title">Shuffling the Deck...</div>
          <div className="bj-loading-subtitle">Preparing your Blackjack table</div>
          <div className="bj-loading-spinner">
            <div className="bj-spinner-dot"></div>
            <div className="bj-spinner-dot"></div>
            <div className="bj-spinner-dot"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bj-screen">
      <style>{baseCss}</style>

      {/* Epic Win/Lose Overlays */}
      {showWinOverlay && (
        <div className="bj-overlay bj-win-overlay">
          <div className="bj-overlay-content">
            <div className="bj-confetti">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="bj-confetti-piece"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 0.8}s`,
                    fontSize: `${1.5 + Math.random()}rem`,
                  }}
                >
                  {["🎉", "✨", "💎", "⭐", "🌟", "💰", "🎊"][i % 7]}
                </div>
              ))}
            </div>
            <div className="bj-overlay-icon">🏆</div>
            <div className="bj-overlay-title">YOU WIN!</div>
            <div className="bj-overlay-subtitle">+${bet}</div>
          </div>
        </div>
      )}

      {showBlackjackOverlay && (
        <div className="bj-overlay bj-blackjack-overlay">
          <div className="bj-overlay-content">
            <div className="bj-confetti">
              {[...Array(40)].map((_, i) => (
                <div
                  key={i}
                  className="bj-confetti-piece"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 0.8}s`,
                    fontSize: `${2 + Math.random() * 1.5}rem`,
                  }}
                >
                  {["🎉", "✨", "💎", "⭐", "🌟", "💰", "🎊", "🃏", "♠️", "♥️"][i % 10]}
                </div>
              ))}
            </div>
            <div className="bj-overlay-icon">🎰</div>
            <div className="bj-overlay-title">BLACKJACK!</div>
            <div className="bj-overlay-subtitle">Epic Win! +${Math.floor(bet * 1.5)}</div>
          </div>
        </div>
      )}

      {showLoseOverlay && (
        <div className="bj-overlay bj-lose-overlay">
          <div className="bj-overlay-content">
            <div className="bj-mining">
              <div className="bj-miner">⛏️</div>
              <div className="bj-miner">⛏️</div>
              <div className="bj-miner">⛏️</div>
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="bj-diamond"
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
            <div className="bj-overlay-icon">😢</div>
            <div className="bj-overlay-title">DEALER WINS</div>
            <div className="bj-overlay-subtitle">-${bet}</div>
          </div>
        </div>
      )}

      {showPushOverlay && (
        <div className="bj-overlay bj-push-overlay">
          <div className="bj-overlay-content">
            <div className="bj-overlay-icon">🤝</div>
            <div className="bj-overlay-title">PUSH</div>
            <div className="bj-overlay-subtitle">Bet Returned</div>
          </div>
        </div>
      )}

      {/* Win Particles */}
      {particles.length > 0 && (
        <div className="bj-particles">
          {particles.map(p => (
            <div
              key={p.id}
              className="bj-particle"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`
              }}
            >💎</div>
          ))}
        </div>
      )}

      {/* Header - Poker Style */}
      <div className="bj-header">
        <div className="bj-header-brand" onClick={() => { playSound('buttonClick'); navigate("/LandingPage"); }}>
          <div className="bj-logo">🃏</div>
          <div className="bj-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>BLACKJACK</p>
          </div>
        </div>
        <div className="bj-header-stats">
          <div className="bj-stat-card">
            <div className="bj-stat-icon">💰</div>
            <div className="bj-stat-info">
              <div className="bj-stat-label">Balance</div>
              <div className="bj-stat-value">${balance.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="bj-main">
        <div className="bj-container">
          <div className="bj-header">
            <h2 className="bj-title">Blackjack</h2>
          </div>

          {!cardsDealt ? ( //before cards are dealt
            <div className="bj-bet-section">
              <div className="bj-bet-label">Place Your Bet</div>
              <div className="bj-bet-controls">
                <div className="bj-digital-screen">{formatBet(bet)}</div>
                <div className="bj-arrows">
                  <button className="bj-arrow-btn" onClick={increaseBet}>▲</button>
                  <button className="bj-arrow-btn" onClick={decreaseBet}>▼</button>
                </div>
              </div>
              
              {/* Quick Bet Chips */}
              <div className="bj-quick-bets">
                <div className="bj-quick-label">Quick Bet:</div>
                <div className="bj-chips">
                  <button className="bj-chip bj-chip-5" onClick={() => { playSound('chipSound', 0.6); setBet(Math.min(bet + 5, 999)); }}>
                    <span className="bj-chip-value">+5</span>
                  </button>
                  <button className="bj-chip bj-chip-10" onClick={() => { playSound('chipSound', 0.7); setBet(Math.min(bet + 10, 999)); }}>
                    <span className="bj-chip-value">+10</span>
                  </button>
                  <button className="bj-chip bj-chip-25" onClick={() => { playSound('chipSound', 0.75); setBet(Math.min(bet + 25, 999)); }}>
                    <span className="bj-chip-value">+25</span>
                  </button>
                  <button className="bj-chip bj-chip-50" onClick={() => { playSound('chipSound', 0.8); setBet(Math.min(bet + 50, 999)); }}>
                    <span className="bj-chip-value">+50</span>
                  </button>
                  <button className="bj-chip bj-chip-100" onClick={() => { playSound('chipSound', 0.85); setBet(Math.min(bet + 100, 999)); }}>
                    <span className="bj-chip-value">+100</span>
                  </button>
                </div>
              </div>
              
              <div className="bj-bet-actions">
                <button 
                  className="bj-btn bj-clear-btn" 
                  onClick={() => { playSound('buttonClick'); setBet(0); }}
                  disabled={animatingCards}
                >
                  Clear
                </button>
                <button 
                  className="bj-btn bj-primary bj-deal-btn" 
                  onClick={deal}
                  disabled={animatingCards}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  <span className="bj-btn-icon">🎴</span>
                  Deal Cards
                </button>
              </div>
              
              {betZero && <div className="bj-status bj-error bj-shake">Please enter a bet higher than 0!</div>}
              {balanceLow && <div className="bj-status bj-error bj-shake">Not enough points in your balance for that bet!</div>}

              {/* Back link */}
              <div style={{ textAlign: "center", marginTop: "16px" }}>
                <button
                  className="bj-back"
                  onClick={async () => {
                    playSound('buttonClick');
                    await playAgain();
                    navigate("/LandingPage");
                  }}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  ← Back to Games
                </button>
              </div>
            </div>
          ) : ( //after cards are dealt / after you click deal
            <div className="bj-game-section">
              {/* Dealer */}
              <div className="bj-seat">
                <div className="bj-label">Dealer {isGameEnded ? `: ${getDealerTotal()}` : ': ?'}</div>
                <div className="bj-hand">{dealerCardsCreate}</div>
              </div>

              {/* Player */}
              <div className="bj-seat">
                <div className="bj-label">Player: {getPlayerTotal()}</div>
                <div className="bj-hand">{playerCardsCreate}</div>
              </div>

              {/* Actions */}
              {isGameEnded ? ( //after game ended / after you click stand
                <div className="bj-actions">
                  <div className="bj-status bj-result bj-result-pulse">{result_message}</div>
                  <div className="bj-result-stats">
                    {winStreak > 1 && (
                      <div className="bj-streak-badge">
                        🔥 {winStreak} Win Streak!
                      </div>
                    )}
                  </div>
                  <button className="bj-btn bj-primary bj-play-again-btn" onClick={playAgain} onMouseEnter={() => playSound('buttonHover', 0.3)}>
                    <span className="bj-btn-icon">🔄</span>
                    Play Again
                  </button>
                  {/* Back link */}
                  <div style={{ textAlign: "center", marginTop: "16px" }}>
                    <button
                      className="bj-back"
                      onClick={async () => {
                        playSound('buttonClick');
                        await playAgain();
                        navigate("/LandingPage");
                      }}
                      onMouseEnter={() => playSound('buttonHover', 0.3)}
                    >
                      ← Back to Games
                    </button>
                  </div>
                </div>
              ) : ( //before game ended
                <div className="bj-actions">
                  <div className="bj-action-hint">Choose your move</div>
                  <div className="bj-btnrow">
                    <button 
                      className="bj-btn bj-hit bj-action-btn" 
                      onClick={() => setCurrentPlayerCards(hit())}
                      disabled={animatingCards}
                      onMouseEnter={() => playSound('buttonHover', 0.3)}
                    >
                      <span className="bj-btn-icon">👆</span>
                      <span>Hit</span>
                    </button>
                    <button 
                      className="bj-btn bj-stand bj-action-btn" 
                      onClick={stand}
                      disabled={animatingCards}
                      onMouseEnter={() => playSound('buttonHover', 0.3)}
                    >
                      <span className="bj-btn-icon">✋</span>
                      <span>Stand</span>
                    </button>
                  </div>
                  <div className="bj-game-tip">💡 Tip: Get as close to 21 as possible without going over!</div>
                </div>
              )}
            </div>
          )}

          {message && <div className="bj-status">{message}</div>}

          
        </div>
      </div>
    </div>
  );
}

const baseCss = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;overflow:hidden}

/* Loading Screen */
.bj-loading-screen{min-height:100vh;background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%);display:flex;align-items:center;justify-content:center;animation:fadeIn 0.5s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.bj-loading-content{text-align:center;color:#fff;animation:slideUp 0.6s ease}
@keyframes slideUp{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}
.bj-loading-cards{display:flex;gap:16px;justify-content:center;margin-bottom:32px;perspective:1000px}
.bj-loading-card{font-size:72px;animation:cardShuffle 2s ease-in-out infinite;filter:drop-shadow(0 0 30px rgba(139,92,246,0.8));transform-style:preserve-3d}
.bj-card-1{animation-delay:0s}
.bj-card-2{animation-delay:0.15s}
.bj-card-3{animation-delay:0.3s}
.bj-card-4{animation-delay:0.45s}
@keyframes cardShuffle{0%{transform:translateY(0) rotateY(0deg) scale(1);opacity:1}25%{transform:translateY(-30px) rotateY(90deg) scale(1.2);opacity:0.8}50%{transform:translateY(-40px) rotateY(180deg) scale(1.3);opacity:0.6}75%{transform:translateY(-30px) rotateY(270deg) scale(1.2);opacity:0.8}100%{transform:translateY(0) rotateY(360deg) scale(1);opacity:1}}
.bj-loading-title{font-size:36px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px;animation:titlePulse 2s ease-in-out infinite}
@keyframes titlePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.8;transform:scale(1.05)}}
.bj-loading-subtitle{font-size:16px;color:rgba(255,255,255,0.7);margin-bottom:24px;animation:subtitleFade 2s ease-in-out infinite}
@keyframes subtitleFade{0%,100%{opacity:0.7}50%{opacity:1}}
.bj-loading-spinner{display:flex;gap:12px;justify-content:center}
.bj-spinner-dot{width:12px;height:12px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border-radius:50%;animation:bounce 1.4s ease-in-out infinite;box-shadow:0 0 20px rgba(139,92,246,0.6)}
.bj-spinner-dot:nth-child(1){animation-delay:0s}
.bj-spinner-dot:nth-child(2){animation-delay:0.2s}
.bj-spinner-dot:nth-child(3){animation-delay:0.4s}
@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-20px)}}

.bj-screen{display:flex;flex-direction:column;min-height:100vh;max-height:100vh;background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%);position:relative;overflow:hidden}
.bj-screen::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,rgba(139,92,246,0.15),transparent 40%),radial-gradient(circle at 80% 70%,rgba(236,72,153,0.15),transparent 40%);pointer-events:none}

/* Epic Overlays */
.bj-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.85);backdrop-filter:blur(10px);animation:overlayFadeIn 0.3s ease}
@keyframes overlayFadeIn{from{opacity:0}to{opacity:1}}
.bj-overlay-content{text-align:center;animation:overlayBounce 0.6s cubic-bezier(0.68,-0.55,0.265,1.55);position:relative}
@keyframes overlayBounce{0%{transform:scale(0.3);opacity:0}100%{transform:scale(1);opacity:1}}
.bj-overlay-icon{font-size:100px;margin-bottom:20px;animation:iconSpin 0.8s ease;position:relative;z-index:2}
@keyframes iconSpin{0%{transform:rotate(0deg) scale(0)}50%{transform:rotate(180deg) scale(1.2)}100%{transform:rotate(360deg) scale(1)}}
.bj-overlay-title{font-size:56px;font-weight:900;letter-spacing:3px;margin-bottom:12px;text-shadow:0 0 30px currentColor;position:relative;z-index:2}
.bj-overlay-subtitle{font-size:28px;font-weight:700;opacity:0.9;position:relative;z-index:2}
.bj-win-overlay .bj-overlay-title{color:#10b981;text-shadow:0 0 30px #10b981}
.bj-win-overlay .bj-overlay-subtitle{color:#4ade80}
.bj-blackjack-overlay .bj-overlay-title{background:linear-gradient(135deg,#fbbf24,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 0 40px #fbbf24}
.bj-blackjack-overlay .bj-overlay-subtitle{color:#fbbf24}
.bj-lose-overlay .bj-overlay-title{color:#ef4444;text-shadow:0 0 30px #ef4444}
.bj-lose-overlay .bj-overlay-subtitle{color:#f87171}
.bj-push-overlay .bj-overlay-title{color:#3b82f6;text-shadow:0 0 30px #3b82f6}
.bj-push-overlay .bj-overlay-subtitle{color:#60a5fa}

/* Confetti Animation */
.bj-confetti{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}
.bj-confetti-piece{position:absolute;top:-10%;animation:bj-confetti-fall 3s linear infinite;user-select:none}
@keyframes bj-confetti-fall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(720deg);opacity:0}}

/* Mining Animation */
.bj-mining{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}
.bj-miner{position:absolute;font-size:2.5rem;animation:bj-mine 2s ease-in-out infinite;filter:drop-shadow(0 0 8px rgba(255,255,255,0.5))}
.bj-miner:nth-child(1){top:20%;left:15%;animation-delay:0s}
.bj-miner:nth-child(2){top:60%;right:20%;animation-delay:0.7s}
.bj-miner:nth-child(3){bottom:25%;left:25%;animation-delay:1.4s}
@keyframes bj-mine{0%,100%{transform:translateY(0) rotate(-15deg)}50%{transform:translateY(-20px) rotate(15deg)}}
.bj-diamond{position:absolute;animation:bj-diamond-float 3s ease-in-out infinite;filter:drop-shadow(0 0 10px rgba(147,51,234,0.8))}
@keyframes bj-diamond-float{0%,100%{transform:translateY(0) rotate(0deg);opacity:0.6}50%{transform:translateY(-30px) rotate(180deg);opacity:1}}

/* Win Particles */
.bj-particles{position:fixed;inset:0;pointer-events:none;z-index:9998}
.bj-particle{position:absolute;font-size:24px;animation:particleFloat 2s ease-out forwards;filter:drop-shadow(0 0 8px rgba(255,215,0,0.8))}
@keyframes particleFloat{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(-150px) rotate(720deg);opacity:0}}

/* Header - Poker Style */
.bj-header{background:rgba(0,0,0,0.4);backdrop-filter:blur(20px);border-bottom:1px solid rgba(139,92,246,0.3);padding:16px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;box-shadow:0 4px 20px rgba(0,0,0,0.3);position:relative;z-index:10}
.bj-header-brand{display:flex;align-items:center;gap:16px;cursor:pointer;transition:transform 0.3s}
.bj-header-brand:hover{transform:scale(1.05)}
.bj-logo{font-size:48px;filter:drop-shadow(0 0 20px rgba(139,92,246,0.8));animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.bj-brand-text h1{font-size:28px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:2px}
.bj-brand-text p{font-size:12px;color:rgba(255,255,255,0.6);text-transform:uppercase;letter-spacing:2px}
.bj-header-stats{display:flex;gap:16px;flex-wrap:wrap}
.bj-stat-card{background:rgba(139,92,246,0.15);border:2px solid rgba(139,92,246,0.3);border-radius:12px;padding:12px 20px;display:flex;align-items:center;gap:12px;transition:all 0.3s;backdrop-filter:blur(10px)}
.bj-stat-card:hover{background:rgba(139,92,246,0.25);border-color:rgba(139,92,246,0.5);transform:translateY(-2px)}
.bj-stat-icon{font-size:28px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.3))}
.bj-stat-info{display:flex;flex-direction:column}
.bj-stat-label{font-size:11px;color:rgba(255,255,255,0.6);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
.bj-stat-value{font-size:20px;font-weight:900;color:#10b981;text-shadow:0 0 15px rgba(16,185,129,0.5)}

.bj-main{flex:1;padding:12px;overflow-y:auto;background:radial-gradient(circle at center,rgba(139,92,246,0.08) 0%,transparent 70%);position:relative;z-index:1;display:flex;align-items:center;justify-content:center}
.bj-container{max-width:1200px;width:100%;background:rgba(0,0,0,0.25);border:2px solid rgba(139,92,246,0.3);border-radius:20px;padding:12px;box-shadow:0 15px 50px rgba(0,0,0,0.4);backdrop-filter:blur(20px)}

.bj-bet-section{display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px}
.bj-bet-label{font-size:18px;font-weight:800;color:#fff;text-shadow:0 0 10px rgba(255,255,255,0.3);letter-spacing:1px}
.bj-bet-controls{display:flex;flex-direction:column;align-items:center;gap:12px}
.bj-digital-screen{font-size:48px;font-weight:900;color:#4ade80;text-shadow:0 0 20px rgba(74,222,128,0.8);font-family:ui-monospace,Menlo,Consolas,monospace;padding:14px 36px;background:rgba(0,0,0,0.5);border:2px solid rgba(74,222,128,0.3);border-radius:12px;box-shadow:inset 0 2px 15px rgba(0,0,0,0.5)}
.bj-arrows{display:flex;gap:10px}
.bj-arrow-btn{width:50px;height:50px;border:none;border-radius:10px;background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%);color:#fff;font-size:20px;cursor:pointer;box-shadow:0 4px 15px rgba(139,92,246,0.4);transition:all 0.2s;font-weight:900}
.bj-arrow-btn:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(139,92,246,0.6)}
.bj-arrow-btn:active{transform:translateY(0)}
.bj-arrow-btn:disabled{opacity:0.5;cursor:not-allowed}

.bj-quick-bets{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}
.bj-quick-label{font-size:14px;color:rgba(255,255,255,0.7);font-weight:600}
.bj-chips{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.bj-chip{width:60px;height:60px;border-radius:50%;border:3px solid;cursor:pointer;position:relative;transition:all 0.3s;box-shadow:0 4px 15px rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center}
.bj-chip:hover{transform:translateY(-4px) scale(1.08);box-shadow:0 8px 20px rgba(0,0,0,0.6)}
.bj-chip:active{transform:translateY(-2px) scale(1.04)}
.bj-chip-value{font-size:14px;font-weight:900;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,0.5)}
.bj-chip-5{background:linear-gradient(135deg,#ef4444,#dc2626);border-color:#7f1d1d}
.bj-chip-10{background:linear-gradient(135deg,#3b82f6,#2563eb);border-color:#1e3a8a}
.bj-chip-25{background:linear-gradient(135deg,#10b981,#059669);border-color:#064e3b}
.bj-chip-50{background:linear-gradient(135deg,#f59e0b,#d97706);border-color:#78350f}
.bj-chip-100{background:linear-gradient(135deg,#8b5cf6,#7c3aed);border-color:#581c87}

.bj-bet-actions{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:100%}
.bj-clear-btn{background:linear-gradient(135deg,#64748b,#475569) !important;flex:0 0 auto}
.bj-deal-btn{background:linear-gradient(135deg,#10b981,#059669) !important;flex:1;min-width:180px;font-size:18px !important;padding:14px 28px !important}

.bj-game-section{display:flex;flex-direction:column;gap:16px;padding:12px}
.bj-seat{display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px;background:rgba(0,0,0,0.2);border-radius:16px;border:2px solid rgba(139,92,246,0.2)}
.bj-label{font-size:18px;font-weight:900;color:#fff;text-shadow:0 0 12px rgba(255,255,255,0.4);letter-spacing:0.5px}
.bj-hand{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;perspective:1000px}

.bj-card{width:70px;height:98px;background:#fff;border-radius:10px;box-shadow:0 8px 25px rgba(0,0,0,0.5);position:relative;overflow:hidden;transform-style:preserve-3d;color:#0b1324;flex-shrink:0;display:flex;flex-direction:column;justify-content:space-between;padding:7px;transition:transform 0.3s}
.bj-card:hover{transform:translateY(-6px) scale(1.04)}
.bj-back{background:linear-gradient(135deg,#1e3a8a 0%,#2563eb 100%)}
.bj-back-tex{position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.12) 0 10px,transparent 10px 20px),repeating-linear-gradient(-45deg,rgba(255,255,255,0.12) 0 10px,transparent 10px 20px)}
.bj-deal{animation:bj-deal 0.5s cubic-bezier(0.68,-0.55,0.265,1.55)}
@keyframes bj-deal{0%{transform:translateY(-80px) rotateY(90deg) scale(0.5);opacity:0}100%{transform:translateY(0) rotateY(0) scale(1);opacity:1}}
.bj-flip-in{animation:bj-flip 0.4s ease}
@keyframes bj-flip{0%{transform:rotateY(150deg) scale(0.8);opacity:0}100%{transform:rotateY(0) scale(1);opacity:1}}
.bj-red,.bj-red .bj-rank,.bj-red .bj-suit,.bj-red .bj-center{color:#dc2626}
.bj-blue,.bj-blue .bj-rank,.bj-blue .bj-suit,.bj-blue .bj-center{color:#1e3a8a}
.bj-corner{position:absolute;display:flex;flex-direction:column;align-items:center;font-weight:900;line-height:1}
.bj-tl{top:7px;left:7px}
.bj-br{bottom:7px;right:7px;transform:rotate(180deg)}
.bj-rank{font-size:17px}
.bj-suit{font-size:14px}
.bj-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:30px;opacity:0.2;font-weight:900}

.bj-actions{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.bj-action-hint{font-size:16px;color:rgba(255,255,255,0.7);font-weight:600;text-align:center}
.bj-btnrow{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;width:100%}
.bj-btn{padding:12px 20px;border:none;border-radius:12px;font-weight:900;letter-spacing:0.8px;color:#fff;cursor:pointer;box-shadow:0 4px 15px rgba(0,0,0,0.4);transition:all 0.2s;font-size:16px;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:8px}
.bj-btn:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,0.5)}
.bj-btn:active{transform:translateY(0)}
.bj-btn:disabled{opacity:0.5;cursor:not-allowed;transform:none}
.bj-btn-icon{font-size:20px}
.bj-primary{background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)}
.bj-hit{background:linear-gradient(135deg,#10b981 0%,#059669 100%)}
.bj-stand{background:linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)}
.bj-action-btn{flex:1;min-width:120px;padding:16px 24px !important;font-size:18px !important}
.bj-play-again-btn{min-width:180px;font-size:18px !important;padding:16px 32px !important}

.bj-game-tip{font-size:13px;color:rgba(255,255,255,0.5);text-align:center;font-style:italic}

.bj-result-stats{display:flex;flex-direction:column;align-items:center;gap:10px;margin:12px 0}
.bj-streak-badge{padding:10px 20px;background:linear-gradient(135deg,#fbbf24,#f59e0b);border-radius:20px;font-size:18px;font-weight:900;color:#000;box-shadow:0 4px 15px rgba(251,191,36,0.5);animation:badgePulse 1.5s ease-in-out infinite}
@keyframes badgePulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}

.bj-status{margin-top:10px;background:rgba(74,222,128,0.2);color:#4ade80;border:2px solid rgba(74,222,128,0.4);border-radius:12px;padding:10px 16px;text-align:center;font-weight:800;font-size:14px}
.bj-status.bj-error{background:rgba(239,68,68,0.2);color:#ef4444;border-color:rgba(239,68,68,0.4)}
.bj-status.bj-result{background:rgba(251,191,36,0.2);color:#fbbf24;border-color:rgba(251,191,36,0.4);font-size:24px;padding:16px;margin:16px 0}
.bj-result-pulse{animation:resultPulse 1s ease-in-out 2}
@keyframes resultPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
.bj-shake{animation:shake 0.5s ease}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}

.bj-back{display:inline-block;margin-top:6px;color:rgba(255,255,255,0.8);text-decoration:none;font-weight:800;cursor:pointer;background:none;padding:8px 16px;font-size:14px;border:none;transition:all 0.3s;border-radius:6px}
.bj-back:hover{color:#fff;background:rgba(139,92,246,0.2)}

@media (max-width: 768px){
  .bj-header{padding:12px 16px}
  .bj-logo{font-size:36px}
  .bj-brand-text h1{font-size:20px}
  .bj-brand-text p{font-size:10px}
  .bj-stat-icon{font-size:24px}
  .bj-stat-value{font-size:18px}
  .bj-main{padding:8px}
  .bj-container{padding:8px}
  .bj-bet-section{gap:8px;padding:8px}
  .bj-game-section{gap:12px;padding:8px}
  .bj-card{width:60px;height:84px}
  .bj-digital-screen{font-size:36px;padding:10px 24px}
  .bj-chip{width:52px;height:52px}
  .bj-chip-value{font-size:12px}
  .bj-overlay-title{font-size:40px}
  .bj-overlay-subtitle{font-size:20px}
}

@media (max-width: 480px){
  .bj-header{padding:10px 12px}
  .bj-logo{font-size:32px}
  .bj-brand-text h1{font-size:18px}
  .bj-brand-text p{font-size:9px}
  .bj-header-brand{gap:12px}
  .bj-main{padding:6px}
  .bj-container{padding:6px}
  .bj-bet-section{gap:6px;padding:6px}
  .bj-game-section{gap:10px;padding:6px}
  .bj-card{width:52px;height:72px}
  .bj-digital-screen{font-size:28px;padding:8px 20px}
  .bj-chip{width:46px;height:46px}
  .bj-chip-value{font-size:11px}
  .bj-btn{padding:10px 16px;font-size:14px}
}
`;
