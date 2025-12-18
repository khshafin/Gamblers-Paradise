import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { playSound, playWinSound } from '../utils/SoundManager'; // SOUND: Import sound functions

const API_URL = "http://localhost:8000/api/";


// dice dice dice
/**
 * 3D Dice Component - Realistic 3D cube with all 6 faces
 */
function Dice3D({ value, rolling, side, settled }) {
  // Map dice values to 3D rotation
  const getRotation = (val) => {
    switch(val) {
      case 1: return 'rotateX(0deg) rotateY(0deg)';
      case 2: return 'rotateX(0deg) rotateY(180deg)';
      case 3: return 'rotateX(0deg) rotateY(-90deg)';
      case 4: return 'rotateX(0deg) rotateY(90deg)';
      case 5: return 'rotateX(-90deg) rotateY(0deg)';
      case 6: return 'rotateX(90deg) rotateY(0deg)';
      default: return 'rotateX(0deg) rotateY(0deg)';
    }
  };

  const renderPips = (faceValue) => {
    const pips = [];
    const positions = {
      1: [[50, 50]],
      2: [[25, 25], [75, 75]],
      3: [[25, 25], [50, 50], [75, 75]],
      4: [[25, 25], [75, 25], [25, 75], [75, 75]],
      5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
      6: [[25, 25], [75, 25], [25, 50], [75, 50], [25, 75], [75, 75]]
    };

    (positions[faceValue] || []).forEach(([x, y], i) => {
      pips.push(
        <div
          key={i}
          className="pip-3d"
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      );
    });
    return pips;
  };

  return (
    <div className={`dice-container-3d dice-${side} ${rolling ? 'rolling' : ''} ${settled ? 'settled' : ''}`}>
      <div className="dice-3d" style={{ transform: rolling ? '' : getRotation(value) }}>
        <div className="face front">{renderPips(1)}</div>
        <div className="face back">{renderPips(2)}</div>
        <div className="face right">{renderPips(3)}</div>
        <div className="face left">{renderPips(4)}</div>
        <div className="face top">{renderPips(5)}</div>
        <div className="face bottom">{renderPips(6)}</div>
      </div>
    </div>
  );
}

/**
 * Enhanced Dice Game - Best Visually Appealing Dice Game Ever
 */
