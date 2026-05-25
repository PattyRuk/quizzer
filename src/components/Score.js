import React from "react";
import Button from "./Button";

function Score({ score, onRestart }) {
  return (
    <div>
      <h2>
        You score is {score}pts
      </h2>
      <Button className="restart-btn" label="Restart Quiz" onClick={onRestart} />
    </div>
  );
}

export default Score;