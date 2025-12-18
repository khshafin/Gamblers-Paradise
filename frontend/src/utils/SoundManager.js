// SoundManager.js - Centralized sound management for the casino app

// Import all sounds directly (Vite will handle the paths)
import buttonClickSound from '../assets/sounds/ui/button-click.mp3';
import buttonHoverSound from '../assets/sounds/ui/button-hover.mp3';
import betPlacedSound from '../assets/sounds/game/bet-placed.mp3';
import cardDealSound from '../assets/sounds/game/card-deal.mp3';
import diceRollSound from '../assets/sounds/game/dice-roll.mp3';
import slotSpinSound from '../assets/sounds/game/slot-spin.mp3';
import rouletteSpinSound from '../assets/sounds/game/roulette-spin.mp3';
import winSmallSound from '../assets/sounds/results/win-small.mp3';
import winBigSound from '../assets/sounds/results/win-big.mp3';
import loseSound from '../assets/sounds/results/lose.mp3';
import pushSound from '../assets/sounds/results/push.mp3';
import backgroundMusic from '../assets/sounds/ambient/background-music.mp3';

class SoundManager {
  constructor() {
    this.sounds = {};
    this.volume = 0.5; // 50% default volume
    // Use AudioContext mute state if available, else fallback to localStorage
    this.enabled = this.getInitialEnabled();
    // Preload all sounds
    this.loadSounds();
  }

  getInitialEnabled() {
    // Try to read from localStorage (legacy)
    const soundMuted = localStorage.getItem('soundMuted');
    if (soundMuted !== null) {
      return soundMuted !== 'true';
    }
    // Try to read from soundSettings (legacy)
    const savedSettings = localStorage.getItem('soundSettings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        return settings.enabled ?? true;
      } catch (e) {
        console.warn('Failed to load sound settings:', e);
      }
    }
    return true;
  }

  loadSounds() {
    // UI Sounds
    this.registerSound('buttonClick', buttonClickSound, 0.3);
    this.registerSound('buttonHover', buttonHoverSound, 0.2);
    
    // Game Sounds
    this.registerSound('betPlaced', betPlacedSound, 0.4);
    this.registerSound('cardDeal', cardDealSound, 0.4);
    this.registerSound('cardFlip', cardDealSound, 0.4); // reuse
    this.registerSound('diceRoll', diceRollSound, 0.5);
    this.registerSound('slotSpin', slotSpinSound, 0.5);
    this.registerSound('rouletteSpin', rouletteSpinSound, 0.5);
    this.registerSound('chipCollect', betPlacedSound, 0.3); // reuse
    
    // Result Sounds
    this.registerSound('winSmall', winSmallSound, 0.6);
    this.registerSound('winBig', winBigSound, 0.7);
    this.registerSound('winJackpot', winBigSound, 0.8); // reuse
    this.registerSound('lose', loseSound, 0.4);
    this.registerSound('push', pushSound, 0.4);
    
    // Background Music
    this.registerSound('backgroundMusic', backgroundMusic, 0.25);
  }

  registerSound(name, path, defaultVolume = 0.5) {
    try {
      const audio = new Audio(path);
      audio.volume = defaultVolume * this.volume;
      audio.preload = 'auto';
      
      // Handle load errors gracefully
      audio.addEventListener('error', (e) => {
        console.warn(`Failed to load sound: ${name}`, e);
      });
      
      this.sounds[name] = {
        audio,
        defaultVolume
      };
    } catch (error) {
      console.warn(`Error registering sound ${name}:`, error);
    }
  }

  play(soundName, volumeMultiplier = 1.0) {
    // Try to get global mute state from window (set by AudioContext)
    let globalMuted = false;
    if (typeof window !== 'undefined' && window.__AUDIO_CONTEXT_MUTE_STATE__ !== undefined) {
      globalMuted = window.__AUDIO_CONTEXT_MUTE_STATE__;
    } else {
      // Fallback to localStorage
      const soundMuted = localStorage.getItem('soundMuted');
      if (soundMuted !== null) {
        globalMuted = soundMuted === 'true';
      } else {
        globalMuted = !this.enabled;
      }
    }
    if (globalMuted) return;

    const sound = this.sounds[soundName];
    if (!sound) {
      console.warn(`Sound not found: ${soundName}`);
      return;
    }

    try {
      // Clone the audio to allow overlapping plays
      const audioClone = sound.audio.cloneNode();
      audioClone.volume = sound.defaultVolume * this.volume * volumeMultiplier;

      // Play and cleanup
      const playPromise = audioClone.play();

      if (playPromise !== undefined) {
        playPromise.catch(err => {
          // Ignore errors (e.g., user hasn't interacted with page yet)
          if (err.name !== 'AbortError') {
            console.debug('Audio play prevented:', err.message);
          }
        });
      }

      // Clean up after playing
      audioClone.addEventListener('ended', () => {
        audioClone.remove();
      });
    } catch (error) {
      console.debug('Error playing sound:', error);
    }
  }

  playBackgroundMusic(loop = true) {
    if (!this.enabled) return;
    if (!this.sounds['backgroundMusic']) return;
    if (this._bgAudio && !this._bgAudio.paused) return;
    this._bgAudio = this.sounds['backgroundMusic'].audio.cloneNode();
    this._bgAudio.volume = this.sounds['backgroundMusic'].defaultVolume * this.volume;
    this._bgAudio.loop = loop;
    this._bgAudio.play().catch(() => {});
  }

  stopBackgroundMusic() {
    if (this._bgAudio) {
      this._bgAudio.pause();
      this._bgAudio.currentTime = 0;
      this._bgAudio = null;
    }
  }

  // Convenience method for win sounds based on amount
  playWin(amount, betAmount) {
    if (betAmount === 0) {
      this.play('winSmall');
      return;
    }
    
    const multiplier = amount / betAmount;
    
    if (multiplier >= 10) {
      this.play('winJackpot');
    } else if (multiplier >= 3) {
      this.play('winBig');
    } else if (multiplier > 0) {
      this.play('winSmall');
    }
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    
    // Update all existing sounds
    Object.values(this.sounds).forEach(sound => {
      if (sound && sound.audio) {
        sound.audio.volume = sound.defaultVolume * this.volume;
      }
    });
    
    this.saveSettings();
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.saveSettings();
  }

  toggle() {
    this.enabled = !this.enabled;
    this.saveSettings();
    return this.enabled;
  }

  saveSettings() {
    try {
      localStorage.setItem('soundSettings', JSON.stringify({
        enabled: this.enabled,
        volume: this.volume
      }));
    } catch (e) {
      console.warn('Failed to save sound settings:', e);
    }
  }

  getSettings() {
    return {
      enabled: this.enabled,
      volume: this.volume
    };
  }
}

// Create singleton instance
const soundManager = new SoundManager();

// Export convenience functions
export const playSound = (soundName, volumeMultiplier) => 
  soundManager.play(soundName, volumeMultiplier);

export const playWinSound = (amount, betAmount) => 
  soundManager.playWin(amount, betAmount);

export const setSoundVolume = (volume) => 
  soundManager.setVolume(volume);

export const setSoundEnabled = (enabled) => 
  soundManager.setEnabled(enabled);

export const toggleSound = () => 
  soundManager.toggle();

export const getSoundSettings = () => 
  soundManager.getSettings();

export default soundManager;