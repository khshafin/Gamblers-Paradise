import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SoundManager from "./utils/SoundManager";
// import BackgroundMusicPlayer from "./components/BackgroundMusicPlayer";
import GlobalAudioControls from "./components/GlobalAudioControls";

import Homepage from "./Homepage";
import LoginPage from "./components/Login";
import RegisterPage from "./components/Register";
import LandingPage from "./components/LandingPage";
import UserProfile from "./components/UserProfile";
import EditProfile from "./components/EditProfile";
import ForgotPasswordOTP from "./components/ForgotPasswordOTP";
import ResetPassword from "./components/ResetPassword";
import UserStats from "./components/UserStatistics";
import Slots from "./components/SlotsGame";
import Dice from "./components/DiceGame";
import BlackJ from "./components/Blackjack";
import Roulette from "./components/Roulette";
import Poker from "./components/PokerGame";
import Leaderboard from "./components/Leaderboard";
import Shop from "./components/Shop";
import AD from "./components/WatchAd";
import SoundTest from "./components/SoundTest";

function App() {
  // Use location to conditionally render controls
  const location = useLocation();
  const isHomepage = location.pathname === "/";
  return (
    <>
      {!isHomepage && <GlobalAudioControls />}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sound-test" element={<SoundTest />} />
        <Route path="/LandingPage" element={<LandingPage />} />
        <Route path="/UserProfile" element={<UserProfile />} />
        <Route path="/EditProfile" element={<EditProfile />} />
        <Route path="/forgot-password-otp" element={<ForgotPasswordOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/UserStats" element={<UserStats />} />
        <Route path="/Slots" element={<Slots />} />
        <Route path="/Dice" element={<Dice />} />
        <Route path="/BlackJ" element={<BlackJ />} />
        <Route path="/Roulette" element={<Roulette />} />
        <Route path="/Poker" element={<Poker />} />
        <Route path="/Leaderboard" element={<Leaderboard />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/WatchAd" element={<AD />} />
      </Routes>
    </>
  );
}

// Wrap App in Router so useLocation works at top level
export default function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}
