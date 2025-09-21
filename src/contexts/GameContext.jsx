import React, { createContext, useState, useContext, useEffect } from "react";
import storyData from "../data/story.json";

const GameContext = createContext();

const initialState = {
  playerName: "",
  currentSceneId: "start",
  hp: 100,
  inventory: [],
  isGameOver: false,
  isVictory: false,
};

// Helper function to get state from localStorage
const getInitialState = () => {
  try {
    const savedState = localStorage.getItem("aswangHunterState");
    if (savedState) {
      return JSON.parse(savedState);
    }
    return initialState;
  } catch (error) {
    console.error("Failed to load state from localStorage:", error);
    return initialState;
  }
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(getInitialState);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("aswangHunterState", JSON.stringify(gameState));
  }, [gameState]);

  const updateState = (newState) => {
    setGameState(prev => {
      const updatedState = { ...prev, ...newState };

      // HP-Loss Condition check
      if (updatedState.hp <= 0) {
        return {
          ...updatedState,
          isGameOver: true,
          currentSceneId: "gameOver_hp",
        };
      }

      return updatedState;
    });
  };

  const resetGame = () => {
    localStorage.removeItem("aswangHunterState");
    setGameState(initialState);
  };

  const value = {
    gameState,
    setGameState,
    updateState,
    resetGame,
    storyData,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => useContext(GameContext);