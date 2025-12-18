import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './Shop.css';
import profileCards from '../assets/pfps/profile-picture-cards.png';
import profileDice from '../assets/pfps/profile-picture-dice.png';
import profileCat from '../assets/pfps/profile-picture-cat.png';

const API = "http://localhost:8000/api/Shop.php";

export default function Shop() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [balance, setBalance] = useState(0);
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState({ item1: 0, item2: 0, item3: 0 });

  // Shop items configuration
  const shopItems = [
    {
      id: 1,
      name: "Cards",
      description: "Unlock a new avatar!",
      price: 100,
      avatarImage: profileCards,
      itemKey: "item1"
    },
    {
      id: 2,
      name: "Dice",
      description: "Unlock a new avatar!",
      price: 100,
      avatarImage: profileDice,
      itemKey: "item2"
    },
    {
      id: 3,
      name: "Face Off With A Cat",
      description: "Unlock a new avatar!",
      price: 100,
      avatarImage: profileCat,
      itemKey: "item3"
    }
  ]

  // Fetch user balance and purchased items
  useEffect(() => {
    fetchUserData()
    fetchPurchasedItems()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/userProfile.php', {
        credentials: 'include',
      })
      const data = await response.json()
      if (data.ok) {
        setBalance(data.balance)
        setUsername(data.username)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    }
  }

  const fetchPurchasedItems = async () => {
    try {
      const response = await fetch(API, {
        method: 'GET',
        credentials: 'include',
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.item1 !== undefined) {
          setPurchasedItems({
            item1: data.item1 || 0,
            item2: data.item2 || 0,
            item3: data.item3 || 0
          })
        }
      }
    } catch (error) {
      console.error('Error fetching purchased items:', error)
    }
  }

  const fetchBalance = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/balance.php', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.ok) {
          setBalance(data.balance)
        }
      }
    } catch (error) {
      console.error('Error fetching balance:', error)
    }
  }

  const showMessage = (text, isError = false) => {
    setMessage(text)
    setTimeout(() => setMessage(''), 3000)
  }

  const handlePurchase = async (item) => {
    if (loading) return
    
    if (balance < item.price) {
      showMessage(`Insufficient balance! You need $${item.price} but only have $${balance}`, true)
      return
    }

    setLoading(true)
    
    try {
      // Call purchase API
      const response = await fetch(API, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          itemID: item.id
        })
      })

      const data = await response.json()
      
      if (response.ok && !data.error) {
        // Update balance after purchase
        const newBalance = balance - item.price
        setBalance(newBalance)
        setPurchasedItems(prev => ({ ...prev, [item.itemKey]: 1 }))
        showMessage(`Successfully purchased ${item.name}!`, false)
      } else {
        showMessage(data.error || data.message || 'Purchase failed. Please try again.', true)
      }
    } catch (error) {
      console.error('Purchase error:', error)
      showMessage('Network error. Please try again.', true)
    } finally {
      setLoading(false)
    }
  }

  const quickLinks = [
    { label: 'Profile', action: () => navigate('/UserProfile') },
    { label: 'Games', action: () => navigate('/LandingPage') },
    { label: 'Leaderboard', action: () => navigate('/Leaderboard') },
    { label: 'Logout', action: () => navigate('/') },
  ]

  const navLinks = quickLinks.filter(link => link.label !== 'Logout')
  const logoutLink = quickLinks.find(link => link.label === 'Logout')

  return (
    <div className="pk-screen">
      <style>{baseCss}</style>

      {/* Header Navigation Bar */}
      <header className="pk-header">
        <div className="pk-header-brand" onClick={() => navigate("/LandingPage")}>
          <div className="pk-logo">🎲</div>
          <div className="pk-brand-text">
            <h1>GAMBLERS PARADISE</h1>
            <p>SHOP</p>
          </div>
        </div>
        <div className="pk-header-stats">
          <div className="pk-stat-card">
            <div className="pk-stat-icon">💰</div>
            <div className="pk-stat-info">
              <div className="pk-stat-label">Balance</div>
              <div className="pk-stat-value">${balance === null ? "..." : balance.toLocaleString()}</div>
            </div>
          </div>
          <div className="pk-stat-card">
            <div className="pk-stat-icon">👤</div>
            <div className="pk-stat-info">
              <div className="pk-stat-label">Player</div>
              <div className="pk-stat-value">{username || 'Guest'}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <div className="pk-main">
        <div className="pk-container">
          <h2 className="pk-title">Shop</h2>

          {/* Shop Items Grid */}
          <div className="shop-items-container">
            {shopItems.map((item) => (
              <div key={item.id} className="shop-item-card">
                <div className="item-image-container">
                  <div className="profile-avatar-frame">
                    <img src={item.avatarImage} alt={item.name} className="item-image" />
                  </div>
                </div>
                <div className="item-info">
                  <h3 className="item-name">{item.name}</h3>
                  <p className="item-description">{item.description}</p>
                  <div className="item-price">${item.price}</div>
                </div>
                <div className="item-actions">
                  {purchasedItems[item.itemKey] === 1 ? (
                    <div className="pk-status" style={{ margin: 0, fontSize: '14px' }}>
                      Already Purchased
                    </div>
                  ) : (
                    <button
                      className={`pk-btn pk-primary ${balance < item.price ? 'pk-disabled' : ''}`}
                      onClick={() => handlePurchase(item)}
                      disabled={loading || balance < item.price}
                    >
                      {loading ? 'Processing...' : balance < item.price ? 'Insufficient Funds' : 'Buy Now'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Message Display */}
          {message && (
            <div className={`pk-status ${message.includes('Insufficient') || message.includes('failed') || message.includes('error') ? 'pk-error' : ''}`}>
              {message}
            </div>
          )}

          {/* Bottom Actions */}
          {/* <div className="shop-actions">
            <button 
              className="pk-btn pk-check"
              onClick={() => navigate('/user-profile')}
            >
              View Profile
            </button>
            <button 
              className="pk-btn pk-fold"
              onClick={() => navigate('/')}
            >
              LOG OUT
            </button>
          </div> */}
        </div>
      </div>
    </div>
  )
}

const baseCss = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Poppins',sans-serif;overflow-x:hidden}

.pk-screen{display:flex;flex-direction:column;min-height:100vh;background:#0b1324;font-family: "Work Sans", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;color:#fff}

/* Header - Same as Landing Page */
.pk-header {
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(139, 92, 246, 0.3);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.pk-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.3s;
}

.pk-header-brand:hover {
  transform: scale(1.05);
}

.pk-logo {
  font-size: 2.5rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.pk-brand-text h1 {
  font-size: 1.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  line-height: 1.2;
}

.pk-brand-text p {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  letter-spacing: 2px;
}

.pk-header-stats {
  display: flex;
  gap: 16px;
}

.pk-stat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  padding: 12px 20px;
  backdrop-filter: blur(10px);
}

.pk-stat-icon {
  font-size: 1.5rem;
}

.pk-stat-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pk-stat-label {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.pk-stat-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
}

/* Main Area */
.pk-main{flex:1;padding:40px 20px;overflow-y:auto;display:flex;justify-content:center}
.pk-container{max-width:1400px;width:100%;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:18px;box-shadow:0 12px 40px rgba(0,0,0,.3)}
.pk-title{color:#fff;font-weight:900;letter-spacing:.5px;font-size:clamp(16px, 4vw, 24px);text-align:center;margin-bottom:16px}

.shop-items-container{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px;margin-bottom:20px}
.shop-item-card{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.15);border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:12px;transition:transform .2s,box-shadow .2s}
.shop-item-card:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(0,0,0,.4)}
.item-image-container{width:100%;height:180px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.05);border-radius:12px;overflow:hidden}
.item-image{max-width:100%;max-height:100%;object-fit:contain}
.item-info{flex:1;display:flex;flex-direction:column;gap:8px}
.item-name{color:#fff;font-weight:900;font-size:18px;letter-spacing:.5px}
.item-description{color:rgba(255,255,255,.7);font-size:14px;line-height:1.4}
.item-price{color:#4ade80;font-size:24px;font-weight:900;text-shadow:0 0 10px rgba(74,222,128,.5)}
.item-actions{display:flex;gap:8px}

.pk-status{margin-top:12px;background:rgba(74,222,128,.18);color:#4ade80;border:1px solid rgba(74,222,128,.3);border-radius:12px;padding:10px;text-align:center;font-weight:800;font-size:clamp(12px, 2vw, 14px);word-wrap:break-word}
.pk-status.pk-error{background:rgba(239,68,68,.18);color:#ef4444;border-color:rgba(239,68,68,.3)}

.pk-actions,.shop-actions{margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%}
.pk-btn{padding:12px 20px;border:none;border-radius:12px;font-weight:900;letter-spacing:.5px;color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:.15s;font-size:clamp(12px, 2vw, 16px);white-space:nowrap}
.pk-btn:hover{transform:translateY(-2px)}
.pk-btn:disabled,.pk-btn.pk-disabled{opacity:0.6;cursor:not-allowed}
.pk-primary{background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)}
.pk-check{background:linear-gradient(135deg,#64748b 0%,#475569 100%)}
.pk-fold{background:linear-gradient(135deg,#ef4444 0%,#dc2626 100%)}

@media (max-width: 768px){
  .pk-header{flex-direction:column;gap:12px}
  .pk-header-stats{flex-direction:column;width:100%}
  .pk-stat-card{width:100%;justify-content:center}
  .pk-main{padding:16px}
  .pk-container{padding:12px;border-radius:16px}
  .shop-items-container{grid-template-columns:1fr;gap:12px}
  .pk-btn{padding:10px 14px;font-size:13px}
}

@media (max-width: 480px){
  .pk-logo{font-size:2rem}
  .pk-brand-text h1{font-size:1.2rem}
  .pk-main{padding:12px}
  .pk-container{padding:10px}
  .shop-item-card{padding:16px}
  .item-image-container{height:150px}
  .item-name{font-size:16px}
  .item-description{font-size:13px}
  .item-price{font-size:20px}
  .pk-btn{padding:8px 12px;font-size:12px}
}
`;