import { useCallback, useEffect } from "react";
import { useGame } from "../contexts/GameContext";
import storyData from "../data/story.json";

export const useGameLogic = () => {
  const { gameState, updateState, resetGame } = useGame();
  const currentScene = storyData[gameState.currentSceneId];

  // Effect to handle state changes on scene arrival
  useEffect(() => {
    if (!currentScene) return;

    if (currentScene.onArrive) {
      if (currentScene.onArrive.addItem) {
        const itemToAdd = currentScene.onArrive.addItem;
        // Check if the item is already in the inventory before adding it
        if (!gameState.inventory.includes(itemToAdd)) {
          updateState({
            inventory: [...gameState.inventory, itemToAdd],
          });
        }
      }
      if (currentScene.onArrive.takeDamage) {
        // Only apply damage once per scene arrival
        const damageToTake = currentScene.onArrive.takeDamage;
        if (gameState.hp > 0 && gameState.hp - damageToTake >= 0) {
          updateState({
            hp: gameState.hp - damageToTake,
          });
        } else {
          // Trigger game over if HP drops to 0 or below
          updateState({
            hp: 0,
            isGameOver: true,
            currentSceneId: "gameOver_hp",
          });
        }
      }
    }

    if (currentScene.isEnding) {
      if (gameState.currentSceneId === "goodEnding") {
        updateState({ isVictory: true, isGameOver: true });
      } else {
        updateState({ isGameOver: true });
      }
    }
  }, [gameState.currentSceneId, currentScene, updateState, gameState.hp]);

  const handleChoice = useCallback((choiceId) => {
    if (gameState.isGameOver || gameState.isVictory) return;

    const nextSceneId = choiceId;
    updateState({ currentSceneId: nextSceneId });
  }, [gameState.isGameOver, gameState.isVictory, updateState]);

  const hasRequiredItem = useCallback((requires) => {
    return !requires || gameState.inventory.includes(requires);
  }, [gameState.inventory]);
  
  const isHidden = useCallback((hideIf) => {
    return hideIf && gameState.inventory.includes(hideIf);
  }, [gameState.inventory]);

  return {
    currentScene,
    handleChoice,
    hasRequiredItem,
    isHidden,
    resetGame,
    gameState,
  };
};