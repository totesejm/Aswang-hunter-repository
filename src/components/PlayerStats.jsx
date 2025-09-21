import React from "react";
import { useGame } from "../contexts/GameContext";

const PlayerStats = () => {
  const { gameState } = useGame();
  const { playerName, hp, inventory } = gameState;

  return (
    <div className="glass-card player-stats">
      <div className="stat">
        <strong>Name:</strong> {playerName}
      </div>
      <div className="stat">
        <strong>HP:</strong> {hp}
      </div>
      <div className="stat">
        <strong>Inventory:</strong> {inventory.length > 0 ? inventory.join(", ") : "Empty"}
      </div>
    </div>
  );
};

export default PlayerStats;