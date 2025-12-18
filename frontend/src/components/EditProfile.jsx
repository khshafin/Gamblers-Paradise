import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './EditProfile.css'
import { playSound } from '../utils/SoundManager';
import profileDefault from '../assets/pfps/profile-picture-default.png';
import profileCards from '../assets/pfps/profile-picture-cards.png';
import profileDice from '../assets/pfps/profile-picture-dice.png';
import profileCat from '../assets/pfps/profile-picture-cat.png';

const API = 'http://localhost:8000/api/EditProfile.php';
const SHOP_API = 'http://localhost:8000/api/Shop.php';

export default function EditProfile() {
  //const navigate = useNavigate()
  const [message, setMessage] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingUsername, setEditingUsername] = useState(false);
  const [username, setUsername] = useState('');
  const [editingEmail, setEditingEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [editingPFP, setEditingPFP] = useState(false);
  const [PFP, setPFP] = useState(1);
  const [drafts, setDrafts] = useState({ username: '', email: '', avatar: 1 });
  const [unlockedAvatars, setUnlockedAvatars] = useState({ item1: 0, item2: 0, item3: 0 });
  const avatarOptions = [
    { itemKey: 'item0', value: 1, image: profileDefault, label: 'default avatar' },
    { itemKey: 'item1', value: 2, image: profileCards, label: 'Cards avatar' },
    { itemKey: 'item2', value: 3, image: profileDice, label: 'Dice avatar' },
    { itemKey: 'item3', value: 4, image: profileCat, label: 'Cat avatar' },
  ];

  const getAvatarString = (num) => {
    if (num === 1) return 'avatar';
    return `avatar${num}`;
  }

  const getAvatarNumber = (str) => {
    if (str === 'avatar') return 1;
    const match = str?.match(/avatar(\d+)/);
    return match ? parseInt(match[1], 10) : 1;
  }

  const getAvatarImage = (num) => {
    if (num == 1) {
      return <img src={avatarOptions[0].image} alt={avatarOptions[0].label} className="profile-avatar-bigger" />;
    } else if (num == 2) {
      return <img src={avatarOptions[1].image} alt={avatarOptions[0].label} className="profile-avatar-bigger" />;
    } else if (num == 3) {
      return <img src={avatarOptions[2].image} alt={avatarOptions[1].label} className="profile-avatar-bigger" />;
    } else if (num == 4) {
      return <img src={avatarOptions[3].image} alt={avatarOptions[2].label} className="profile-avatar-bigger" />;
    } else {
      return null;
    }
  }

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  }

  useEffect(() => {
    let cancelled = false;

    const fetchProfile = async () => {
      try {
        const res = await fetch(API, {
          method: "GET", credentials: "include"
        });
        
        if (cancelled) return;

        const text = await res.text();
        let data = {};
        try {
          data = text ? JSON.parse(text) : {};
        } catch (parseErr) {
          console.error('JSON parse error:', parseErr);
        }

        if (cancelled) return;

        if (!res.ok) {
          console.error(data.error || 'Failed to load profile');
          showMessage('Failed to load profile info');
          return;
        }

        if (data.username) setUsername(data.username);
        if (data.email) setEmail(data.email);
        if (data.selected_avatar) setPFP(data.selected_avatar);
        // const avatarValue = data.selected_avatar || data.pfp || 1;
        // setPFP(avatarValue);
      } catch (err) {
        if (!cancelled) {
          console.error('Fetch error:', err);
          showMessage('Error connecting to server');
        }
      } finally {
        if (!cancelled) {
          setLoadingProfile(false);
        }
      }
    }

    const fetchAvatarUnlocks = async () => {
      try {
        const res = await fetch(SHOP_API, {
          method: "GET",
          credentials: "include"
        });

        if (cancelled) return;

        const text = await res.text();
        let data = {};
        try {
          data = text ? JSON.parse(text) : {};
        } catch (parseErr) {
          console.error('Shop JSON parse error:', parseErr);
        }

        if (cancelled) return;

        setUnlockedAvatars({
          item1: data.item1 === 1 ? 1 : 0,
          item2: data.item2 === 1 ? 1 : 0,
          item3: data.item3 === 1 ? 1 : 0,
        });
      } catch (err) {
        if (!cancelled) {
          console.error('Shop fetch error:', err);
        }
      }
    }

    fetchProfile();
    fetchAvatarUnlocks();
    return () => {
      cancelled = true;
    }
  }, [])

  const saveProfile = async () => {
    setSaving(true)
    playSound('betPlaced');
    try {
      const response = await fetch(
        API,
        {
          method: 'PUT',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email, selected_avatar: PFP }),
        }
      )

      const text = await response.text()
      let data = {}
      try {
        data = text ? JSON.parse(text) : {}
      } catch (parseErr) {
        console.error('JSON parse error:', parseErr)
      }

      if (response.ok) {
        playSound('chipCollect');
        showMessage(data.message || 'Profile updated successfully')
      } else {
        playSound('lose', 0.4);
        console.error(data)
        showMessage(data.message || data.error || 'Failed to update profile')
      }
    } catch (err) {
      playSound('lose', 0.4);
      console.error(err)
      showMessage('Error connecting to server')
    } finally {
      setSaving(false)
    }
  }

  const handleEmailChange = (value) => {
    setEmail(value);
    if (!value || value.toLowerCase().endsWith('@buffalo.edu')) {
      setEmailError('');
    } else {
      setEmailError('Email must be a @buffalo.edu address');
    }
  }

  const quickLinks = [
    { label: 'Games', action: () => { playSound('buttonClick'); navigate('/LandingPage'); } },
    { label: 'Shop', action: () => { playSound('buttonClick'); navigate('/Shop'); } },
    { label: 'Leaderboard', action: () => { playSound('buttonClick'); navigate('/Leaderboard'); } },
    { label: 'Logout', action: () => { playSound('buttonClick'); navigate('/'); } },
  ]

  const navLinks = quickLinks.filter(link => link.label !== 'Logout')
  const logoutLink = quickLinks.find(link => link.label === 'Logout')

  const beginEdit = (field) => {
    playSound('buttonClick');
    setDrafts((prev) => {
      const next = { ...prev }
      if (field === 'username') next.username = username
      if (field === 'email') next.email = email
      if (field === 'avatar') next.avatar = PFP
      return next
    })

    if (field === 'username') setEditingUsername(true)
    if (field === 'email') setEditingEmail(true)
    if (field === 'avatar') setEditingPFP(true)
  }

  const cancelEdit = (field) => {
    playSound('cardFlip', 0.3);
    if (field === 'username') {
      setUsername(drafts.username)
      setEditingUsername(false)
    }
    if (field === 'email') {
      setEmail(drafts.email)
      setEditingEmail(false)
    }
    if (field === 'avatar') {
      setPFP(drafts.avatar)
      setEditingPFP(false)
    }
  }

  return (
    <div className="profile-screen">
      <nav className="profile-side">
        <h1 className="profile-brand">
          GAMBLERS
          <br />
          PARADISE
        </h1>
        <div className="profile-logo">♠♥♦♣</div>
        <div className="profile-nav">
          {navLinks.map((link) => (
            <button key={link.label} onClick={() => { playSound('buttonClick'); link.action(); }} type="button">
              {link.label}
            </button>
          ))}
        </div>
        {logoutLink && (
          <div className="profile-nav pk-logout-container">
            <button onClick={() => { playSound('buttonClick'); logoutLink.action(); }} type="button">
              {logoutLink.label}
            </button>
          </div>
        )}
      </nav>

      <main className="profile-main">
        <div className="profile-card">
          <header className="profile-header">
            <h2 className="profile-title">Player Profile</h2>
            <p className="profile-subtitle">Review and update your account details</p>
          </header>

          <div className="profile-body">
            <section className="profile-avatar-block">
              {/* <div className={`profile-avatar-frame ${getAvatarImage(PFP)}`} /> */}
              <div className="profile-avatar-frame">
                {getAvatarImage(PFP)}
              </div>
              <div className="profile-avatar-actions">
                {editingPFP ? (
                  <>
                    <div className="profile-option-row">
                      <button
                        className={`profile-avatar-option ${PFP === 1 ? 'is-active' : ''}`}
                        onClick={() => { playSound('cardFlip', 0.4); setPFP(1); }}
                        type="button"
                      >
                        <img src={avatarOptions[0].image} alt={avatarOptions[0].label} className="profile-avatar-thumb" />
                      </button>
                    </div>

                    {avatarOptions.map((option) => (
                      <div className="profile-option-row" key={option.itemKey}>
                        {unlockedAvatars[option.itemKey] === 1 && (
                          <button
                            className={`profile-avatar-option ${PFP === option.value ? 'is-active' : ''}`}
                            onClick={() => setPFP(option.value)}
                            type="button"
                            aria-label={option.label}
                          >
                            <img src={option.image} alt={option.label} className="profile-avatar-thumb" />
                          </button>
                        )}
                      </div>
                    ))}
                    
                    <div className="profile-option-row">
                      <button
                        className="profile-btn profile-btn-primary"
                        type="button"
                        onClick={() => { playSound('cardDeal', 0.5); setEditingPFP(false); }}
                      >
                        Save Avatar
                      </button>
                      <button
                        className="profile-btn profile-btn-secondary"
                        type="button"
                        onClick={() => cancelEdit('avatar')}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    className="profile-btn profile-btn-primary"
                    type="button"
                    onClick={() => beginEdit('avatar')}
                  >
                    Change Avatar
                  </button>
                )}
              </div>
            </section>

            <section className="profile-info-block">
              <div className="profile-field">
                <span className="profile-label">Username</span>
                {editingUsername ? (
                  <div className="profile-edit-row">
                    <input
                      className="profile-input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      autoFocus
                    />
                    <button
                      className="profile-btn profile-btn-primary"
                      type="button"
                      onClick={() => { playSound('cardDeal', 0.5); setEditingUsername(false); }}
                    >
                      Save
                    </button>
                    <button
                      className="profile-btn profile-btn-secondary"
                      type="button"
                      onClick={() => cancelEdit('username')}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="profile-display">
                    <span>{loadingProfile ? 'Loading...' : username || 'Not set'}</span>
                    <button
                      className="profile-btn profile-btn-icon"
                      type="button"
                      onClick={() => beginEdit('username')}
                    >
                      ✎
                    </button>
                  </div>
                )}
              </div>

              <div className="profile-field">
                <span className="profile-label">Password</span>
                <div className="profile-display">
                  <span>********</span>
                  {/* <span className="profile-hint">Managed from security settings</span> */}
                </div>
              </div>

              <div className="profile-field">
                <span className="profile-label">Email</span>
                {editingEmail ? (
                  <div className="profile-edit-row">
                    <input
                      className="profile-input"
                      type="email"
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                    />
                    <button
                      className="profile-btn profile-btn-primary"
                      type="button"
                      onClick={() => { playSound('cardDeal', 0.5); setEditingEmail(false); }}
                      disabled={!!emailError}
                    >
                      Save
                    </button>
                    <button
                      className="profile-btn profile-btn-secondary"
                      type="button"
                      onClick={() => cancelEdit('email')}
                    >
                      Cancel
                    </button>
                    <div>
                    {emailError && (
                      <span className="profile-hint" style={{ color: '#ef4444' }}>
                        {emailError}
                      </span>
                    )}
                  </div>
                  </div>
                ) : (
                  <div className="profile-display">
                    <span>{loadingProfile ? 'Loading...' : email || 'Not set'}</span>
                    <button
                      className="profile-btn profile-btn-icon"
                      type="button"
                      onClick={() => beginEdit('email')}
                    >
                      ✎
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>

          <footer className="profile-footer">
            <div className="profile-hint">
              {/* Keep your profile up to date so friends can find you across the tables. */}
            </div>
            <button
              className="profile-btn profile-btn-primary profile-save"
              onClick={saveProfile}
              disabled={saving || !!emailError}
              type="button"
            >
              {saving ? 'Saving…' : 'Save Profile'}
            </button>
          </footer>

          {/* Back link */}
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button
              className="bj-back"
              onClick={async () => {
                playSound('buttonClick');
                navigate("/UserProfile");
              }}
            >
              ← Back to Profile
            </button>
          </div>
        </div>
      </main>

      {message && <div className="message-popup">{message}</div>}
    </div>
  )
}
