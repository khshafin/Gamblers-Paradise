import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import backgroundMusic from '../assets/sounds/ambient/background-music.mp3';

const AudioContext = createContext();

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return context;
};

export const AudioProvider = ({ children }) => {
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Load settings from localStorage
    const savedMusicMuted = localStorage.getItem('musicMuted') === 'true';
    const savedSoundMuted = localStorage.getItem('soundMuted') === 'true';
    setIsMusicMuted(savedMusicMuted);
    setIsSoundMuted(savedSoundMuted);
  }, []);

  // Start music automatically on mount if not muted, and retry on user interaction if blocked
  useEffect(() => {
    if (!isMusicMuted && audioRef.current && !musicStarted) {
      audioRef.current.volume = 0.3;
      audioRef.current.play()
        .then(() => setMusicStarted(true))
        .catch(() => {
          // If autoplay is blocked, listen for first user interaction to start music
          const resumeMusic = () => {
            if (audioRef.current && !isMusicMuted && !musicStarted) {
              audioRef.current.play().then(() => setMusicStarted(true)).catch(() => {});
            }
            window.removeEventListener('pointerdown', resumeMusic);
            window.removeEventListener('keydown', resumeMusic);
          };
          window.addEventListener('pointerdown', resumeMusic);
          window.addEventListener('keydown', resumeMusic);
        });
    }
  }, [isMusicMuted, musicStarted]);

  const startMusic = () => {
    if (audioRef.current && !musicStarted) {
      audioRef.current.volume = 0.3; // Set volume to 30%
      audioRef.current.play().catch(err => {
        console.log('Autoplay prevented:', err);
      });
      setMusicStarted(true);
    }
  };

  const toggleMusic = () => {
    const newMuted = !isMusicMuted;
    setIsMusicMuted(newMuted);
    localStorage.setItem('musicMuted', newMuted);
    
    if (audioRef.current) {
      audioRef.current.muted = newMuted;
      if (!newMuted && !musicStarted) {
        startMusic();
      }
    }
  };

  const toggleSound = () => {
    const newMuted = !isSoundMuted;
    setIsSoundMuted(newMuted);
    localStorage.setItem('soundMuted', newMuted);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMusicMuted;
    }
    // Expose mute state globally for SoundManager
    if (typeof window !== 'undefined') {
      window.__AUDIO_CONTEXT_MUTE_STATE__ = isSoundMuted;
    }
  }, [isMusicMuted, isSoundMuted]);

  return (
    <AudioContext.Provider value={{ 
      isMusicMuted, 
      isSoundMuted, 
      toggleMusic, 
      toggleSound,
      startMusic 
    }}>
      <audio 
        ref={audioRef} 
        src={backgroundMusic} 
        loop 
        muted={isMusicMuted}
      />
      {children}
    </AudioContext.Provider>
  );
};
