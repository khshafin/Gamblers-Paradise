import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import AppWithRouter from './App.jsx'
import { AudioProvider } from './contexts/AudioContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AudioProvider>
      <AppWithRouter />
    </AudioProvider>
  </StrictMode>,
)
