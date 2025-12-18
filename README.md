# 🎰 Gamblers Paradise

Full-stack casino gaming platform featuring multiple games with user accounts, real-time balance tracking, and comprehensive statistics.

## Features

### Games
- **Blackjack** - Classic 21 card game with dealer AI
- **Roulette** - Spin the wheel on numbers, colors, or ranges
- **Poker** - Five-card draw with hand rankings
- **Dice** - Roll and bet on outcomes
- **Slots** - 3-reel slot machine with various combinations

### User System
- Secure registration with @buffalo.edu emails
- Password recovery via OTP
- Profile customization with avatars
- Persistent login sessions

### Economy
- Starting balance of $100
- In-game shop for avatar purchases
- Watch ads to earn bonus credits
- Transaction history tracking

### Statistics
- Lifetime wins/losses tracking
- Games played counter per game type
- Biggest win/loss records
- Leaderboard rankings

## Quick Start

**1. Setup Database**
```bash
./setup-interactive.sh
```

**2. Start Servers**
```bash
# Backend
cd backend && php -S localhost:8000

# Frontend (new terminal)
cd frontend && npm install && npm run dev
```

**3. Access App**
Open `http://localhost:5173`

## Test Credentials

| Username | Password |
|----------|----------|
| testuser1 | Test123! |
| testuser2 | Test123! |

## Tech Stack

**Frontend:** React, Vite, React Router  
**Backend:** PHP, PDO  
**Database:** MySQL  
**Authentication:** Token-based with secure cookies
