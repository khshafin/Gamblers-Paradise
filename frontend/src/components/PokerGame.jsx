import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { playSound, playWinSound } from '../utils/SoundManager';

const API = "http://localhost:8000/api/poker_play.php";
const BAL = "http://localhost:8000/api/balance.php";

export default function PokerGame() {
  const navigate = useNavigate();
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [overlay, setOverlay] = useState(null);
  const [animatingCards, setAnimatingCards] = useState(false);
  const [chipAnimation, setChipAnimation] = useState(false);
  const [betAmt, setBetAmt] = useState(20);
  const [bankroll, setBankroll] = useState(null);
  const [actionFeedback, setActionFeedback] = useState(null);
  const [showHandRank, setShowHandRank] = useState(false);
  const [dealerButton, setDealerButton] = useState('player');
  const pendingAction = useRef(null);

  // Show action feedback with animation
  const showActionFeedback = (action, amount = null) => {
    const feedbackMessages = {
      check: { text: '✓ CHECK', color: '#64748b' },
      call: { text: `📞 CALL $${amount}`, color: '#3b82f6' },
      bet: { text: `💰 BET $${amount}`, color: '#10b981' },
      raise: { text: `🚀 RAISE $${amount}`, color: '#f59e0b' },
      fold: { text: '❌ FOLD', color: '#ef4444' },
      deal: { text: '🎴 DEALING CARDS', color: '#8b5cf6' },
      new_hand: { text: '🔄 NEW HAND', color: '#8b5cf6' },
    };

    const feedback = feedbackMessages[action] || { text: action.toUpperCase(), color: '#8b5cf6' };
    setActionFeedback(feedback);
    setTimeout(() => setActionFeedback(null), 2000);
    
    // Play sound for action
    const soundMap = {
      check: () => playSound('buttonClick', 0.5),
      call: () => playSound('chipSound', 0.7),
      bet: () => playSound('chipSound', 0.8),
      raise: () => playSound('chipSound', 0.9),
      fold: () => playSound('cardFlip', 0.6),
      deal: () => playSound('cardShuffle'),
      new_hand: () => playSound('cardShuffle'),
    };
    
    if (soundMap[action]) {
      soundMap[action]();
    }
  };

  // Balance helpers
  const fetchBalance = async () => {
    try {
      const res = await fetch(BAL, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));
      if (data?.ok && typeof data.balance !== "undefined") {
        setBankroll(Number(data.balance));
        setState((prev) => prev ? ({ ...prev, player: { ...prev.player, stack: Number(data.balance) }}) : prev);
      }
    } catch (e) {
      console.error("Balance fetch failed", e);
    }
  };

  // API call with enhanced feedback
  const callApi = async (payload) => {
    setLoading(true);
    setMsg("");
    pendingAction.current = payload?.action || null;
    
    // Show immediate feedback
    if (payload?.action) {
      showActionFeedback(payload.action, payload.amount);
    }

    try {
      const body = new URLSearchParams(payload);
      const res = await fetch(API, {
        method: "POST",
        body,
        credentials: "include",
      });

      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch { throw new Error(text || "Invalid server response"); }

      if (!res.ok || !json?.ok) {
        setMsg(json?.message || "Server error");
        return;
      }

      if (["deal", "call", "raise", "bet", "check", "fold"].includes(payload.action)) {
        setAnimatingCards(true);
        setTimeout(() => setAnimatingCards(false), 600);
        setChipAnimation(true);
        setTimeout(() => setChipAnimation(false), 850);
        
        // Play card dealing sound for actions that involve cards
        if (["deal", "call", "raise", "bet"].includes(payload.action)) {
          playSound('cardDeal', 0.6);
        }
      }

      setState(json.state);
      if (json.message) setMsg(json.message);

      // Handle game outcomes with epic overlays
      if (json.state.stage === "showdown") {
        setShowHandRank(true);
        const w = json.result?.winner || json.state.last_winner || null;
        setTimeout(() => {
          if (w === "player") {
            setOverlay("win");
            playWinSound(pot, payload.amount || 0); // Smart win sound based on pot
          }
          else if (w === "cpu") {
            setOverlay("lose");
            playSound('lose');
          }
          else if (w === "split") {
            setOverlay("split");
            playSound('winSmall', 0.7); // Small win for split pot
          }
          else setOverlay(null);
        }, 800);
      } else {
        setOverlay(null);
        setShowHandRank(false);
      }

      // Switch dealer button
      if (payload.action === "new_hand") {
        setDealerButton(prev => prev === 'player' ? 'cpu' : 'player');
      }
    } catch (e) {
      console.error(e);
      setMsg("Network error contacting poker API.");
    } finally {
      setLoading(false);
      fetchBalance();
      pendingAction.current = null;
    }
  };

  useEffect(() => {
    (async () => {
      await callApi({ action: "init" });
      await fetchBalance();
    })();
  }, []);

  useEffect(() => {
    if (!state) return;
    const mr = Math.max(20, Number(state.min_raise || 20));
    const max = Math.max(0, Number(state.player?.stack || 0));
    setBetAmt((prev) => Math.min(Math.max(mr, prev), Math.max(mr, max)));
  }, [state?.min_raise, state?.player?.stack]);

  const act = (action, amount = 0) => {
    callApi({ action, amount: String(amount) });
  };

  // Enhanced Card component with beautiful animations
  const Card = ({ c, faceUp = true, index = 0, glowing = false }) => {
    const delay = `${index * 0.08}s`;
    if (!c || !faceUp) {
      return (
        <div className={`pk-card pk-back ${animatingCards ? "pk-deal" : ""}`} style={{ animationDelay: delay }}>
          <div className="pk-back-pattern" />
        </div>
      );
    }
    const str = String(c).trim();
    const r = str.slice(0, -1);
    const s = str.slice(-1).toLowerCase();
    const suitSymbols = { h: "♥", d: "♦", c: "♣", s: "♠" };
    const suit = suitSymbols[s] || "•";
    const red = s === "h" || s === "d";

    return (
      <div 
        className={`pk-card ${red ? "pk-red" : "pk-black"} pk-flip-in ${animatingCards ? "pk-deal" : ""} ${glowing ? "pk-glow" : ""}`} 
        style={{ animationDelay: delay }}
      >
        <div className="pk-corner pk-tl">
          <div className="pk-rank">{r}</div>
          <div className="pk-suit">{suit}</div>
        </div>
        <div className="pk-center-suit">{suit}</div>
        <div className="pk-corner pk-br">
          <div className="pk-rank">{r}</div>
          <div className="pk-suit">{suit}</div>
        </div>
        {glowing && <div className="pk-card-shine"></div>}
      </div>
    );
  };

  if (!state) {
    return (
      <div className="pk-loading-screen">
        <style>{pokerCss}</style>
        <div className="pk-loading-content">
          <div className="pk-loading-cards">
            <div className="pk-loading-card pk-card-1">♠</div>
            <div className="pk-loading-card pk-card-2">♥</div>
            <div className="pk-loading-card pk-card-3">♦</div>
            <div className="pk-loading-card pk-card-4">♣</div>
          </div>
          <div className="pk-loading-title">Dealing the Cards...</div>
          <div className="pk-loading-subtitle">Preparing your Poker table</div>
          <div className="pk-loading-messages">
            <div className="pk-loading-message">🃏 Shuffling the deck</div>
            <div className="pk-loading-message">💰 Setting up the table</div>
            <div className="pk-loading-message">🎲 Ready to play!</div>
          </div>
          <div className="pk-loading-spinner">
            <div className="pk-spinner-dot"></div>
            <div className="pk-spinner-dot"></div>
            <div className="pk-spinner-dot"></div>
          </div>
        </div>
      </div>
    );
  }

  const pl = state.player || {};
  const cpu = state.cpu || {};
  const board = state.board || [];
  const pot = Number(state.pot || 0);
  const toCall = Number(state.to_call || 0);
  const minRaise = Number(state.min_raise || 20);
  const stage = String(state.stage || "predeal");
  const buttons = state.buttons || [];
  const history = state.history || [];

  return (
    <div className="pk-screen">
      <style>{pokerCss}</style>

      {actionFeedback && (
        <div className="pk-action-toast" style={{ borderColor: actionFeedback.color }}>
          <div className="pk-toast-text" style={{ color: actionFeedback.color }}>
            {actionFeedback.text}
          </div>
        </div>
      )}

      <div className="pk-header">
        <div className="pk-header-brand" onClick={() => { playSound('buttonClick'); navigate("/LandingPage"); }}>
          <div className="pk-logo">🃏</div>
          <div className="pk-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>TEXAS HOLD'EM</p>
          </div>
        </div>
        <div className="pk-header-stats">
          <div className="pk-stat-card">
            <div className="pk-stat-icon">💰</div>
            <div className="pk-stat-info">
              <div className="pk-stat-label">Balance</div>
              <div className={`pk-stat-value ${chipAnimation ? "pk-pulse" : ""}`}>
                ${bankroll ?? pl.stack ?? 0}
              </div>
            </div>
          </div>
          <div className="pk-stat-card pk-pot-stat">
            <div className="pk-stat-icon">🎁</div>
            <div className="pk-stat-info">
              <div className="pk-stat-label">Pot</div>
              <div className={`pk-stat-value ${chipAnimation ? "pk-pulse" : ""}`}>
                ${pot}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pk-main-container">
        <div className="pk-table-wrapper">

          <div className="pk-table">
            <div className="pk-table-felt"></div>
            
            <div className="pk-player-section pk-cpu-section">
              <div className="pk-player-info">
                <div className="pk-player-avatar pk-cpu-avatar">🤖</div>
                <div className="pk-player-details">
                  <h3 className="pk-player-name">
                    CPU
                    {dealerButton === "cpu" && <span className="pk-dealer-btn">D</span>}
                  </h3>
                  <div className="pk-player-stack">
                    <span className="pk-chip-icon">🎰</span>
                    ${cpu.stack ?? 0}
                  </div>
                </div>
              </div>
              {cpu.bet > 0 && (
                <div className="pk-bet-chip pk-cpu-bet">
                  <div className="pk-chip-stack"></div>
                  <span className="pk-chip-amount">${cpu.bet}</span>
                </div>
              )}
              <div className="pk-player-cards">
                {(cpu.cards || []).map((c, i) => (
                  <Card key={i} c={c} faceUp={stage === "showdown"} index={i} />
                ))}
              </div>
            </div>

            <div className="pk-board-section">
              {stage !== "predeal" && (
                <div className="pk-stage-indicator">
                  <span className="pk-stage-text">{stage.toUpperCase()}</span>
                </div>
              )}
              <div className="pk-community-cards">
                {board.map((c, i) => (
                  <Card key={i} c={c} faceUp={!!c} index={i} glowing={stage === "showdown"} />
                ))}
              </div>
              {pot > 0 && stage !== "predeal" && (
                <div className="pk-pot-display">
                  <div className="pk-pot-chips"></div>
                  <span className="pk-pot-amount">${pot}</span>
                </div>
              )}
            </div>

            <div className="pk-player-section pk-player-player-section">
              <div className="pk-player-cards">
                {(pl.cards || []).map((c, i) => (
                  <Card key={i} c={c} faceUp={true} index={i} glowing={stage === "showdown"} />
                ))}
              </div>
              {pl.bet > 0 && (
                <div className="pk-bet-chip pk-player-bet">
                  <div className="pk-chip-stack"></div>
                  <span className="pk-chip-amount">${pl.bet}</span>
                </div>
              )}
              <div className="pk-player-info">
                <div className="pk-player-avatar pk-you-avatar">👤</div>
                <div className="pk-player-details">
                  <h3 className="pk-player-name">
                    YOU
                    {dealerButton === "player" && <span className="pk-dealer-btn">D</span>}
                  </h3>
                  <div className="pk-player-stack">
                    <span className="pk-chip-icon">🎰</span>
                    ${pl.stack ?? 0}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {msg && (
            <div className="pk-status-banner">
              <span className="pk-status-icon">ℹ️</span>
              {msg}
            </div>
          )}

          <div className="pk-action-panel">
            {(buttons.some((b) => b.a === "bet" || b.a === "raise")) && (
              <div className="pk-bet-slider">
                <div className="pk-slider-header">
                  <span className="pk-slider-label">Bet Amount</span>
                  <span className="pk-slider-amount">${betAmt}</span>
                </div>
                <input
                  type="range"
                  className="pk-slider-input"
                  min={minRaise}
                  max={Math.max(minRaise, pl.stack || 0)}
                  step="10"
                  value={betAmt}
                  onChange={(e) => { setBetAmt(Number(e.target.value)); playSound('buttonHover', 0.2); }}
                  disabled={loading}
                />
                <div className="pk-slider-marks">
                  <span>${minRaise}</span>
                  <span>All-in: ${Math.max(minRaise, pl.stack || 0)}</span>
                </div>
              </div>
            )}

            <div className="pk-action-buttons">
              {buttons.map((btn, i) => {
                const a = btn.a;
                const label = btn.l;
                const buttonConfig = {
                  deal: { class: "pk-btn-primary", icon: "🎴" },
                  new_hand: { class: "pk-btn-primary", icon: "🔄" },
                  check: { class: "pk-btn-check", icon: "✓" },
                  call: { class: "pk-btn-call", icon: "📞" },
                  bet: { class: "pk-btn-bet", icon: "💰" },
                  raise: { class: "pk-btn-raise", icon: "🚀" },
                  fold: { class: "pk-btn-fold", icon: "❌" },
                };

                const config = buttonConfig[a] || { class: "pk-btn-primary", icon: "🎲" };
                const amount = (a === "bet" || a === "raise") ? betAmt : 0;

                return (
                  <button
                    key={i}
                    className={`pk-action-btn ${config.class} ${loading ? "pk-btn-disabled" : ""}`}
                    onClick={() => act(a, amount)}
                    onMouseEnter={() => playSound('buttonHover', 0.3)}
                    disabled={loading}
                  >
                    <span className="pk-btn-icon">{config.icon}</span>
                    <span className="pk-btn-label">{label}</span>
                  </button>
                );
              })}
            </div>

            <button 
              className="pk-back-link" 
              onClick={() => { playSound('buttonClick'); navigate("/LandingPage"); }}
              onMouseEnter={() => playSound('buttonHover', 0.3)}
            >
              ← Back to Games
            </button>
          </div>
        </div>
      </div>

      {overlay && (
        <div className="pk-result-overlay" onClick={() => { playSound('buttonClick'); setOverlay(null); }}>
          <div className={`pk-result-content pk-result-${overlay}`} onClick={(e) => e.stopPropagation()}>
            {overlay === "win" && (
              <>
                <div className="pk-result-icon">🏆</div>
                <h2 className="pk-result-title">VICTORY!</h2>
                <p className="pk-result-subtitle">You won the hand</p>
                <div className="pk-result-confetti">
                  {[...Array(20)].map((_, i) => (
                    <span key={i} className="confetti" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 0.5}s` }}>✨</span>
                  ))}
                </div>
                <button 
                  className="pk-overlay-btn" 
                  onClick={() => { playSound('buttonClick'); setOverlay(null); }}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  Continue
                </button>
              </>
            )}
            {overlay === "lose" && (
              <>
                <div className="pk-mining-animation">
                  <div className="pk-miner pk-miner-top">⛏️</div>
                  <div className="pk-ground pk-ground-top"></div>
                  <div className="pk-diamonds pk-diamonds-right">
                    {[...Array(12)].map((_, i) => (
                      <span key={i} className="pk-diamond" style={{ 
                        left: `${Math.random() * 100}%`, 
                        animationDelay: `${Math.random() * 2}s`,
                        top: `${Math.random() * 100}%`
                      }}>💎</span>
                    ))}
                  </div>
                  <div className="pk-miner pk-miner-bottom">⛏️</div>
                  <div className="pk-ground pk-ground-bottom"></div>
                </div>
                <div className="pk-result-icon pk-lose-icon">😤</div>
                <h2 className="pk-result-title">Don't Give Up!</h2>
                <p className="pk-result-subtitle">Keep mining for that big win! 💰</p>
                <p className="pk-motivational-text">Your diamonds are just around the corner!</p>
                <button 
                  className="pk-overlay-btn pk-play-again-btn" 
                  onClick={() => { playSound('buttonClick'); setOverlay(null); }}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  ⚡ Play Again
                </button>
              </>
            )}
            {overlay === "split" && (
              <>
                <div className="pk-result-icon">🤝</div>
                <h2 className="pk-result-title">SPLIT POT</h2>
                <p className="pk-result-subtitle">Tie game!</p>
                <button 
                  className="pk-overlay-btn" 
                  onClick={() => { playSound('buttonClick'); setOverlay(null); }}
                  onMouseEnter={() => playSound('buttonHover', 0.3)}
                >
                  Continue
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const pokerCss = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;overflow-x:hidden}

.pk-screen{min-height:100vh;background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%);display:flex;flex-direction:column;overflow-x:hidden;animation:screenFadeIn .6s ease}
@keyframes screenFadeIn{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:scale(1)}}


.pk-card{width:72px;height:100px;background:#fff;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.4);position:relative;overflow:hidden;transform-style:preserve-3d;backface-visibility:hidden;flex-shrink:0;transition:transform .3s,box-shadow .3s;cursor:pointer}
.pk-back{background:linear-gradient(135deg,#1e40af 0%,#1e3a8a 100%)}
.pk-deal{animation:pk-deal .6s ease}
@keyframes pk-deal{0%{transform:translateY(-100px) rotateY(180deg);opacity:0}100%{transform:translateY(0) rotateY(0);opacity:1}}
.pk-flip-in{animation:pk-flip .5s ease}
@keyframes pk-flip{0%{transform:rotateY(90deg)}100%{transform:rotateY(0)}}
.pk-red{color:#dc2626}
.pk-black{color:#1e293b}
.pk-corner{position:absolute;display:flex;flex-direction:column;align-items:center;font-weight:900;line-height:1.1}
.pk-tl{top:8px;left:8px}
.pk-br{bottom:8px;right:8px;transform:rotate(180deg)}
.pk-rank{font-size:20px}
.pk-suit{font-size:18px}







/* Responsive Design */
@media (max-width: 1200px){
  .pk-table{padding:32px;min-height:450px;border-radius:120px}
  .pk-card{width:64px;height:90px}
  .pk-rank{font-size:18px}
  .pk-suit{font-size:16px}
}

@media (max-width: 1024px){
  .pk-header{padding:14px 20px}
  .pk-logo{font-size:40px}
  .pk-brand-text h1{font-size:24px}
  .pk-table{border-radius:100px;padding:28px;min-height:400px;border-width:10px}
  .pk-card{width:58px;height:82px}
  .pk-rank{font-size:16px}
  .pk-suit{font-size:14px}
  .pk-action-btn{padding:14px 24px;font-size:14px}
}

@media (max-width: 768px){
  .pk-header{padding:12px 16px;flex-direction:column;gap:12px}
  .pk-logo{font-size:36px}
  .pk-brand-text h1{font-size:20px}
  .pk-brand-text p{font-size:10px}
  .pk-stat-card{padding:10px 16px}
  .pk-stat-icon{font-size:28px}
  .pk-stat-value{font-size:20px}
  .pk-main-container{padding:16px}
  .pk-table{border-radius:80px;padding:24px;border-width:8px;min-height:350px;gap:24px}
  .pk-card{width:52px;height:74px}
  .pk-rank{font-size:14px}
  .pk-suit{font-size:12px}
  .pk-center-suit{font-size:32px}
  .pk-player-avatar{width:48px;height:48px;font-size:28px}
  .pk-player-name{font-size:16px}
  .pk-player-stack{font-size:14px}
  .pk-action-panel{padding:20px}
  .pk-action-btn{padding:12px 20px;font-size:13px}
  .pk-result-title{font-size:42px}
  .pk-result-icon{font-size:72px}
}

@media (max-width: 480px){
  .pk-header{padding:10px 12px}
  .pk-header-brand{gap:10px}
  .pk-logo{font-size:32px}
  .pk-brand-text h1{font-size:18px}
  .pk-stat-card{padding:8px 12px}
  .pk-stat-icon{font-size:24px}
  .pk-stat-value{font-size:18px}
  .pk-main-container{padding:12px}
  .pk-table{border-radius:60px;padding:20px;border-width:6px;min-height:300px;gap:20px}
  .pk-card{width:48px;height:68px}
  .pk-rank{font-size:12px}
  .pk-suit{font-size:10px}
  .pk-center-suit{font-size:26px}
  .pk-player-info{padding:6px 16px 6px 6px}
  .pk-player-avatar{width:40px;height:40px;font-size:24px}
  .pk-player-name{font-size:14px}
  .pk-player-stack{font-size:12px}
  .pk-chip-icon{font-size:16px}
  .pk-action-panel{padding:16px}
  .pk-bet-slider{padding:16px}
  .pk-slider-amount{font-size:20px}
  .pk-action-buttons{gap:8px}
  .pk-action-btn{padding:10px 16px;font-size:12px}
  .pk-btn-icon{font-size:16px}
  .pk-toast-text{font-size:16px}
  .pk-result-title{font-size:32px}
  .pk-result_subtitle{font-size:16px}
  .pk-result-icon{font-size:60px}
}

@media (max-width: 360px){
  .pk-table{border-radius:50px;padding:16px;gap:16px}
  .pk-card{width:44px;height:62px}
  .pk-community-cards{gap:8px}
  .pk-player-cards{gap:8px}
  .pk-action-btn{padding:8px 14px;font-size:11px}
}

/* Enhanced Action Feedback Toast */
.pk-action-toast{position:fixed;top:90px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.95);backdrop-filter:blur(10px);border:3px solid;border-radius:50px;padding:14px 36px;z-index:9999;animation:toastIn .4s ease,toastOut .4s ease 1.6s;box-shadow:0 10px 40px rgba(0,0,0,.6)}
@keyframes toastIn{0%{transform:translateX(-50%) translateY(-100px) scale(.5);opacity:0}100%{transform:translateX(-50%) translateY(0) scale(1);opacity:1}}
@keyframes toastOut{0%{transform:translateX(-50%) translateY(0) scale(1);opacity:1}100%{transform:translateX(-50%) translateY(-100px) scale(.5);opacity:0}}
.pk-toast-text{font-size:22px;font-weight:900;letter-spacing:2px;text-shadow:0 0 20px currentColor}

/* Enhanced Loading Screen */
.pk-loading-screen{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%);animation:fadeIn .5s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.pk-loading-content{text-align:center;color:#fff;animation:slideUp .6s ease}
@keyframes slideUp{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}
.pk-loading-cards{display:flex;gap:16px;justify-content:center;margin-bottom:32px;perspective:1000px}
.pk-loading-card{font-size:72px;animation:cardShuffle 2s ease-in-out infinite;filter:drop-shadow(0 0 30px rgba(139,92,246,.8));transform-style:preserve-3d}
.pk-card-1{animation-delay:0s}
.pk-card-2{animation-delay:.15s}
.pk-card-3{animation-delay:.3s}
.pk-card-4{animation-delay:.45s}
@keyframes cardShuffle{0%{transform:translateY(0) rotateY(0deg) scale(1);opacity:1}25%{transform:translateY(-30px) rotateY(90deg) scale(1.2);opacity:.8}50%{transform:translateY(-40px) rotateY(180deg) scale(1.3);opacity:.6}75%{transform:translateY(-30px) rotateY(270deg) scale(1.2);opacity:.8}100%{transform:translateY(0) rotateY(360deg) scale(1);opacity:1}}
.pk-loading-title{font-size:36px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px;animation:titlePulse 2s ease-in-out infinite}
@keyframes titlePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.8;transform:scale(1.05)}}
.pk-loading-subtitle{font-size:16px;color:rgba(255,255,255,.7);margin-bottom:24px;animation:subtitleFade 2s ease-in-out infinite}
@keyframes subtitleFade{0%,100%{opacity:.7}50%{opacity:1}}
.pk-loading-messages{margin-bottom:32px}
.pk-loading-message{font-size:16px;color:rgba(255,255,255,.8);margin:8px 0;animation:messageFade 3s ease-in-out infinite}
.pk-loading-message:nth-child(1){animation-delay:0s}
.pk-loading-message:nth-child(2){animation-delay:1s}
.pk-loading-message:nth-child(3){animation-delay:2s}
@keyframes messageFade{0%,33%,100%{opacity:.4;transform:translateX(0)}16%{opacity:1;transform:translateX(5px)}}
.pk-loading-spinner{display:flex;gap:12px;justify-content:center}
.pk-spinner-dot{width:12px;height:12px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border-radius:50%;animation:bounce 1.4s ease-in-out infinite;box-shadow:0 0 20px rgba(139,92,246,.6)}
.pk-spinner-dot:nth-child(1){animation-delay:0s}
.pk-spinner-dot:nth-child(2){animation-delay:.2s}
.pk-spinner-dot:nth-child(3){animation-delay:.4s}
@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-20px)}}

/* Enhanced Header */
.pk-header{background:rgba(0,0,0,.4);backdrop-filter:blur(20px);border-bottom:1px solid rgba(139,92,246,.3);padding:16px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;box-shadow:0 4px 20px rgba(0,0,0,.3)}
.pk-header-brand{display:flex;align-items:center;gap:16px;cursor:pointer;transition:transform .3s}
.pk-header-brand:hover{transform:scale(1.05)}
.pk-logo{font-size:48px;filter:drop-shadow(0 0 20px rgba(139,92,246,.8));animation:float 3s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.pk-brand-text h1{font-size:28px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,#8b5cf6,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:2px}
.pk-brand-text p{font-size:12px;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:2px}
.pk-header-stats{display:flex;gap:16px;flex-wrap:wrap}
.pk-stat-card{background:rgba(139,92,246,.15);border:2px solid rgba(139,92,246,.3);border-radius:16px;padding:12px 20px;display:flex;align-items:center;gap:12px;transition:all .3s}
.pk-stat-card:hover{background:rgba(139,92,246,.25);border-color:rgba(139,92,246,.5);transform:translateY(-2px)}
.pk-pot-stat{background:rgba(16,185,129,.15);border-color:rgba(16,185,129,.3)}
.pk-pot-stat:hover{background:rgba(16,185,129,.25);border-color:rgba(16,185,129,.5)}
.pk-stat-icon{font-size:32px;filter:drop-shadow(0 2px 8px rgba(0,0,0,.3))}
.pk-stat-label{font-size:11px;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px}
.pk-stat-value{font-size:24px;font-weight:900;color:#10b981;text-shadow:0 0 20px rgba(16,185,129,.5);transition:all .3s}
.pk-pulse{animation:pulse .5s ease}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.15);color:#fbbf24}}

/* Enhanced Table Layout */
.pk-main-container{flex:1;padding:12px;display:flex;align-items:center;justify-content:center;overflow-y:auto}
.pk-table-wrapper{width:100%;max-width:1400px}
.pk-table{position:relative;background:radial-gradient(ellipse at center,#0d7540 0%,#0a5c32 60%,#084525 100%);border-radius:160px;padding:24px;border:12px solid #5a3a1a;box-shadow:inset 0 0 60px rgba(0,0,0,.6),0 20px 60px rgba(0,0,0,.5);min-height:450px;display:flex;flex-direction:column;justify-content:space-between;gap:24px}
.pk-table-felt{position:absolute;inset:20px;border-radius:140px;background:repeating-linear-gradient(45deg,transparent,transparent 4px,rgba(255,255,255,.02) 4px,rgba(255,255,255,.02) 8px);pointer-events:none}
.pk-player-section{display:flex;flex-direction:column;align-items:center;gap:12px;position:relative;z-index:2}
.pk-player-info{display:flex;align-items:center;gap:16px;background:rgba(0,0,0,.6);backdrop-filter:blur(10px);border:3px solid rgba(139,92,246,.4);border-radius:50px;padding:8px 20px 8px 8px;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.pk-player-avatar{width:56px;height:56px;background:linear-gradient(135deg,#8b5cf6,#6366f1);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:32px;border:3px solid rgba(255,255,255,.3);box-shadow:0 0 20px rgba(139,92,246,.6)}
.pk-cpu-avatar{background:linear-gradient(135deg,#ef4444,#dc2626)}
.pk-you-avatar{background:linear-gradient(135deg,#10b981,#059669)}
.pk-player-details{color:#fff}
.pk-player-name{font-size:18px;font-weight:900;letter-spacing:1px;margin-bottom:4px;display:flex;align-items:center;gap:8px}
.pk-dealer-btn{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;background:#fbbf24;color:#000;border-radius:50%;font-size:12px;font-weight:900;box-shadow:0 2px 8px rgba(251,191,36,.5)}
.pk-player-stack{display:flex;align-items:center;gap:6px;color:#10b981;font-size:16px;font-weight:700}
.pk-chip-icon{font-size:20px}
.pk-player-cards{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}

/* Bet Chips */
.pk-bet-chip{position:absolute;background:rgba(251,191,36,.9);border:3px solid #fbbf24;border-radius:50%;padding:8px 16px;box-shadow:0 8px 20px rgba(251,191,36,.4);z-index:5;animation:chipAppear .4s ease}
@keyframes chipAppear{0%{transform:scale(0) rotate(180deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
.pk-cpu-bet{bottom:-40px}
.pk-player-bet{top:-40px}
.pk-chip-stack{position:absolute;top:-6px;left:50%;transform:translateX(-50%);width:40px;height:8px;background:repeating-linear-gradient(90deg,#fbbf24,#fbbf24 4px,#f59e0b 4px,#f59e0b 8px);border-radius:4px}
.pk-chip-amount{font-weight:900;color:#000;font-size:14px;white-space:nowrap}

/* Board Section */
.pk-board-section{display:flex;flex-direction:column;align-items:center;gap:16px;position:relative}
.pk-stage-indicator{position:absolute;top:-28px;background:linear-gradient(135deg,#8b5cf6,#6366f1);border:3px solid #fff;border-radius:20px;padding:6px 20px;box-shadow:0 4px 16px rgba(139,92,246,.5)}
.pk-stage-text{font-size:14px;font-weight:900;color:#fff;letter-spacing:2px}
.pk-community-cards{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;min-height:100px}
.pk-pot-display{position:absolute;bottom:-32px;background:rgba(0,0,0,.75);backdrop-filter:blur(10px);border:3px solid #fbbf24;border-radius:30px;padding:8px 20px;box-shadow:0 8px 24px rgba(251,191,36,.4);display:flex;align-items:center;gap:10px;animation:potGlow 2s infinite}
@keyframes potGlow{0%,100%{box-shadow:0 8px 24px rgba(251,191,36,.4)}50%{box-shadow:0 8px 32px rgba(251,191,36,.7)}}
.pk-pot-chips{width:32px;height:24px;background:repeating-linear-gradient(90deg,#fbbf24,#fbbf24 3px,#f59e0b 3px,#f59e0b 6px);border-radius:50%;border:2px solid #f59e0b}
.pk-pot-amount{font-size:20px;font-weight:900;color:#fbbf24;text-shadow:0 0 12px rgba(251,191,36,.8);white-space:nowrap}

/* Enhanced Cards */
.pk-card:hover{transform:translateY(-8px) scale(1.05);box-shadow:0 16px 40px rgba(0,0,0,.5)}
.pk-glow{animation:cardGlow 2s infinite}
@keyframes cardGlow{0%,100%{box-shadow:0 10px 30px rgba(0,0,0,.4)}50%{box-shadow:0 10px 40px rgba(251,191,36,.8),0 0 30px rgba(251,191,36,.6)}}
.pk-card-shine{position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:linear-gradient(45deg,transparent 40%,rgba(255,255,255,.3) 50%,transparent 60%);animation:shine 3s infinite}
@keyframes shine{0%{transform:translateX(-100%) translateY(-100%)}100%{transform:translateX(100%) translateY(100%)}}
.pk-back-pattern{position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0 12px,transparent 12px 24px),repeating-linear-gradient(-45deg,rgba(255,255,255,.1) 0 12px,transparent 12px 24px)}
.pk-black{color:#1e293b}
.pk-center-suit{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px;opacity:.15;font-weight:900}

/* Status Banner */
.pk-status-banner{margin:20px 0;background:rgba(16,185,129,.2);border:2px solid rgba(16,185,129,.4);border-radius:16px;padding:16px 24px;display:flex;align-items:center;gap:12px;color:#10b981;font-weight:700;font-size:16px;box-shadow:0 4px 20px rgba(16,185,129,.2);animation:slideIn .4s ease}
@keyframes slideIn{0%{transform:translateX(-100%);opacity:0}100%{transform:translateX(0);opacity:1}}
.pk-status-icon{font-size:24px}

/* Action Panel */
.pk-action-panel{margin-top:24px;background:rgba(0,0,0,.3);backdrop-filter:blur(10px);border:2px solid rgba(139,92,246,.3);border-radius:24px;padding:24px;box-shadow:0 8px 32px rgba(0,0,0,.3)}
.pk-bet-slider{margin-bottom:20px;padding:20px;background:rgba(139,92,246,.1);border:2px solid rgba(139,92,246,.3);border-radius:16px}
.pk-slider-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.pk-slider-label{font-size:14px;color:rgba(255,255,255,.7);font-weight:600;text-transform:uppercase;letter-spacing:1px}
.pk-slider-amount{font-size:24px;font-weight:900;color:#fbbf24;text-shadow:0 0 12px rgba(251,191,36,.5)}
.pk-slider-input{width:100%;height:8px;border-radius:4px;background:rgba(255,255,255,.2);outline:none;cursor:pointer;margin-bottom:8px}
.pk-slider-input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#fbbf24,#f59e0b);cursor:pointer;box-shadow:0 4px 12px rgba(251,191,36,.5);transition:transform .2s}
.pk-slider-input::-webkit-slider-thumb:hover{transform:scale(1.2)}
.pk-slider-marks{display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,.5)}

/* Action Buttons */
.pk-action-buttons{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-bottom:16px}
.pk-action-btn{padding:16px 32px;border:none;border-radius:16px;font-weight:900;letter-spacing:1px;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);transition:all .2s;font-size:16px;display:flex;align-items:center;gap:8px;white-space:nowrap;position:relative;overflow:hidden}
.pk-action-btn::before{content:'';position:absolute;top:50%;left:50%;width:0;height:0;border-radius:50%;background:rgba(255,255,255,.3);transform:translate(-50%,-50%);transition:width .6s,height .6s}
.pk-action-btn:active::before{width:300px;height:300px}
.pk-action-btn:hover{transform:translateY(-3px);box-shadow:0 10px 30px rgba(0,0,0,.4)}
.pk-action-btn:active{transform:translateY(-1px)}
.pk-btn-disabled{opacity:.6;cursor:not-allowed;pointer-events:none}
.pk-btn-icon{font-size:20px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}
.pk-btn-label{position:relative;z-index:1}
.pk-btn-primary{background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)}
.pk-btn-check{background:linear-gradient(135deg,#64748b 0%,#475569 100%)}
.pk-btn-call{background:linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)}
.pk-btn-bet{background:linear-gradient(135deg,#10b981 0%,#059669 100%)}
.pk-btn-raise{background:linear-gradient(135deg,#f59e0b 0%,#d97706 100%)}
.pk-btn-fold{background:linear-gradient(135deg,#ef4444 0%,#dc2626 100%)}

/* Back Link */
.pk-back-link{display:block;text-align:center;color:rgba(255,255,255,.7);text-decoration:none;font-weight:700;cursor:pointer;background:none;border:none;padding:12px;font-size:14px;transition:color .3s}
.pk-back-link:hover{color:#fff}

/* Epic Result Overlay */
.pk-result-overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;z-index:10000;animation:overlayFade .5s ease}
@keyframes overlayFade{0%{opacity:0}100%{opacity:1}}
.pk-result-content{text-align:center;padding:48px;border-radius:32px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:resultZoom .6s cubic-bezier(.175,.885,.32,1.275);position:relative}
@keyframes resultZoom{0%{transform:scale(.3) rotate(-10deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
.pk-result-win{background:linear-gradient(135deg,#10b981,#059669);border:4px solid #fbbf24}
.pk-result-lose{background:linear-gradient(135deg,#ef4444,#dc2626);border:4px solid #991b1b}
.pk-result-split{background:linear-gradient(135deg,#3b82f6,#2563eb);border:4px solid #1e40af}
.pk-result-icon{font-size:96px;margin-bottom:24px;filter:drop-shadow(0,8px,24px rgba(0,0,0,.5));animation:iconPulse 1.5s infinite}
@keyframes iconPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
.pk-result-title{font-size:56px;font-weight:900;color:#fff;margin-bottom:12px;letter-spacing:3px;text-shadow:0 4px 20px rgba(0,0,0,.5)}
.pk-result-subtitle{font-size:20px;color:rgba(255,255,255,.9);font-weight:600;margin-bottom:24px}
.pk-result-confetti{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.confetti{position:absolute;top:-20px;font-size:24px;animation:confettiFall 3s linear infinite}
@keyframes confettiFall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(600px) rotate(720deg);opacity:0}}
.pk-overlay-btn{padding:16px 48px;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.4);border-radius:50px;color:#fff;font-size:18px;font-weight:900;cursor:pointer;transition:all .3s;backdrop-filter:blur(10px);margin-top:8px}
.pk-overlay-btn:hover{background:rgba(255,255,255,.3);border-color:rgba(255,255,255,.6);transform:scale(1.05)}
.pk-overlay-btn:active{transform:scale(0.98)}
.pk-play-again-btn{background:linear-gradient(135deg,#f59e0b,#d97706);border:3px solid #fbbf24;box-shadow:0 8px 24px rgba(251,191,36,.4);animation:btnPulse 2s infinite}
@keyframes btnPulse{0%,100%{box-shadow:0 8px 24px rgba(251,191,36,.4)}50%{box-shadow:0 8px 32px rgba(251,191,36,.7),0 0 40px rgba(251,191,36,.3)}}

/* Mining Animation */
.pk-mining-animation{position:absolute;width:100%;height:100%;top:0;left:0;overflow:hidden;pointer-events:none;z-index:0}
.pk-miner{position:absolute;font-size:48px;animation:mining 2s ease-in-out infinite}
.pk-miner-top{top:10%;left:15%;animation-delay:0s}
.pk-miner-bottom{bottom:15%;left:75%;animation-delay:1s}
@keyframes mining{0%,100%{transform:rotate(-15deg) translateY(0)}25%{transform:rotate(-25deg) translateY(-8px)}75%{transform:rotate(-5deg) translateY(-4px)}}
.pk-ground{position:absolute;width:200px;height:80px;background:linear-gradient(135deg,#92400e,#78350f);border-radius:50%;opacity:.6}
.pk-ground-top{top:18%;left:10%}
.pk-ground-bottom{bottom:18%;left:70%}
.pk-diamonds{position:absolute;width:200px;height:200px}
.pk-diamonds-right{right:5%;top:20%}
.pk-diamond{position:absolute;font-size:28px;animation:sparkle 2s ease-in-out infinite;filter:drop-shadow(0 0 10px rgba(96,165,250,.8))}
@keyframes sparkle{0%,100%{opacity:.4;transform:scale(1) rotate(0deg)}50%{opacity:1;transform:scale(1.2) rotate(180deg)}}
.pk-lose-icon{position:relative;z-index:1}
.pk-motivational-text{font-size:16px;color:rgba(255,255,255,.8);margin-top:12px;margin-bottom:16px;font-style:italic;position:relative;z-index:1}

/* Responsive Overrides */
@media (max-width: 768px){
  .pk-action-toast{top:70px;padding:12px 28px}
  .pk-toast-text{font-size:18px}
  .pk-header{padding:14px 20px}
  .pk-logo{font-size:40px}
  .pk-brand-text h1{font-size:24px}
  .pk-stat-card{padding:10px 16px}
  .pk-stat-icon{font-size:28px}
  .pk-stat-value{font-size:20px}
  .pk-result-title{font-size:42px}
  .pk-result-icon{font-size:72px}
}

@media (max-width: 480px){
  .pk-action-toast{padding:10px 24px}
  .pk-toast-text{font-size:16px}
  .pk-header{padding:12px 16px}
  .pk-logo{font-size:36px}
  .pk-brand-text h1{font-size:20px}
  .pk-stat-card{padding:8px 12px}
  .pk-stat-icon{font-size:24px}
  .pk-stat-value{font-size:18px}
  .pk-action-btn{padding:12px 20px;font-size:13px}
  .pk-result-title{font-size:32px}
  .pk-result-icon{font-size:60px}
}
`;