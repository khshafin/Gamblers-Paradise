import React from 'react';
import { useAudio } from '../contexts/AudioContext';
import './GlobalAudioControls.css';

const GlobalAudioControls = () => {
  const { isMusicMuted, isSoundMuted, toggleMusic, toggleSound, startMusic } = useAudio();

  // Ensure music starts on first interaction
  const handleMusicClick = () => {
    startMusic();
    toggleMusic();
  };

  return (
    <div className="global-audio-controls">
      <button className="lp-action-btn global-audio-btn small" onClick={handleMusicClick} title={isMusicMuted ? 'Unmute Music' : 'Mute Music'}>
        {isMusicMuted ? '🔇' : '🎵'}
      </button>
      <button className="lp-action-btn global-audio-btn small" onClick={toggleSound} title={isSoundMuted ? 'Unmute Sounds' : 'Mute Sounds'}>
        {isSoundMuted ? '🔕' : '🔔'}
      </button>
    </div>
  );
};

export default GlobalAudioControls;
