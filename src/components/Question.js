import React from "react";
import Button from "./Button";
import Feedback from "./Feedback"; 

function Question({ currentQuestion, totalQuestions, questionData, onAnswerClick, feedback, onNextClick }) {
  return (
    <div>
      <h2>
        Question {currentQuestion + 1} / {totalQuestions}
      </h2>
      <p className="question-display">{questionData.question}</p>
      <div>
        {questionData.options.map((option, index) => (
          <Button 
            className="quiz-button" 
            key={index} 
            label={option} 
            onClick={() => onAnswerClick(option)} 
            disabled={feedback ? true : false} 
          />
        ))}
      </div>

      <Feedback message={feedback} />
      <Button 
          className="quiz-button next-btn" 
          label={currentQuestion + 1 === totalQuestions ? "Finish Quiz" : "Next Question"} 
          onClick={onNextClick} 
        />

    </div>
  );
}

export default Question;