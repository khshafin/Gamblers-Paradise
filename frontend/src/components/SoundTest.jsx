import { playSound, playWinSound, toggleSound, setSoundVolume, getSoundSettings } from '../utils/SoundManager';
import { useState, useEffect } from 'react';

export default function SoundTest() {
  const [settings, setSettings] = useState(getSoundSettings());

  const updateSettings = () => {
    setSettings(getSoundSettings());
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Sound System Test</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label>
          Volume: {Math.round(settings.volume * 100)}%
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={settings.volume * 100}
            onChange={(e) => {
              setSoundVolume(e.target.value / 100);
              updateSettings();
            }}
            style={{ width: '100%', marginTop: '10px' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => {
          toggleSound();
          updateSettings();
        }}>
          {settings.enabled ? 'Mute All Sounds' : 'Enable Sounds'}
        </button>
      </div>

      <h2>UI Sounds</h2>
      <button onClick={() => playSound('buttonClick')}>Button Click</button>
      <button onClick={() => playSound('buttonHover')}>Button Hover</button>

      <h2>Game Sounds</h2>
      <button onClick={() => playSound('betPlaced')}>Bet Placed</button>
      <button onClick={() => playSound('cardDeal')}>Card Deal</button>
      <button onClick={() => playSound('diceRoll')}>Dice Roll</button>
      <button onClick={() => playSound('slotSpin')}>Slot Spin</button>
      <button onClick={() => playSound('rouletteSpin')}>Roulette Spin</button>

      <h2>Result Sounds</h2>
      <button onClick={() => playSound('winSmall')}>Small Win</button>
      <button onClick={() => playSound('winBig')}>Big Win</button>
      <button onClick={() => playSound('lose')}>Lose</button>
      <button onClick={() => playSound('push')}>Push/Tie</button>

      <h2>Smart Win Sound (based on amount)</h2>
      <button onClick={() => playWinSound(20, 10)}>2x Win</button>
      <button onClick={() => playWinSound(50, 10)}>5x Win</button>
      <button onClick={() => playWinSound(150, 10)}>15x Win (Jackpot)</button>
    </div>
  );
}