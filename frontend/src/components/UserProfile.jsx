import { useState, useEffect } from 'react'
import { playSound } from '../utils/SoundManager'
import { useNavigate } from 'react-router-dom'
import profileDefault from '../assets/pfps/profile-picture-default.png';
import profileCards from '../assets/pfps/profile-picture-cards.png';
import profileDice from '../assets/pfps/profile-picture-dice.png';
import profileCat from '../assets/pfps/profile-picture-cat.png';

const API = 'http://localhost:8000/api/EditProfile.php';

export default function UserProfile() {
  const [message, setMessage] = useState('')
  const [username, setUsername] = useState('guest')
  const [points, setPoints] = useState(0)
  const [loading, setLoading] = useState(true)
  const [selectedCard, setSelectedCard] = useState(null)
  const [selectedAvatar, setSelectedAvatar] = useState(1)
  const [purchasedAvatars, setPurchasedAvatars] = useState({ 1: true, 2: false, 3: false, 4: false })
  const [showAvatarSelector, setShowAvatarSelector] = useState(false)
  const navigate = useNavigate()

  const showMessage = (text) => {
    setMessage(text)
    setTimeout(() => setMessage(''), 3000)
  }

  // Fetch avatar data
  const fetchAvatar = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/avatar.php', {
        credentials: 'include',
      })
      const data = await res.json()
      console.log('Avatar API Response:', data)
      if (data.ok) {
        console.log('Selected Avatar:', data.selectedAvatar)
        console.log('Purchased Avatars:', data.purchasedAvatars)
        setSelectedAvatar(data.selectedAvatar || 1)
        // Convert purchased avatars to ensure numeric keys
        const purchased = {
          1: data.purchasedAvatars?.['1'] || data.purchasedAvatars?.[1] || true,
          2: data.purchasedAvatars?.['2'] || data.purchasedAvatars?.[2] || false,
          3: data.purchasedAvatars?.['3'] || data.purchasedAvatars?.[3] || false,
          4: data.purchasedAvatars?.['4'] || data.purchasedAvatars?.[4] || false
        }
        console.log('Processed Purchased Avatars:', purchased)
        setPurchasedAvatars(purchased)
      } else {
        console.error('Avatar API error:', data.message)
      }
    } catch (err) {
      console.error('Avatar fetch error:', err)
    }
  }

  // Fetch username and balance
  const fetchUserData = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/userProfile.php', {
        credentials: 'include',
      })
      const data = await res.json()
      if (data.ok) {
        setUsername(data.username)
        setPoints(data.balance)
      } else {
        console.error(data.message || 'Unknown error')
        showMessage('Failed to load user info')
      }
      setLoading(false)
    } catch (err) {
      console.error('Fetch error:', err)
      showMessage('Error connecting to server')
      setLoading(false)
    }
  }

  // const fetchProfile = async () => {
  //   try {
  //     const res = await fetch(API, {
  //       method: "GET", credentials: "include"
  //     });

  //     const text = await res.text();
  //     let data = {};
  //     try {
  //       data = text ? JSON.parse(text) : {};
  //     } catch (parseErr) {
  //       console.error('JSON parse error:', parseErr);
  //     }

  //     if (!res.ok) {
  //       console.error(data.error || 'Failed to load profile');
  //       showMessage('Failed to load profile info');
  //       return;
  //     }

  //     if (data.selectedAvatar) setSelectedAvatar(data.selectedAvatar);
  //   } catch (err) {
  //     console.error('Fetch error:', err);
  //     showMessage('Error connecting to server');
  //   }
  // }

  useEffect(() => {
    fetchUserData()
    //fetchProfile()
    fetchAvatar()
    // Refresh balance and avatar every 5 seconds to keep it in sync
    const interval = setInterval(() => {
      fetchUserData()
      fetchAvatar()
      //fetchProfile()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleAvatarChange = async (avatarId) => {
    try {
      const res = await fetch('http://localhost:8000/api/avatar.php', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatarId })
      })
      const data = await res.json()
      if (data.ok) {
        setSelectedAvatar(avatarId)
        setShowAvatarSelector(false)
        showMessage('Avatar updated successfully!')
      } else {
        showMessage(data.message || 'Failed to update avatar')
      }
    } catch (err) {
      console.error('Avatar update error:', err)
      showMessage('Error updating avatar')
    }
  }

  const getAvatarIcon = (avatarId) => {
    const avatars = {
      1: profileDefault,
      2: profileCards,
      3: profileDice,
      4: profileCat
    }
    return avatars[avatarId] || '👤'
  }

  // const getAvatarClass = (avatarId) => {
  //   const classes = {
  //     1: '',
  //     2: 'avatar2',
  //     3: 'avatar3',
  //     4: 'avatar4'
  //   }
  //   return classes[avatarId] || ''
  // }

  const actionCards = [
    {
      id: 'stats',
      icon: '📊',
      title: 'STATISTICS',
      desc: 'View your gaming performance',
      color: 'primary',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
      action: () => navigate("/UserStats")
    },
    {
      id: 'watchad',
      icon: '🎥',
      title: 'WATCH AD',
      desc: 'Earn rewards by watching ads',
      color: 'warning',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      action: () => navigate("/WatchAd")
    },
    {
      id: 'edit',
      icon: '✏️',
      title: 'EDIT PROFILE',
      desc: 'Customize your account',
      color: 'info',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      action: () => navigate("/EditProfile")
    },
    {
      id: 'logout',
      icon: '🚪',
      title: 'LOG OUT',
      desc: 'Exit your session',
      color: 'danger',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      action: () => navigate("/")
    }
  ]

  return (
    <div className="up-screen">
      <style>{userProfileCss}</style>
      
      {/* Animated Background */}
      <div className="up-bg-animation">
        <div className="up-orb up-orb-1"></div>
        <div className="up-orb up-orb-2"></div>
        <div className="up-orb up-orb-3"></div>
      </div>

      {/* Top Navigation Bar */}
      <nav className="up-navbar">
        <div className="up-nav-brand">
          <span className="up-nav-logo">💰</span>
          <span className="up-nav-title">GAMBLERS PARADISE</span>
        </div>
        <div className="up-nav-links">
          <button className="up-nav-btn" onClick={() => { playSound('buttonClick'); navigate("/LandingPage") }}> 
            <span className="up-nav-icon">🎮</span>
            <span>Games</span>
          </button>
          <button className="up-nav-btn" onClick={() => { playSound('buttonClick'); navigate('/Shop') }}>
            <span className="up-nav-icon">🛒</span>
            <span>Shop</span>
          </button>
          <button className="up-nav-btn" onClick={() => { playSound('buttonClick'); navigate('/Leaderboard') }}>
            <span className="up-nav-icon">🏆</span>
            <span>Leaderboard</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="up-main">
        <div className="up-container">
          {/* Hero Section */}
          <div className="up-hero">
            <div className="up-hero-bg"></div>
            <div className="up-hero-content">
              <div className="up-avatar-wrapper">
              <div className="up-avatar" onClick={() => setShowAvatarSelector(!showAvatarSelector)} style={{ cursor: 'pointer' }}>
                  <div className="up-avatar-ring"></div>
                  <div className="up-avatar-ring-2"></div>
                  <img src={getAvatarIcon(selectedAvatar)} alt="pfp" className="up-avatar-icon" />
                  {/* <div className={`up-avatar-icon ${getAvatarClass(selectedAvatar)}`}>{getAvatarIcon(selectedAvatar)}</div> */}
                </div>
              </div>
              <h1 className="up-username">{loading ? '...' : username}</h1>
              <p className="up-subtitle">Master Gambler{selectedAvatar}</p>
              
              {/* Balance Display */}
              <div className="up-balance-card">
                <div className="up-balance-shimmer"></div>
                <div className="up-balance-content">
                  <div className="up-balance-label">
                    <span className="up-balance-icon">💵</span>
                    <span>Total Balance</span>
                  </div>
                  <div className="up-balance-amount">
                    ${loading ? '...' : points.toLocaleString()}
                  </div>
                  <div className="up-balance-sparkles">
                    <span className="up-sparkle">✨</span>
                    <span className="up-sparkle">✨</span>
                    <span className="up-sparkle">✨</span>
                  </div>
                </div>
              </div>

              <div className="up-hero-buttons">
                <button className="up-stats-btn" onClick={() => { playSound('buttonClick'); navigate("/UserStats") }}> 
                  <span className="up-stats-icon">📊</span>
                  <span>View Statistics</span>
                </button>
                <button className="up-back-btn" onClick={() => { playSound('buttonClick'); navigate("/LandingPage") }}> 
                  <span>← Back to Games</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="up-quick-stats">
            <div className="up-stat-card">
              <div className="up-stat-icon">🎯</div>
              <div className="up-stat-info">
                <div className="up-stat-label">Win Rate</div>
                <div className="up-stat-value">Coming Soon</div>
              </div>
            </div>
            <div className="up-stat-card">
              <div className="up-stat-icon">🎲</div>
              <div className="up-stat-info">
                <div className="up-stat-label">Games Played</div>
                <div className="up-stat-value">Coming Soon</div>
              </div>
            </div>
            <div className="up-stat-card">
              <div className="up-stat-icon">🏅</div>
              <div className="up-stat-info">
                <div className="up-stat-label">Rank</div>
                <div className="up-stat-value">Coming Soon</div>
              </div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="up-section-title">Quick Actions</div>
          <div className="up-actions-grid">
            {actionCards.map((card) => (
              <button
                key={card.id}
                className={`up-action-card ${selectedCard === card.id ? 'up-selected' : ''}`}
                onClick={() => { playSound('buttonClick'); card.action(); }}
                onMouseEnter={() => setSelectedCard(card.id)}
                onMouseLeave={() => setSelectedCard(null)}
                style={{ '--card-gradient': card.gradient }}
              >
                <div className="up-card-glow"></div>
                <div className="up-card-content">
                  <div className="up-action-icon-wrapper">
                    <div className="up-action-icon">{card.icon}</div>
                  </div>
                  <div className="up-action-title">{card.title}</div>
                  <div className="up-action-desc">{card.desc}</div>
                  <div className="up-card-arrow">→</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>



      {/* Message Display */}
      {message && (
        <div className="up-message">
          <span className="up-message-icon">ℹ️</span>
          {message}
        </div>
      )}
    </div>
  )
}

const userProfileCss = `
* { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translate(-50%, 20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes sparkle {
  0%, 100% { opacity: 0; transform: scale(0); }
  50% { opacity: 1; transform: scale(1); }
}

@keyframes orb-float {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(30px, -30px); }
  66% { transform: translate(-20px, 20px); }
}

.up-screen {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #0a0e1a;
  font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
  color: #fff;
  position: relative;
  overflow: hidden;
}

/* Animated Background */
.up-bg-animation {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.up-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: orb-float 20s ease-in-out infinite;
}

.up-orb-1 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #8b5cf6, transparent);
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.up-orb-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #6366f1, transparent);
  top: 50%;
  right: 10%;
  animation-delay: 7s;
}

.up-orb-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, #ec4899, transparent);
  bottom: 10%;
  left: 30%;
  animation-delay: 14s;
}

/* Navigation Bar */
.up-navbar {
  background: rgba(10, 14, 26, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  animation: slideDown 0.5s ease;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
  flex-shrink: 0;
}

.up-nav-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.up-nav-logo {
  font-size: 26px;
  filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.8));
  animation: float 3s ease-in-out infinite;
}

.up-nav-title {
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-nav-links {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.up-nav-btn {
  background: rgba(139, 92, 246, 0.1);
  border: 1px solid rgba(139, 92, 246, 0.3);
  color: #fff;
  padding: 8px 16px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.up-nav-icon {
  font-size: 16px;
}

.up-nav-btn:hover {
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
}

/* Main Content */
.up-main {
  flex: 1;
  padding: 20px 24px;
  overflow-y: auto;
  animation: fadeIn 0.6s ease;
  position: relative;
  z-index: 1;
}

.up-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Hero Section */
.up-hero {
  position: relative;
  margin-bottom: 24px;
  border-radius: 20px;
  overflow: hidden;
  animation: scaleIn 0.6s ease;
}

.up-hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(99, 102, 241, 0.2) 50%, rgba(236, 72, 153, 0.2) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 32px;
}

.up-hero-content {
  position: relative;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;
}

/* Avatar */
.up-avatar-wrapper {
  position: relative;
  animation: float 4s ease-in-out infinite;
}

.up-avatar {
  position: relative;
  width: 120px;
  height: 120px;
}

.up-avatar-ring,
.up-avatar-ring-2 {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  border: 3px solid;
  border-color: #8b5cf6 transparent #ec4899 transparent;
  animation: rotate 3s linear infinite;
}

.up-avatar-ring-2 {
  inset: -20px;
  border-color: #6366f1 transparent #8b5cf6 transparent;
  animation-duration: 4s;
  animation-direction: reverse;
}

.up-avatar-icon {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 60px;
  border: 4px solid rgba(139, 92, 246, 0.5);
  box-shadow: 0 0 40px rgba(139, 92, 246, 0.6), inset 0 0 20px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
}

.up-username {
  font-size: 36px;
  font-weight: 900;
  background: linear-gradient(135deg, #fff 0%, #8b5cf6 50%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 1.5px;
  text-shadow: 0 0 40px rgba(139, 92, 246, 0.5);
  margin: 0;
}

.up-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2.5px;
}

/* Balance Card */
.up-balance-card {
  position: relative;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);
  border: 2px solid rgba(16, 185, 129, 0.4);
  border-radius: 16px;
  padding: 20px 32px;
  min-width: 260px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(16, 185, 129, 0.3);
  transition: all 0.3s;
}

.up-balance-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 48px rgba(16, 185, 129, 0.5);
}

.up-balance-shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}

.up-balance-content {
  position: relative;
  z-index: 1;
}

.up-balance-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 700;
  margin-bottom: 6px;
}

.up-balance-icon {
  font-size: 14px;
  animation: pulse-glow 2s ease-in-out infinite;
}

.up-balance-amount {
  font-size: 42px;
  font-weight: 900;
  color: #10b981;
  text-shadow: 0 0 30px rgba(16, 185, 129, 0.8), 0 0 60px rgba(16, 185, 129, 0.4);
  letter-spacing: 1px;
}

.up-balance-sparkles {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 8px;
}

.up-sparkle {
  font-size: 16px;
  animation: sparkle 2s ease-in-out infinite;
}

.up-sparkle:nth-child(1) { animation-delay: 0s; }
.up-sparkle:nth-child(2) { animation-delay: 0.7s; }
.up-sparkle:nth-child(3) { animation-delay: 1.4s; }

.up-back-btn {
  background: rgba(100, 116, 139, 0.2);
  border: 1px solid rgba(100, 116, 139, 0.4);
  color: #fff;
  padding: 12px 32px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.up-back-btn:hover {
  background: rgba(100, 116, 139, 0.4);
  transform: translateX(-4px);
  box-shadow: 0 4px 16px rgba(100, 116, 139, 0.4);
}

.up-hero-buttons {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.up-stats-btn {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(99, 102, 241, 0.3) 100%);
  border: 2px solid rgba(139, 92, 246, 0.6);
  color: #fff;
  padding: 14px 36px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
}

.up-stats-icon {
  font-size: 20px;
}

.up-stats-btn:hover {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.5) 0%, rgba(99, 102, 241, 0.5) 100%);
  border-color: rgba(139, 92, 246, 0.8);
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(139, 92, 246, 0.6);
}

/* Quick Stats */
.up-quick-stats {
  display: none;
}

.up-stat-card {
  background: rgba(139, 92, 246, 0.05);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s;
}

.up-stat-card:hover {
  background: rgba(139, 92, 246, 0.1);
  border-color: rgba(139, 92, 246, 0.4);
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.3);
}

.up-stat-icon {
  font-size: 40px;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.5));
}

.up-stat-info {
  flex: 1;
}

.up-stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  margin-bottom: 4px;
}

.up-stat-value {
  font-size: 20px;
  font-weight: 900;
  color: #fff;
}

/* Section Title */
.up-section-title {
  font-size: 22px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 18px;
  text-align: center;
  letter-spacing: 1.5px;
  animation: slideDown 0.6s ease 0.3s both;
}

/* Action Cards */
.up-actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 18px;
  animation: slideDown 0.6s ease 0.4s both;
}

.up-action-card {
  position: relative;
  background: rgba(10, 14, 26, 0.6);
  border: 2px solid rgba(139, 92, 246, 0.2);
  border-radius: 16px;
  padding: 0;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  overflow: hidden;
  min-height: 160px;
}

.up-card-glow {
  position: absolute;
  inset: -2px;
  background: var(--card-gradient);
  opacity: 0;
  filter: blur(20px);
  transition: opacity 0.4s;
  z-index: 0;
}

.up-action-card:hover .up-card-glow {
  opacity: 0.6;
}

.up-card-content {
  position: relative;
  z-index: 1;
  background: rgba(10, 14, 26, 0.9);
  border-radius: 14px;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  transition: all 0.3s;
}

.up-action-card:hover .up-card-content {
  background: rgba(10, 14, 26, 0.7);
}

.up-action-card:hover {
  transform: translateY(-12px) scale(1.02);
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 20px 60px rgba(139, 92, 246, 0.4);
}

.up-action-icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--card-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

.up-action-card:hover .up-action-icon-wrapper {
  transform: rotate(360deg) scale(1.1);
  box-shadow: 0 12px 32px rgba(139, 92, 246, 0.6);
}

.up-action-icon {
  font-size: 28px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5));
}

.up-action-title {
  font-size: 16px;
  font-weight: 900;
  color: #fff;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  margin-top: 6px;
}

.up-action-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 500;
  line-height: 1.4;
}

.up-card-arrow {
  margin-top: auto;
  font-size: 24px;
  color: rgba(255, 255, 255, 0.4);
  transition: all 0.3s;
}

.up-action-card:hover .up-card-arrow {
  color: rgba(255, 255, 255, 0.9);
  transform: translateX(8px);
}

/* Message Popup */
.up-message {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.95) 0%, rgba(99, 102, 241, 0.95) 100%);
  color: white;
  padding: 16px 32px;
  border-radius: 16px;
  font-size: 16px;
  font-weight: 700;
  z-index: 1000;
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 90%;
  text-align: center;
  animation: slideUp 0.3s ease;
  display: flex;
  align-items: center;
  gap: 12px;
  backdrop-filter: blur(10px);
}

.up-message-icon {
  font-size: 20px;
}

/* Avatar Change Hint */
.up-avatar-change-hint {
  position: absolute;
  bottom: -30px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  width: 100%;
  animation: pulse 2s infinite;
}

/* Avatar Modal */
.up-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.3s ease;
}

.up-avatar-modal {
  background: linear-gradient(135deg, rgba(16, 20, 38, 0.95) 0%, rgba(26, 32, 58, 0.95) 100%);
  border: 2px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  padding: 32px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: scaleIn 0.3s ease;
}

.up-avatar-modal-title {
  font-size: 24px;
  font-weight: 900;
  color: #fff;
  margin-bottom: 24px;
  text-align: center;
  letter-spacing: 1px;
}

.up-avatar-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.up-avatar-option {
  position: relative;
  aspect-ratio: 1;
  border-radius: 16px;
  background: rgba(139, 92, 246, 0.1);
  border: 2px solid rgba(139, 92, 246, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.up-avatar-option:hover:not(.locked) {
  transform: scale(1.05);
  border-color: rgba(139, 92, 246, 0.6);
  background: rgba(139, 92, 246, 0.2);
  box-shadow: 0 8px 24px rgba(139, 92, 246, 0.4);
}

.up-avatar-option.selected {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.2);
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
}

.up-avatar-option.locked {
  opacity: 0.5;
  cursor: not-allowed;
}

.up-avatar-option-icon {
  font-size: 48px;
  filter: drop-shadow(0 4px 12px rgba(139, 92, 246, 0.6));
}

.up-avatar-option-icon.avatar2 {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-avatar-option-icon.avatar3 {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-avatar-option-icon.avatar4 {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.up-avatar-lock {
  position: absolute;
  font-size: 24px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.up-avatar-check {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #10b981;
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 14px;
}

.up-modal-close {
  width: 100%;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.4);
  color: #fff;
  padding: 12px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.up-modal-close:hover {
  background: rgba(139, 92, 246, 0.3);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
}

/* Avatar icon styling in main display */
.up-avatar-icon.avatar2 {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.up-avatar-icon.avatar3 {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.up-avatar-icon.avatar4 {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .up-actions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .up-navbar {
    flex-direction: column;
    gap: 12px;
    padding: 12px 16px;
    align-items: stretch;
  }
  
  .up-nav-brand {
    justify-content: center;
  }
  
  .up-nav-title {
    font-size: 18px;
  }
  
  .up-nav-links {
    justify-content: center;
    gap: 8px;
  }
  
  .up-nav-btn {
    padding: 8px 16px;
    font-size: 13px;
    flex: 1;
    justify-content: center;
  }
  
  .up-main {
    padding: 24px 16px;
  }
  
  .up-hero-content {
    padding: 40px 24px;
  }
  
  .up-avatar {
    width: 140px;
    height: 140px;
  }
  
  .up-avatar-icon {
    font-size: 70px;
  }
  
  .up-username {
    font-size: 36px;
  }
  
  .up-subtitle {
    font-size: 14px;
  }
  
  .up-balance-card {
    padding: 24px 32px;
    min-width: 280px;
  }
  
  .up-balance-amount {
    font-size: 44px;
  }
  
  .up-quick-stats {
    grid-template-columns: 1fr;
  }
  
  .up-actions-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .up-section-title {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .up-navbar {
    padding: 10px 12px;
  }
  
  .up-nav-logo {
    font-size: 24px;
  }
  
  .up-nav-title {
    font-size: 14px;
  }
  
  .up-nav-btn {
    padding: 6px 12px;
    font-size: 11px;
    gap: 4px;
  }
  
  .up-nav-icon {
    font-size: 14px;
  }
  
  .up-main {
    padding: 20px 12px;
  }
  
  .up-hero {
    border-radius: 24px;
  }
  
  .up-hero-content {
    padding: 32px 20px;
  }
  
  .up-avatar {
    width: 120px;
    height: 120px;
  }
  
  .up-avatar-icon {
    font-size: 60px;
    border-width: 3px;
  }
  
  .up-avatar-ring,
  .up-avatar-ring-2 {
    border-width: 2px;
  }
  
  .up-username {
    font-size: 28px;
  }
  
  .up-subtitle {
    font-size: 12px;
  }
  
  .up-balance-card {
    padding: 20px 24px;
    min-width: 240px;
  }
  
  .up-balance-amount {
    font-size: 36px;
  }
  
  .up-balance-icon {
    font-size: 16px;
  }
  
  .up-section-title {
    font-size: 20px;
  }
  
  .up-action-card {
    min-height: 180px;
  }
  
  .up-card-content {
    padding: 24px 20px;
  }
  
  .up-action-icon-wrapper {
    width: 70px;
    height: 70px;
  }
  
  .up-action-icon {
    font-size: 36px;
  }
  
  .up-action-title {
    font-size: 18px;
  }
}

@media (max-width: 360px) {
  .up-nav-links {
    flex-direction: column;
    width: 100%;
  }
  
  .up-nav-btn {
    width: 100%;
  }
  
  .up-username {
    font-size: 24px;
  }
  
  .up-balance-amount {
    font-size: 32px;
  }
}
`;