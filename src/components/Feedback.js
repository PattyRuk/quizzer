import React from "react";

function Feedback({ message }) {
  if (!message) return null;

  const isCorrect = message.includes("Correct");
  const feedbackClass = isCorrect ? "feedback-correct" : "feedback-wrong";

  return (
    <div className={`feedback-display ${feedbackClass}`}>
      <h3>{message}</h3>
    </div>
  );
}

export default Feedback;