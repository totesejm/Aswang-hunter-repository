import React, { useState } from "react";
import { useGame } from "../contexts/GameContext";

const StartScreen = () => {
  const { updateState, gameState } = useGame();
  const [name, setName] = useState(gameState.playerName);

  const handleStart = () => {
    if (name.trim()) {
      updateState({ playerName: name, currentSceneId: "start" });
    }
  };

  return (
    <div className="glass-card start-screen">
      <h1 className="game-title">Aswang Hunter</h1>
      <h2>Enter your name to begin:</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your Name"
        onKeyPress={(e) => e.key === "Enter" && handleStart()}
      />
      <button onClick={handleStart}>Start Hunt</button>
    </div>
  );
};

export default StartScreen;