import React from "react";
import { useGame } from "../contexts/GameContext";
import { useGameLogic } from "../hooks/useGameLogic";
import PlayerStats from "./PlayerStats";
import StoryDisplay from "./StoryDisplay";
import ChoiceButton from "./ChoiceButton";

const Game = () => {
  const { gameState } = useGame();
  const { currentScene, resetGame } = useGameLogic();
  const { isGameOver, isVictory } = gameState;

  return (
    <div className="game-container">
      {gameState.playerName && <PlayerStats />}
      <StoryDisplay />
      
      {isGameOver ? (
        <div className="end-screen glass-card">
          <h2 className={isVictory ? "victory" : "game-over"}>
            {isVictory ? "Victory!" : "Game Over"}
          </h2>
          <button className="play-again-button" onClick={resetGame}>
            Play Again
          </button>
        </div>
      ) : (
        <div className="choices-container">
          {currentScene.choices &&
            currentScene.choices.map((choice, index) => (
              <ChoiceButton key={index} choice={choice} />
            ))}
        </div>
      )}
    </div>
  );
};

export default Game;