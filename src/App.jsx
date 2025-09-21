import React from "react";
import { useGame } from "./contexts/GameContext";
import StartScreen from "./components/StartScreen";
import Game from "./components/Game";
import './styles/App.css';

const App = () => {
  const { gameState } = useGame();

  return (
    <div className="app-container">
      {gameState.playerName ? <Game /> : <StartScreen />}
    </div>
  );
};

export default App;