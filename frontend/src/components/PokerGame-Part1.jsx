import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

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
  const [dealerButton, setDealerButton] = useState("player");
  const pendingAction = useRef(null);

  // Show action feedback with animation
  const showActionFeedback = (action, amount = null) => {
    const feedbackMessages = {
      check: { text: " CHECK", color: "#64748b" },
      call: { text: ` CALL $$${amount}`, color: "#3b82f6" },
      bet: { text: ` BET $$${amount}`, color: "#10b981" },
      raise: { text: ` RAISE $$${amount}`, color: "#f59e0b" },
      fold: { text: " FOLD", color: "#ef4444" },
      deal: { text: " DEALING CARDS", color: "#8b5cf6" },
      new_hand: { text: " NEW HAND", color: "#8b5cf6" },
    };

    const feedback = feedbackMessages[action] || { text: action.toUpperCase(), color: "#8b5cf6" };
    setActionFeedback(feedback);
    setTimeout(() => setActionFeedback(null), 2000);
  };

  const fetchBalance = async () => {
    try {
      const res = await fetch(BAL, { method: "POST", credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (data?.ok && typeof data.balance !== "undefined") {
        setBankroll(Number(data.balance));
        setState((prev) => prev ? ({ ...prev, player: { ...prev.player, stack: Number(data.balance) }}) : prev);
      }
    } catch (e) {
      console.error("Balance fetch failed", e);
    }
  };

  const callApi = async (payload) => {
    setLoading(true);
    setMsg("");
    pendingAction.current = payload?.action || null;
    
    if (payload?.action) {
      showActionFeedback(payload.action, payload.amount);
    }

    try {
      const body = new URLSearchParams(payload);
      const res = await fetch(API, { method: "POST", body, credentials: "include" });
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
      }

      setState(json.state);
      if (json.message) setMsg(json.message);

      if (json.state.stage === "showdown") {
        const w = json.result?.winner || json.state.last_winner || null;
        setTimeout(() => {
          if (w === "player") setOverlay("win");
          else if (w === "cpu") setOverlay("lose");
          else if (w === "split") setOverlay("split");
          else setOverlay(null);
        }, 800);
      } else {
        setOverlay(null);
      }

      if (payload.action === "new_hand") {
        setDealerButton(prev => prev === "player" ? "cpu" : "player");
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

  const Card = ({ c, faceUp = true, index = 0, glowing = false }) => {
    const delay = `$${index * 0.08}s`;
    if (!c || !faceUp) {
      return (
        <div className={`pk-card pk-back $${animatingCards ? "pk-deal" : ""}`} style={{ animationDelay: delay }}>
          <div className="pk-back-pattern" />
        </div>
      );
    }
    const str = String(c).trim();
    const r = str.slice(0, -1);
    const s = str.slice(-1).toLowerCase();
    const suitSymbols = { h: "", d: "", c: "", s: "" };
    const suit = suitSymbols[s] || "";
    const red = s === "h" || s === "d";

    return (
      <div className={`pk-card $${red ? "pk-red" : "pk-black"} pk-flip-in $${animatingCards ? "pk-deal" : ""} $${glowing ? "pk-glow" : ""}`} style={{ animationDelay: delay }}>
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
      <div className="pk-screen">
        <style>{pokerCss}</style>
        <div className="pk-loading-screen">
          <div className="pk-loading-content">
            <div className="pk-spinner-ring"></div>
            <h2 className="pk-loading-title">TEXAS HOLD EM</h2>
            <p className="pk-loading-text">Shuffling the deck...</p>
            <div className="pk-loading-cards">
              {["","","",""].map((suit, i) => (
                <span key={i} className="pk-loading-suit" style={{ animationDelay: `$${i * 0.1}s` }}>{suit}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const pl = state.player || {};
  const cpu = state.cpu || {};
  const board = state.board || [];
  const pot = Number(state.pot || 0);
  const minRaise = Number(state.min_raise || 20);
  const stage = String(state.stage || "predeal");
  const buttons = state.buttons || [];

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
        <div className="pk-header-brand" onClick={() => navigate("/LandingPage")}>
          <span className="pk-logo"></span>
          <div className="pk-brand-text">
            <h1>TEXAS HOLD EM</h1>
            <p>Gamblers Paradise</p>
          </div>
        </div>
        <div className="pk-header-stats">
          <div className="pk-stat-card">
            <span className="pk-stat-icon"></span>
            <div>
              <div className="pk-stat-label">Balance</div>
              <div className={`pk-stat-value $${chipAnimation ? "pk-pulse" : ""}`}>
                ${bankroll ?? pl.stack ?? 0}
              </div>
            </div>
          </div>
          <div className="pk-stat-card pk-pot-stat">
            <span className="pk-stat-icon"></span>
            <div>
              <div className="pk-stat-label">Pot</div>
              <div className={`pk-stat-value $${chipAnimation ? "pk-pulse" : ""}`}>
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
                <div className="pk-player-avatar pk-cpu-avatar"></div>
                <div className="pk-player-details">
                  <h3 className="pk-player-name">
                    CPU
                    {dealerButton === "cpu" && <span className="pk-dealer-btn">D</span>}
                  </h3>
                  <div className="pk-player-stack">
                    <span className="pk-chip-icon"></span>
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
                <div className="pk-player-avatar pk-you-avatar"></div>
                <div className="pk-player-details">
                  <h3 className="pk-player-name">
                    YOU
                    {dealerButton === "player" && <span className="pk-dealer-btn">D</span>}
                  </h3>
                  <div className="pk-player-stack">
                    <span className="pk-chip-icon"></span>
                    ${pl.stack ?? 0}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {msg && (
            <div className="pk-status-banner">
              <span className="pk-status-icon">?</span>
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
                  onChange={(e) => setBetAmt(Number(e.target.value))}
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
                  deal: { class: "pk-btn-primary", icon: "" },
                  new_hand: { class: "pk-btn-primary", icon: "" },
                  check: { class: "pk-btn-check", icon: "" },
                  call: { class: "pk-btn-call", icon: "" },
                  bet: { class: "pk-btn-bet", icon: "" },
                  raise: { class: "pk-btn-raise", icon: "" },
                  fold: { class: "pk-btn-fold", icon: "" },
                };

                const config = buttonConfig[a] || { class: "pk-btn-primary", icon: "" };
                const amount = (a === "bet" || a === "raise") ? betAmt : 0;

                return (
                  <button
                    key={i}
                    className={`pk-action-btn $${config.class} $${loading ? "pk-btn-disabled" : ""}`}
                    onClick={() => act(a, amount)}
                    disabled={loading}
                  >
                    <span className="pk-btn-icon">{config.icon}</span>
                    <span className="pk-btn-label">{label}</span>
                  </button>
                );
              })}
            </div>

            <button className="pk-back-link" onClick={() => navigate("/LandingPage")}>
               Back to Games
            </button>
          </div>
        </div>
      </div>

      {overlay && (
        <div className="pk-result-overlay">
          <div className={`pk-result-content pk-result-$${overlay}`}>
            {overlay === "win" && (
              <>
                <div className="pk-result-icon"></div>
                <h2 className="pk-result-title">VICTORY!</h2>
                <p className="pk-result-subtitle">You won the hand</p>
                <div className="pk-result-confetti">
                  {[...Array(20)].map((_, i) => (
                    <span key={i} className="confetti" style={{ left: `$${Math.random() * 100}%`, animationDelay: `$${Math.random() * 0.5}s` }}></span>
                  ))}
                </div>
              </>
            )}
            {overlay === "lose" && (
              <>
                <div className="pk-result-icon"></div>
                <h2 className="pk-result-title">CPU Wins</h2>
                <p className="pk-result-subtitle">Better luck next time</p>
              </>
            )}
            {overlay === "split" && (
              <>
                <div className="pk-result-icon"></div>
                <h2 className="pk-result-title">SPLIT POT</h2>
                <p className="pk-result-subtitle">Tie game!</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
