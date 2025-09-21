import React from "react";
import { useGame } from "../contexts/GameContext";
import { useGameLogic } from "../hooks/useGameLogic";

const StoryDisplay = () => {
  const { gameState } = useGame();
  const { currentScene } = useGameLogic();

  if (!currentScene) {
    return <div className="story-text">Loading story...</div>;
  }

  return (
    <div className="glass-card story-display">
      <p className="story-text">{currentScene.text}</p>
    </div>
  );
};

export default StoryDisplay;