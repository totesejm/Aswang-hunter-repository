import React from "react";
import { useGameLogic } from "../hooks/useGameLogic";

const ChoiceButton = ({ choice }) => {
  const { handleChoice, hasRequiredItem, isHidden } = useGameLogic();

  if (isHidden(choice.hideIf)) {
    return null; // Don't render the button if the player has the item to hide it
  }

  if (!hasRequiredItem(choice.requires)) {
    return null; // Don't render if the player doesn't have a required item
  }

  return (
    <button
      className="choice-button"
      onClick={() => handleChoice(choice.to)}
    >
      {choice.text}
    </button>
  );
};

export default ChoiceButton;