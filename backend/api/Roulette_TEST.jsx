import { useNavigate } from 'react-router-dom';

export default function Roulette() {
  const navigate = useNavigate();
  
  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #573ff5 0%, #7c3aed 100%)', 
      height: '100vh', 
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '32px',
      fontFamily: 'Arial, sans-serif',
      gap: '20px'
    }}>
      <div style={{ fontSize: '64px' }}>🎰</div>
      <div style={{ fontWeight: 'bold', fontSize: '48px' }}>NEW ROULETTE DESIGN</div>
      <div style={{ fontSize: '24px', opacity: 0.8 }}>If you see this, the file is loading correctly!</div>
      <button 
        onClick={() => navigate('/CSE442/2025-Fall/cse-442l/Shamil/LandingPage')}
        style={{
          padding: '16px 32px',
          fontSize: '20px',
          background: 'white',
          color: '#573ff5',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: 'bold',
          marginTop: '40px'
        }}
      >
        Back to Games
      </button>
    </div>
  );
}
