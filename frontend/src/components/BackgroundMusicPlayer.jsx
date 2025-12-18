import React from "react";
import backgroundMusic from "../assets/sounds/ambient/background-music.mp3";

const BackgroundMusicPlayer = () => (
  <audio src={backgroundMusic} autoPlay loop hidden />
);

export default BackgroundMusicPlayer;