export default function DiceGame() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [bet, setBet] = useState("higher");
  const [wager, setWager] = useState("");
  const [rolling, setRolling] = useState(false);
  const [settled, setSettled] = useState(false);
  const [showDice, setShowDice] = useState(false);
  const [d1, setD1] = useState(1);
  const [d2, setD2] = useState(6);
  const [result, setResult] = useState(null);
  const [balance, setBalance] = useState(null);
  const [msg, setMsg] = useState("");
  const [toast, setToast] = useState(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [winStreak, setWinStreak] = useState(0);
  const [lastRolls, setLastRolls] = useState([]);

  useEffect(() => {
    fetchBalance();
    // Show loading for max 600ms
    setTimeout(() => setLoading(false), 500);
  }, []);

  const fetchBalance = async () => {
    try {
      const res = await fetch(`${API_URL}balance.php`, { 
        method: "POST",
        credentials: "include" 
      });
      
      if (!res.ok) {
        console.error("Balance fetch failed with status:", res.status);
        setMsg(`Failed to load balance (Status: ${res.status})`);
        return;
      }
      
      const text = await res.text();
      console.log("Balance response:", text);
      
      let json;
      try {
        json = JSON.parse(text);
      } catch (parseErr) {
        console.error("Failed to parse balance response:", text);
        setMsg("Invalid response from server");
        return;
      }
      
      if (json.ok && typeof json.balance !== 'undefined') {
        setBalance(Number(json.balance));
        setMsg(""); // Clear any error messages
      } else {
        console.error("Balance response not ok:", json);
        setMsg(json.message || "Failed to fetch balance");
        // Retry after 2 seconds if auth issue
        if (json.message?.includes("auth") || json.message?.includes("login")) {
          setTimeout(fetchBalance, 2000);
        }
      }
    } catch (err) {
      console.error("Balance fetch error:", err);
      setMsg("Network error - retrying...");
      // Retry after 2 seconds
      setTimeout(fetchBalance, 2000);
    }
  };

  const showToast = (icon, message) => {
    setToast({ icon, message });
    setTimeout(() => setToast(null), 2500);
  };

  const quickBet = (amount) => {
    playSound('buttonClick'); // SOUND: Quick bet button click
    if (balance === null) {
      showToast("⏳", "Loading balance...");
      playSound('lose', 0.3); // SOUND: Error sound
      return;
    }
    if (amount === "max") {
      setWager(balance.toString());
    } else {
      setWager(amount.toString());
    }
  };

  const play = async (e) => {
    e.preventDefault();
    if (rolling) return;
    setMsg("");
    setResult(null);
    setShowOverlay(false);

    const w = parseInt(wager, 10);
    if (!w || w <= 0) {
      setMsg("Enter a valid wager");
      showToast("⚠️", "Enter a valid wager");
      playSound('lose', 0.3); // SOUND: Error sound
      return;
    }
    if (balance === null) {
      setMsg("Loading balance...");
      showToast("⏳", "Loading balance...");
      playSound('lose', 0.3); // SOUND: Error sound
      return;
    }
    if (w > balance) {
      setMsg("Insufficient balance");
      showToast("❌", "Insufficient balance");
      playSound('lose', 0.4); // SOUND: Insufficient funds sound
      return;
    }

    const betNames = { higher: "Higher (8-12)", lower: "Lower (2-6)", seven: "Seven (7)" };
    showToast("🎲", `Bet $${w} on ${betNames[bet]}`);
    playSound('betPlaced'); // SOUND: Bet placed sound

    setRolling(true);
    setSettled(false);
    setShowDice(true);

    // SOUND: Play dice roll sound
    playSound('diceRoll');

    // Animate dice rolling
    const interval = setInterval(() => {
      setD1(Math.floor(Math.random() * 6) + 1);
      setD2(Math.floor(Math.random() * 6) + 1);
    }, 100);

    setTimeout(async () => {
      clearInterval(interval);

      // Make request
      const formData = new FormData();
      formData.append("bet", bet);
      formData.append("wager", w);
      try {
        const resp = await fetch(`${API_URL}dice_play.php`, {
          method: "POST",
          body: formData,
          credentials: "include"
        });
        const data = await resp.json();
        if (data.ok) {
          setD1(data.d1);
          setD2(data.d2);
          setResult(data);
          setBalance((prev) => prev + data.payout);
          setWager("");
          
          // SOUND: Play result sound based on outcome
          if (data.payout > 0) {
            playWinSound(data.payout, w); // SOUND: Smart win sound based on multiplier
            setWinStreak(prev => prev + 1);
            showToast("🎉", data.message);
          } else {
            playSound('lose'); // SOUND: Lose sound
            setWinStreak(0);
            showToast("💔", data.message);
          }
          
          // Update last rolls
          setLastRolls(prev => [{ d1: data.d1, d2: data.d2, sum: data.sum, win: data.payout > 0 }, ...prev.slice(0, 4)]);
          
          // Settle dice to sides after bounce
          setTimeout(() => setSettled(true), 1800);
          
          // Show overlay after brief delay
          setTimeout(() => setShowOverlay(true), 2800);
        } else {
          setMsg(data.message || "Something went wrong");
          showToast("❌", data.message || "Error");
          playSound('lose', 0.4); // SOUND: Error sound
        }
      } catch (err) {
        setMsg("Network error");
        showToast("⚠️", "Network error");
        playSound('lose', 0.4); // SOUND: Error sound
      }
      setRolling(false);
    }, 2500);
  };

  const closeOverlay = () => {
    playSound('buttonClick'); // SOUND: Overlay close click
    setShowOverlay(false);
    setResult(null);
    setSettled(false);
    setShowDice(false);
  };

  // Loading Screen
  if (loading) {
    return (
      <>
        <style>{`
          .dc-loading-screen {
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
          .dc-loading-content {
            text-align: center;
            color: #fff;
            animation: slideUp 0.6s ease;
          }
          @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .dc-loading-dice {
            display: flex;
            gap: 24px;
            justify-content: center;
            margin-bottom: 32px;
          }
          .dc-loading-die {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #8b5cf6, #6366f1);
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            animation: diceRoll 1.5s ease-in-out infinite;
            box-shadow: 0 0 30px rgba(139, 92, 246, 0.6);
          }
          .dc-loading-die:nth-child(1) { animation-delay: 0s; }
          .dc-loading-die:nth-child(2) { animation-delay: 0.3s; }
          @keyframes diceRoll {
            0%, 100% { transform: rotate(0deg) scale(1); }
            25% { transform: rotate(90deg) scale(1.1); }
            50% { transform: rotate(180deg) scale(1); }
            75% { transform: rotate(270deg) scale(1.1); }
          }
          .dc-loading-title {
            font-size: 36px;
            font-weight: 900;
            letter-spacing: 2px;
            background: linear-gradient(135deg, #8b5cf6, #ec4899);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 8px;
            animation: pulse 2s ease-in-out infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
          .dc-loading-subtitle {
            font-size: 16px;
            color: rgba(255, 255, 255, 0.7);
            margin-bottom: 24px;
          }
          .dc-loading-messages {
            margin-bottom: 32px;
          }
          .dc-loading-message {
            font-size: 16px;
            color: rgba(255, 255, 255, 0.8);
            margin: 8px 0;
            animation: messageFade 3s ease-in-out infinite;
          }
          .dc-loading-message:nth-child(1) { animation-delay: 0s; }
          .dc-loading-message:nth-child(2) { animation-delay: 1s; }
          .dc-loading-message:nth-child(3) { animation-delay: 2s; }
          @keyframes messageFade {
            0%, 33%, 100% { opacity: 0.4; transform: translateX(0); }
            16% { opacity: 1; transform: translateX(5px); }
          }
          .dc-loading-spinner {
            display: flex;
            gap: 12px;
            justify-content: center;
          }
          .dc-spinner-dot {
            width: 12px;
            height: 12px;
            background: linear-gradient(135deg, #8b5cf6, #ec4899);
            border-radius: 50%;
            animation: bounce 1.4s ease-in-out infinite;
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);
          }
          .dc-spinner-dot:nth-child(1) { animation-delay: 0s; }
          .dc-spinner-dot:nth-child(2) { animation-delay: 0.2s; }
          .dc-spinner-dot:nth-child(3) { animation-delay: 0.4s; }
          @keyframes bounce {
            0%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-20px); }
          }
        `}</style>
        <div className="dc-loading-screen">
          <div className="dc-loading-content">
            <div className="dc-loading-dice">
              <div className="dc-loading-die">🎲</div>
              <div className="dc-loading-die">🎲</div>
            </div>
            <div className="dc-loading-title">Rolling the Dice...</div>
            <div className="dc-loading-subtitle">Get ready to win big!</div>
            <div className="dc-loading-messages">
              <div className="dc-loading-message">🎲 Shaking the dice</div>
              <div className="dc-loading-message">🎯 Setting the table</div>
              <div className="dc-loading-message">💰 Ready to roll!</div>
            </div>
            <div className="dc-loading-spinner">
              <div className="dc-spinner-dot"></div>
              <div className="dc-spinner-dot"></div>
              <div className="dc-spinner-dot"></div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .dc-screen {
          min-height: 100vh;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
          display: flex;
          flex-direction: column;
          color: #fff;
          animation: screenFadeIn 0.6s ease;
        }
        @keyframes screenFadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        
        /* Header - Poker Style */
        .dc-header {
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
        .dc-header-brand {
          display: flex;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: transform 0.3s;
        }
        .dc-header-brand:hover {
          transform: scale(1.05);
        }
        .dc-logo {
          font-size: 48px;
          filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.8));
          animation: dc-float 3s ease-in-out infinite;
        }
        @keyframes dc-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .dc-brand-text h1 {
          font-size: 28px;
          font-weight: 900;
          letter-spacing: 2px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 2px;
        }
        .dc-brand-text p {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        .dc-header-stats {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .dc-stat-card {
          background: rgba(139, 92, 246, 0.15);
          border: 2px solid rgba(139, 92, 246, 0.3);
          border-radius: 16px;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.3s;
          backdrop-filter: blur(10px);
        }
        .dc-stat-card:hover {
          background: rgba(139, 92, 246, 0.25);
          border-color: rgba(139, 92, 246, 0.5);
          transform: translateY(-2px);
        }
        .dc-stat-icon {
          font-size: 32px;
          filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
        }
        .dc-stat-label {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.6);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 4px;
        }
        .dc-stat-value {
          font-size: 24px;
          font-weight: 900;
          color: #ffd700;
          text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
          transition: all 0.3s;
        }
        .dc-pulse {
          animation: dc-pulse 0.5s ease;
        }
        @keyframes dc-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); color: #ffed4e; }
        }
        
        /* Main Content */
        .dc-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          gap: 2rem;
        }
        
        /* Game Table */
        .dc-table {
          position: relative;
          background: radial-gradient(circle at center, #1a5f3a 0%, #0d3d24 100%);
          border: 12px solid #8b4513;
          border-radius: 24px;
          padding: 2rem;
          box-shadow: 
            0 0 0 4px #654321,
            0 20px 60px rgba(0, 0, 0, 0.5),
            inset 0 2px 20px rgba(0, 0, 0, 0.3);
          max-width: 800px;
          width: 90%;
        }
        .dc-table-inner {
          background: radial-gradient(circle at 30% 40%, rgba(26, 95, 58, 0.8), rgba(13, 61, 36, 0.95));
          border-radius: 16px;
          padding: 2rem;
          border: 2px dashed rgba(255, 215, 0, 0.2);
        }
        
        /* Title */
        .dc-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 1.5rem;
          background: linear-gradient(45deg, #ffd700, #ffed4e, #ffe55c, #ffd700);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: dc-glow 2s ease-in-out infinite, dc-gradient-shift 3s ease infinite;
          filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.4));
        }
        @keyframes dc-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.4)); }
          50% { filter: drop-shadow(0 0 25px rgba(255, 215, 0, 0.8)); }
        }
        @keyframes dc-gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        /* Bet Selection */
        .dc-bet-section {
          margin-bottom: 2rem;
        }
        .dc-bet-label {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #ffd700;
        }
        .dc-bet-options {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .dc-bet-chip {
          position: relative;
          background: linear-gradient(135deg, #4a5568 0%, #3a4556 50%, #2d3748 100%);
          border: 3px solid #718096;
          padding: 1rem 1.5rem;
          border-radius: 16px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          min-width: 140px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2), inset 0 1px 3px rgba(255, 255, 255, 0.1);
        }
        .dc-bet-chip input { display: none; }
        .dc-bet-chip:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 8px 20px rgba(255, 215, 0, 0.3), 0 4px 10px rgba(0, 0, 0, 0.2);
          border-color: #9ca3af;
        }
        .dc-bet-chip.active {
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #ffd700 100%);
          border-color: #ff8c00;
          color: #000;
          box-shadow: 
            0 0 30px rgba(255, 215, 0, 0.7), 
            0 0 50px rgba(255, 215, 0, 0.4),
            0 8px 25px rgba(255, 165, 0, 0.5),
            inset 0 0 20px rgba(255, 255, 255, 0.4),
            inset 0 2px 4px rgba(255, 255, 255, 0.6);
          animation: dc-pulse 1.5s ease-in-out infinite;
          transform: scale(1.05);
        }
        @keyframes dc-pulse {
          0%, 100% { transform: scale(1.05); box-shadow: 0 0 30px rgba(255, 215, 0, 0.7), 0 8px 25px rgba(255, 165, 0, 0.5); }
          50% { transform: scale(1.08); box-shadow: 0 0 50px rgba(255, 215, 0, 1), 0 10px 30px rgba(255, 165, 0, 0.7); }
        }
        .dc-bet-emoji {
          font-size: 1.5rem;
        }
        .dc-bet-name {
          font-size: 0.95rem;
          font-weight: 800;
        }
        .dc-bet-range {
          font-size: 0.75rem;
          opacity: 0.8;
        }
        
        /* Wager Input */
        .dc-wager-section {
          margin-bottom: 2rem;
        }
        .dc-wager-label {
          text-align: center;
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #ffd700;
        }
        .dc-quick-bets {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }
        .dc-quick-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 215, 0, 0.3);
          color: #fff;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.2s ease;
        }
        .dc-quick-btn:hover {
          background: rgba(255, 215, 0, 0.2);
          border-color: #ffd700;
          transform: scale(1.05);
        }
        .dc-wager-input-group {
          display: flex;
          gap: 1rem;
          max-width: 500px;
          margin: 0 auto;
        }
        .dc-input {
          flex: 1;
          background: rgba(0, 0, 0, 0.3);
          border: 2px solid rgba(255, 215, 0, 0.3);
          color: #fff;
          padding: 1rem;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 700;
          text-align: center;
        }
        .dc-input:focus {
          outline: none;
          border-color: #ffd700;
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
        }
        .dc-roll-btn {
          background: linear-gradient(135deg, #ff6b6b 0%, #ff5252 50%, #ee5a6f 100%);
          border: none;
          color: #fff;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 900;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 
            0 4px 15px rgba(255, 107, 107, 0.5),
            0 2px 8px rgba(255, 82, 82, 0.3),
            inset 0 1px 3px rgba(255, 255, 255, 0.3);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .dc-roll-btn:hover:not(:disabled) {
          transform: scale(1.08) translateY(-2px);
          box-shadow: 
            0 8px 30px rgba(255, 107, 107, 0.7),
            0 4px 15px rgba(255, 82, 82, 0.5),
            inset 0 1px 3px rgba(255, 255, 255, 0.4);
          background: linear-gradient(135deg, #ff5252 0%, #ff4040 50%, #ee4a5f 100%);
        }
        .dc-roll-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        /* Dice Area */
        .dc-dice-area {
          display: flex;
          gap: 2rem;
          justify-content: center;
          align-items: center;
          margin: 2rem 0;
          min-height: 140px;
          position: relative;
          overflow: visible;
        }
        .dc-die {
          width: 120px;
          height: 120px;
          background: linear-gradient(145deg, #ffffff, #f5f5f5, #e8e8e8);
          border-radius: 20px;
          position: relative;
          box-shadow: 
            0 10px 30px rgba(0, 0, 0, 0.3),
            0 5px 15px rgba(0, 0, 0, 0.2),
            inset 0 -2px 8px rgba(0, 0, 0, 0.1),
            inset 0 2px 8px rgba(255, 255, 255, 0.9),
            inset -2px 0 8px rgba(0, 0, 0, 0.05),
            inset 2px 0 8px rgba(255, 255, 255, 0.5);
          transform-style: preserve-3d;
          transition: all 0.3s ease;
          opacity: 0;
          pointer-events: none;
        }
        .dc-die.dc-visible {
          opacity: 1;
          pointer-events: auto;
        }
        .dc-die:nth-child(1) {
          z-index: 1;
        }
        .dc-die:nth-child(3) {
          z-index: 1;
        }
        .dc-die:hover {
          transform: scale(1.05) rotateX(5deg) rotateY(5deg);
          box-shadow: 
            0 15px 40px rgba(0, 0, 0, 0.4),
            0 8px 20px rgba(0, 0, 0, 0.25),
            inset 0 -2px 8px rgba(0, 0, 0, 0.1),
            inset 0 2px 8px rgba(255, 255, 255, 0.9);
        }
        .dc-die.dc-rolling {
          position: fixed;
          z-index: 1000;
          animation-delay: 0s;
        }
        .dc-die.dc-rolling:nth-child(1) {
          animation: dc-dice-materialize-left 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0s, 
                     dc-dance-left 3s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s;
        }
        .dc-die.dc-rolling:nth-child(3) {
          animation: dc-dice-materialize-right 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0s,
                     dc-dance-right 3s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s;
        }
        @keyframes dc-dice-materialize-left {
          0% {
            left: calc(50% - 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
            filter: brightness(5) blur(10px);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.3) rotate(180deg);
            filter: brightness(2) blur(3px);
            opacity: 0.8;
          }
          100% {
            left: calc(50% - 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(1) rotate(360deg);
            opacity: 1;
            filter: brightness(1) blur(0px);
          }
        }
        @keyframes dc-dice-materialize-right {
          0% {
            left: calc(50% + 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
            filter: brightness(5) blur(10px);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.3) rotate(-180deg);
            filter: brightness(2) blur(3px);
            opacity: 0.8;
          }
          100% {
            left: calc(50% + 80px);
            top: 50%;
            transform: translate(-50%, -50%) scale(1) rotate(-360deg);
            opacity: 1;
            filter: brightness(1) blur(0px);
          }
        }
        @keyframes dc-dance-left {
          0% {
            left: calc(50% - 80px);
            top: 50%;
            transform: translate(-50%, -50%) rotate(360deg) scale(1);
          }
          10% {
            left: 20%;
            top: 20%;
            transform: translate(-50%, -50%) rotate(540deg) scale(1.7);
          }
          20% {
            left: 60%;
            top: 30%;
            transform: translate(-50%, -50%) rotate(720deg) scale(1.5);
          }
          30% {
            left: 30%;
            top: 60%;
            transform: translate(-50%, -50%) rotate(900deg) scale(1.8);
          }
          40% {
            left: 70%;
            top: 50%;
            transform: translate(-50%, -50%) rotate(1080deg) scale(1.6);
          }
          50% {
            left: 40%;
            top: 25%;
            transform: translate(-50%, -50%) rotate(1260deg) scale(1.9);
          }
          60% {
            left: 65%;
            top: 65%;
            transform: translate(-50%, -50%) rotate(1440deg) scale(1.5);
          }
          70% {
            left: 35%;
            top: 40%;
            transform: translate(-50%, -50%) rotate(1620deg) scale(1.7);
          }
          80% {
            left: 55%;
            top: 55%;
            transform: translate(-50%, -50%) rotate(1800deg) scale(1.4);
          }
          90% {
            left: 45%;
            top: 45%;
            transform: translate(-50%, -50%) rotate(1980deg) scale(1.2);
          }
          100% {
            left: 50%;
            top: 50%;
            transform: translate(calc(-50% - 80px), -50%) rotate(2160deg) scale(1.0);
          }
        }
        @keyframes dc-dance-right {
          0% {
            left: calc(50% + 80px);
            top: 50%;
            transform: translate(-50%, -50%) rotate(-360deg) scale(1);
          }
          10% {
            left: 70%;
            top: 25%;
            transform: translate(-50%, -50%) rotate(-540deg) scale(1.6);
          }
          20% {
            left: 35%;
            top: 35%;
            transform: translate(-50%, -50%) rotate(-720deg) scale(1.8);
          }
          30% {
            left: 65%;
            top: 55%;
            transform: translate(-50%, -50%) rotate(-900deg) scale(1.5);
          }
          40% {
            left: 25%;
            top: 45%;
            transform: translate(-50%, -50%) rotate(-1080deg) scale(1.7);
          }
          50% {
            left: 55%;
            top: 30%;
            transform: translate(-50%, -50%) rotate(-1260deg) scale(1.9);
          }
          60% {
            left: 30%;
            top: 70%;
            transform: translate(-50%, -50%) rotate(-1440deg) scale(1.6);
          }
          70% {
            left: 60%;
            top: 40%;
            transform: translate(-50%, -50%) rotate(-1620deg) scale(1.5);
          }
          80% {
            left: 40%;
            top: 60%;
            transform: translate(-50%, -50%) rotate(-1800deg) scale(1.3);
          }
          90% {
            left: 52%;
            top: 48%;
            transform: translate(-50%, -50%) rotate(-1980deg) scale(1.1);
          }
          100% {
            left: 50%;
            top: 50%;
            transform: translate(calc(-50% + 80px), -50%) rotate(-2160deg) scale(1.0);
          }
        }
        .dc-die.dc-winner {
          animation: dc-winner-glow 1s ease-in-out infinite;
        }
        @keyframes dc-winner-glow {
          0%, 100% { 
            box-shadow: 
              0 10px 30px rgba(0, 0, 0, 0.3),
              0 0 20px rgba(255, 215, 0, 0.4),
              0 0 40px rgba(255, 215, 0, 0.2),
              inset 0 -2px 8px rgba(0, 0, 0, 0.1),
              inset 0 2px 8px rgba(255, 255, 255, 0.8);
            transform: scale(1.05);
          }
          50% { 
            box-shadow: 
              0 10px 30px rgba(0, 0, 0, 0.3),
              0 0 40px rgba(255, 215, 0, 0.8),
              0 0 60px rgba(255, 215, 0, 0.4),
              inset 0 -2px 8px rgba(0, 0, 0, 0.1),
              inset 0 2px 8px rgba(255, 255, 255, 0.8);
            transform: scale(1.08);
          }
        }
        
        /* 3D Dice Container */
        .dice-container-3d {
          position: fixed;
          width: 200px;
          height: 200px;
          perspective: 1200px;
          z-index: 1000;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .dice-left {
          left: 20%;
          top: 50%;
        }
        .dice-right {
          right: 20%;
          top: 50%;
        }
        
        /* Settled position - on sides of the table */
        .dice-left.settled {
          left: calc(50% - 450px);
          top: 50%;
        }
        .dice-right.settled {
          right: calc(50% - 450px);
          top: 50%;
        }
        
        /* 3D Dice Cube */
        .dice-3d {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .dice-container-3d.rolling .dice-3d {
          animation: dice-roll-3d 0.3s linear infinite;
        }
        
        @keyframes dice-roll-3d {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(720deg) rotateY(720deg) rotateZ(360deg); }
        }
        
        /* Dice Faces */
        .face {
          position: absolute;
          width: 200px;
          height: 200px;
          background: linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%);
          border: 2px solid #ddd;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          backface-visibility: visible;
          box-shadow: 
            inset 0 5px 15px rgba(255, 255, 255, 0.9),
            inset 0 -5px 15px rgba(0, 0, 0, 0.1),
            0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .face.front  { transform: translateZ(100px); }
        .face.back   { transform: rotateY(180deg) translateZ(100px); }
        .face.right  { transform: rotateY(90deg) translateZ(100px); }
        .face.left   { transform: rotateY(-90deg) translateZ(100px); }
        .face.top    { transform: rotateX(90deg) translateZ(100px); }
        .face.bottom { transform: rotateX(-90deg) translateZ(100px); }
        
        /* Dice Pips */
        .pip-3d {
          position: absolute;
          width: 32px;
          height: 32px;
          background: radial-gradient(circle, #1a1a1a 0%, #000 100%);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 
            inset 0 2px 6px rgba(0, 0, 0, 0.5),
            0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        /* Dice bounce animation - throw from top, bounce on horizontal surface */
        @keyframes dice-bounce-left {
          0% {
            top: -250px;
            left: calc(50% - 450px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          /* First bounce */
          25% {
            top: calc(50% + 80px);
          }
          35% {
            top: calc(50% - 40px);
          }
          /* Second bounce */
          45% {
            top: calc(50% + 40px);
          }
          55% {
            top: calc(50% - 20px);
          }
          /* Third bounce */
          65% {
            top: calc(50% + 20px);
          }
          75% {
            top: calc(50% - 8px);
          }
          /* Fourth bounce */
          82% {
            top: calc(50% + 8px);
          }
          88% {
            top: calc(50% - 3px);
          }
          /* Settle to left side of table */
          100% {
            top: 50%;
            left: 20%;
            opacity: 1;
          }
        }
        
        @keyframes dice-bounce-right {
          0% {
            top: -250px;
            right: calc(50% - 450px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          /* First bounce */
          25% {
            top: calc(50% + 80px);
          }
          35% {
            top: calc(50% - 40px);
          }
          /* Second bounce */
          45% {
            top: calc(50% + 40px);
          }
          55% {
            top: calc(50% - 20px);
          }
          /* Third bounce */
          65% {
            top: calc(50% + 20px);
          }
          75% {
            top: calc(50% - 8px);
          }
          /* Fourth bounce */
          82% {
            top: calc(50% + 8px);
          }
          88% {
            top: calc(50% - 3px);
          }
          /* Settle to right side of table */
          100% {
            top: 50%;
            right: 20%;
            opacity: 1;
          }
        }
        
        .dice-left {
          animation: dice-bounce-left 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        
        .dice-right {
          animation: dice-bounce-right 1.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        
        /* After settling, slide to sides of table */
        @keyframes settle-left {
          from {
            left: 20%;
          }
          to {
            left: calc(50% - 450px);
          }
        }
        
        @keyframes settle-right {
          from {
            right: 20%;
          }
          to {
            right: calc(50% - 450px);
          }
        }
        
        .dice-left.settled {
          animation: settle-left 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s forwards;
        }
        
        .dice-right.settled {
          animation: settle-right 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 1.8s forwards;
        }
        
        /* Horizontal ground line indicator */
        .dc-ground-line {
          position: fixed;
          top: 50%;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(255, 215, 0, 0.3) 20%, 
            rgba(255, 215, 0, 0.6) 50%, 
            rgba(255, 215, 0, 0.3) 80%, 
            transparent 100%);
          z-index: 999;
          opacity: 0;
          animation: ground-line-pulse 1.8s ease-in-out;
        }
        
        @keyframes ground-line-pulse {
          0%, 100% { opacity: 0; }
          15%, 85% { opacity: 1; }
        }
        
        /* Sum Display */
        .dc-sum-display {
          text-align: center;
          font-size: 1.5rem;
          font-weight: 900;
          color: #ffd700;
          margin-top: 1rem;
        }
        
        /* Last Rolls */
        .dc-history {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 2px dashed rgba(255, 215, 0, 0.2);
        }
        .dc-history-title {
          text-align: center;
          font-size: 0.9rem;
          font-weight: 700;
          color: #ffd700;
          margin-bottom: 0.75rem;
          opacity: 0.8;
        }
        .dc-history-list {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .dc-history-item {
          background: rgba(0, 0, 0, 0.3);
          padding: 0.4rem 0.8rem;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 700;
          border: 2px solid rgba(255, 215, 0, 0.2);
        }
        .dc-history-item.win {
          background: rgba(46, 213, 115, 0.2);
          border-color: rgba(46, 213, 115, 0.5);
          color: #2ed573;
        }
        .dc-history-item.loss {
          background: rgba(255, 71, 87, 0.2);
          border-color: rgba(255, 71, 87, 0.5);
          color: #ff4757;
        }
        
        /* Toast Notifications */
        .dc-toast {
          position: fixed;
          top: 100px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0, 0, 0, 0.9);
          color: #fff;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 1000;
          border: 2px solid rgba(255, 215, 0, 0.5);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
          animation: dc-toast-slide 0.3s ease-out;
        }
        @keyframes dc-toast-slide {
          from { transform: translateX(-50%) translateY(-20px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        .dc-toast-icon {
          font-size: 1.5rem;
        }
        
        /* Result Overlay */
        .dc-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          animation: dc-fade-in 0.3s ease-out;
          cursor: pointer;
        }
        @keyframes dc-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .dc-overlay-content {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          border: 4px solid;
          border-radius: 24px;
          padding: 3rem 2rem;
          text-align: center;
          max-width: 500px;
          width: 90%;
          position: relative;
          cursor: default;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
          animation: dc-content-appear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes dc-content-appear {
          0% {
            transform: scale(0.3) rotate(-10deg);
            opacity: 0;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
        .dc-overlay-content.win {
          border-color: #2ed573;
          animation: dc-content-appear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), 
                     dc-win-shake 0.5s ease-in-out 0.5s;
        }
        .dc-overlay-content.win::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          background: radial-gradient(circle at 50% 50%, rgba(46, 213, 115, 0.1), transparent 70%);
          animation: dc-win-flash 0.8s ease-out;
          z-index: -1;
        }
        .dc-overlay-content.loss {
          border-color: #ff4757;
          animation: dc-content-appear 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
                     dc-loss-shake 0.4s ease-in-out 0.5s;
        }
        .dc-overlay-content.loss::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          background: radial-gradient(circle at 50% 50%, rgba(255, 71, 87, 0.15), transparent 70%);
          animation: dc-loss-flash 0.6s ease-out;
          z-index: -1;
        }
        @keyframes dc-win-flash {
          0%, 100% { opacity: 0; }
          10%, 30%, 50% { opacity: 1; }
          20%, 40% { opacity: 0.3; }
        }
        @keyframes dc-loss-flash {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        @keyframes dc-win-shake {
          0%, 100% { transform: scale(1) rotate(0deg); }
          10% { transform: scale(1.05) rotate(2deg); }
          20% { transform: scale(1.05) rotate(-2deg); }
          30% { transform: scale(1.05) rotate(2deg); }
          40% { transform: scale(1.05) rotate(-2deg); }
          50% { transform: scale(1.05) rotate(0deg); }
        }
        @keyframes dc-loss-shake {
          0%, 100% { transform: scale(1) translateX(0); }
          10%, 30%, 50%, 70% { transform: scale(0.98) translateX(-10px); }
          20%, 40%, 60% { transform: scale(0.98) translateX(10px); }
        }
        
        .dc-overlay-icon {
          font-size: 5rem;
          margin-bottom: 1rem;
          animation: dc-bounce 0.6s ease-out;
        }
        @keyframes dc-bounce {
          0%, 100% { transform: translateY(0); }
          25% { transform: translateY(-20px); }
          50% { transform: translateY(0); }
          75% { transform: translateY(-10px); }
        }
        .dc-overlay-title {
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 1rem;
        }
        .dc-overlay-title.win {
          background: linear-gradient(45deg, #2ed573, #7bed9f);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dc-overlay-title.loss {
          background: linear-gradient(45deg, #ff4757, #ff6348);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dc-overlay-message {
          font-size: 1.3rem;
          margin-bottom: 2rem;
          font-weight: 700;
        }
        .dc-overlay-btn {
          background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
          border: none;
          color: #000;
          padding: 1rem 2.5rem;
          border-radius: 12px;
          font-size: 1.2rem;
          font-weight: 900;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
          animation: dc-btn-pulse 2s ease-in-out infinite;
        }
        @keyframes dc-btn-pulse {
          0%, 100% { box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4); }
          50% { box-shadow: 0 6px 25px rgba(255, 215, 0, 0.8); }
        }
        .dc-overlay-btn:hover {
          transform: scale(1.05);
        }
        
        /* Confetti */
        .dc-confetti {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          overflow: hidden;
          z-index: 9999;
        }
        .dc-confetti-piece {
          position: absolute;
          font-size: 2rem;
          animation: dc-confetti-fall 4s ease-out forwards;
          filter: drop-shadow(0 0 8px currentColor);
        }
        @keyframes dc-confetti-fall {
          0% { 
            transform: translateY(-100%) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(-50%) rotate(90deg) scale(1.2);
          }
          25% {
            transform: translateY(0%) rotate(180deg) scale(1);
          }
          50% {
            transform: translateY(250px) rotate(360deg) scale(0.9);
          }
          75% {
            transform: translateY(500px) rotate(540deg) scale(0.8);
          }
          100% { 
            transform: translateY(100vh) rotate(720deg) scale(0.5);
            opacity: 0;
          }
        }
        
        /* Win Particles */
        .dc-win-particles {
          position: fixed;
          top: 50%;
          left: 50%;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 9998;
        }
        .dc-win-particles .dc-particle {
          position: absolute;
          width: 10px;
          height: 10px;
          background: radial-gradient(circle, #ffd700, #ff8c00);
          border-radius: 50%;
          box-shadow: 0 0 15px #ffd700;
          animation: dc-particle-burst 2s ease-out forwards;
        }
        @keyframes dc-particle-burst {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(2);
            opacity: 0;
          }
        }
        
        /* Mining Animation (for losses) */
        .dc-mining {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 9997;
        }
        .dc-mining::before {
          content: '';
          position: fixed;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            rgba(255, 0, 0, 0.03) 0px,
            transparent 2px,
            transparent 4px,
            rgba(255, 0, 0, 0.03) 6px
          );
          animation: dc-scanlines 8s linear infinite;
          pointer-events: none;
        }
        @keyframes dc-scanlines {
          0% { transform: translateY(0); }
          100% { transform: translateY(8px); }
        }
        .dc-mining::after {
          content: '';
          position: fixed;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
          animation: dc-vignette-pulse 1.5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes dc-vignette-pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .dc-miner {
          position: absolute;
          font-size: 3.5rem;
          animation: dc-mine 1.2s ease-in-out infinite;
          filter: drop-shadow(0 0 10px rgba(255, 71, 87, 0.8));
        }
        @keyframes dc-mine {
          0%, 100% { 
            transform: rotate(-15deg) translateY(0) scale(1);
          }
          50% { 
            transform: rotate(-25deg) translateY(-15px) scale(1.1);
          }
        }
        .dc-miner:nth-child(1) {
          top: 20%;
          left: 15%;
          animation-delay: 0s;
        }
        .dc-miner:nth-child(2) {
          bottom: 25%;
          right: 15%;
          animation-delay: 0.4s;
        }
        .dc-miner:nth-child(3) {
          top: 60%;
          left: 25%;
          animation-delay: 0.8s;
          font-size: 2.5rem;
        }
        .dc-diamond {
          position: absolute;
          font-size: 1.8rem;
          animation: dc-sparkle 2s ease-in-out infinite;
        }
        @keyframes dc-sparkle {
          0%, 100% { opacity: 0.4; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
        }
        .dc-motivational {
          font-style: italic;
          font-size: 1rem;
          opacity: 0.9;
          margin-top: 1rem;
        }
        
        /* Back Button */
        .dc-back-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(139, 92, 246, 0.3);
          color: #fff;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1rem;
        }
        .dc-back-btn:hover {
          background: rgba(139, 92, 246, 0.2);
          border-color: rgba(139, 92, 246, 0.6);
          transform: scale(1.05);
        }
        
        /* Responsive */
        @media (max-width: 1200px) {
          .dc-title { font-size: 2.2rem; }
          .dc-die { width: 108px; height: 108px; }
        }
        @media (max-width: 1024px) {
          .dc-header { padding: 14px 20px; }
          .dc-logo { font-size: 40px; }
          .dc-brand-text h1 { font-size: 24px; }
          .dc-title { font-size: 2rem; }
          .dc-table { padding: 1.5rem; }
          .dc-die { width: 102px; height: 102px; }
        }
        @media (max-width: 768px) {
          .dc-header { padding: 12px 16px; flex-direction: column; gap: 12px; }
          .dc-logo { font-size: 36px; }
          .dc-brand-text h1 { font-size: 20px; }
          .dc-brand-text p { font-size: 10px; }
          .dc-stat-card { padding: 10px 16px; }
          .dc-stat-icon { font-size: 28px; }
          .dc-stat-value { font-size: 20px; }
          .dc-title { font-size: 1.75rem; }
          .dc-table-inner { padding: 1.5rem; }
          .dc-bet-options { gap: 0.75rem; }
          .dc-bet-chip { min-width: 120px; padding: 0.875rem 1.25rem; }
          .dc-wager-input-group { flex-direction: column; }
          .dc-die { width: 90px; height: 90px; }
          .dc-overlay-content { padding: 2rem 1.5rem; }
          .dc-overlay-title { font-size: 2rem; }
        }
        @media (max-width: 480px) {
          .dc-header { padding: 10px 12px; }
          .dc-header-brand { gap: 10px; }
          .dc-logo { font-size: 32px; }
          .dc-brand-text h1 { font-size: 18px; }
          .dc-stat-card { padding: 8px 12px; }
          .dc-stat-icon { font-size: 24px; }
          .dc-stat-value { font-size: 18px; }
          .dc-title { font-size: 1.5rem; }
          .dc-table { padding: 1rem; }
          .dc-table-inner { padding: 1rem; }
          .dc-bet-options { flex-direction: column; gap: 0.5rem; }
          .dc-bet-chip { width: 100%; min-width: auto; }
          .dc-quick-bets { gap: 0.4rem; }
          .dc-quick-btn { padding: 0.4rem 0.75rem; font-size: 0.9rem; }
          .dc-dice-area { gap: 1rem; }
          .dc-die { width: 78px; height: 78px; }
          .dc-overlay-icon { font-size: 3.5rem; }
          .dc-overlay-title { font-size: 1.75rem; }
          .dc-overlay-message { font-size: 1.1rem; }
          .dc-back-btn { padding: 0.5rem 1rem; font-size: 0.9rem; }
        }
        @media (max-width: 360px) {
          .dc-title { font-size: 1.3rem; }
          .dc-die { width: 66px; height: 66px; }
        }
      `}</style>

      <div className="dc-screen">
        {/* Header */}
        <header className="dc-header">
          <div 
            className="dc-header-brand" 
            onClick={() => { 
              playSound('buttonClick'); // SOUND: Header brand click
              navigate("/LandingPage"); 
            }}
          >
            <div className="dc-logo">🎲</div>
            <div className="dc-brand-text">
              <h1>GAMBLERS PARADISE</h1>
              <p>DICE GAME</p>
            </div>
          </div>
          <div className="dc-header-stats">
            <div className="dc-stat-card">
              <div className="dc-stat-icon">💰</div>
              <div className="dc-stat-info">
                <div className="dc-stat-label">Balance</div>
                <div className="dc-stat-value">${balance === null ? "..." : balance.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Game */}
        <main className="dc-main">
          <div className="dc-table">
            <div className="dc-table-inner">
              <h1 className="dc-title">🎲 ROLL THE DICE 🎲</h1>

              {/* Bet Selection */}
              <div className="dc-bet-section">
                <div className="dc-bet-label">Choose Your Bet</div>
                <div className="dc-bet-options">
                  <label className={`dc-bet-chip ${bet === "higher" ? "active" : ""}`}>
                    <input 
                      type="radio" 
                      name="bet" 
                      value="higher" 
                      checked={bet === "higher"} 
                      onChange={() => { 
                        playSound('buttonHover', 0.5); // SOUND: Bet selection
                        setBet("higher"); 
                      }} 
                    />
                    <div className="dc-bet-emoji">📈</div>
                    <div className="dc-bet-name">HIGHER</div>
                    <div className="dc-bet-range">8-12 (2x)</div>
                  </label>
                  <label className={`dc-bet-chip ${bet === "lower" ? "active" : ""}`}>
                    <input 
                      type="radio" 
                      name="bet" 
                      value="lower" 
                      checked={bet === "lower"} 
                      onChange={() => { 
                        playSound('buttonHover', 0.5); // SOUND: Bet selection
                        setBet("lower"); 
                      }} 
                    />
                    <div className="dc-bet-emoji">📉</div>
                    <div className="dc-bet-name">LOWER</div>
                    <div className="dc-bet-range">2-6 (2x)</div>
                  </label>
                  <label className={`dc-bet-chip ${bet === "seven" ? "active" : ""}`}>
                    <input 
                      type="radio" 
                      name="bet" 
                      value="seven" 
                      checked={bet === "seven"} 
                      onChange={() => { 
                        playSound('buttonHover', 0.5); // SOUND: Bet selection
                        setBet("seven"); 
                      }} 
                    />
                    <div className="dc-bet-emoji">🎯</div>
                    <div className="dc-bet-name">SEVEN</div>
                    <div className="dc-bet-range">Exactly 7 (5x)</div>
                  </label>
                </div>
              </div>

              {/* Wager Input */}
              <div className="dc-wager-section">
                <div className="dc-wager-label">Place Your Wager</div>
                <div className="dc-quick-bets">
                  <button type="button" className="dc-quick-btn" onClick={() => quickBet(10)}>$10</button>
                  <button type="button" className="dc-quick-btn" onClick={() => quickBet(50)}>$50</button>
                  <button type="button" className="dc-quick-btn" onClick={() => quickBet(100)}>$100</button>
                  <button type="button" className="dc-quick-btn" onClick={() => quickBet(500)}>$500</button>
                  <button type="button" className="dc-quick-btn" onClick={() => quickBet("max")}>All-In 💰</button>
                </div>
                <form onSubmit={play} className="dc-wager-input-group">
                  <input
                    type="number"
                    className="dc-input"
                    min="1"
                    step="1"
                    value={wager}
                    onChange={(e) => setWager(e.target.value)}
                    placeholder="Enter amount..."
                  />
                  <button type="submit" className="dc-roll-btn" disabled={rolling}>
                    {rolling ? "🎲 ROLLING..." : "🎲 ROLL!"}
                  </button>
                </form>
              </div>

              {/* 3D Dice Animation */}
              {showDice && (
                <>
                  <div className="dc-ground-line" />
                  <Dice3D value={d1} side="left" rolling={rolling} settled={settled} />
                  <Dice3D value={d2} side="right" rolling={rolling} settled={settled} />
                </>
              )}

              {/* Result Display */}
              {result && !rolling && (
                <div className="dc-sum-display">
                  Sum: {result.sum}
                </div>
              )}

              {/* Last Rolls History */}
              {lastRolls.length > 0 && (
                <div className="dc-history">
                  <div className="dc-history-title">Recent Rolls</div>
                  <div className="dc-history-list">
                    {lastRolls.map((roll, idx) => (
                      <div key={idx} className={`dc-history-item ${roll.win ? "win" : "loss"}`}>
                        {roll.d1} + {roll.d2} = {roll.sum} {roll.win ? "✓" : "✗"}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {msg && !msg.includes("Error loading balance") && (
                <div style={{ textAlign: "center", color: "#ff4757", fontWeight: 700, marginTop: "1rem" }}>
                  {msg}
                </div>
              )}
              
              {/* Back to Games Button */}
              <div style={{ textAlign: "center", marginTop: "2rem" }}>
                <button
                  className="dc-back-btn"
                  onClick={() => { 
                    playSound('buttonClick'); // SOUND: Back button click
                    navigate("/LandingPage"); 
                  }}
                  onMouseEnter={(e) => {
                    playSound('buttonHover', 0.3); // SOUND: Button hover
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.25)";
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.6)";
                    e.currentTarget.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                    e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.3)";
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  ← Back to Games
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Toast Notification */}
        {toast && (
          <div className="dc-toast">
            <div className="dc-toast-icon">{toast.icon}</div>
            <div>{toast.message}</div>
          </div>
        )}

        {/* Result Overlay */}
        {showOverlay && result && (
          <div className="dc-overlay" onClick={closeOverlay}>
            <div className={`dc-overlay-content ${result.payout > 0 ? "win" : "loss"}`} onClick={(e) => e.stopPropagation()}>
              {result.payout > 0 ? (
                <>
                  <div className="dc-confetti">
                    {[...Array(30)].map((_, i) => (
                      <div
                        key={i}
                        className="dc-confetti-piece"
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
                  <div className="dc-win-particles">
                    {[...Array(20)].map((_, i) => {
                      const angle = (i / 20) * Math.PI * 2;
                      const distance = 150 + Math.random() * 100;
                      return (
                        <div
                          key={i}
                          className="dc-particle"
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
                  <div className="dc-overlay-icon">🏆</div>
                  <div className="dc-overlay-title win">WINNER!</div>
                  <div className="dc-overlay-message">{result.message}</div>
                  <button className="dc-overlay-btn" onClick={closeOverlay}>
                    ⚡ Roll Again
                  </button>
                </>
              ) : (
                <>
                  <div className="dc-mining">
                    <div className="dc-miner">⛏️</div>
                    <div className="dc-miner">⛏️</div>
                    <div className="dc-miner">⛏️</div>
                    {[...Array(15)].map((_, i) => (
                      <div
                        key={i}
                        className="dc-diamond"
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
                  <div className="dc-overlay-icon">😢</div>
                  <div className="dc-overlay-title loss">Better Luck Next Time!</div>
                  <div className="dc-overlay-message">{result.message}</div>
                  <div className="dc-motivational">
                    Keep rolling for that big win! 💰<br />
                    Your lucky streak is just around the corner!
                  </div>
                  <button className="dc-overlay-btn" onClick={closeOverlay}>
                    ⚡ Try Again
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}