import React, { useState } from "react";
import Score from "./Score";
import Question from "./Question";
import QUESTIONS from "./QList";

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [feedback, setFeedback] = useState(""); 

  const answerClick = (selectedOption) => {
    if (feedback) return; 

    const isCorrect = selectedOption === QUESTIONS[currentQuestion].answer;

    if (isCorrect) {
      setScore(score + 10);
      setFeedback("Correct!");
    } else {
      setFeedback("Wrong!");
    }
  };

  const nextQuestion = () => {
    setFeedback(""); 
    
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < QUESTIONS.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setFeedback(""); 
  };

  let quizContent;

  if (showScore) {
    quizContent = (
      <Score score={score} onRestart={restartQuiz}/>
    );
  } else {
    quizContent = (
      <Question 
        currentQuestion={currentQuestion} 
        totalQuestions={QUESTIONS.length}
        questionData={QUESTIONS[currentQuestion]} 
        onAnswerClick={answerClick} 
        feedback={feedback} 
        onNextClick={nextQuestion} 
      />
    );
  }

  return (
    <div className="quiz-container">
      <h1>Quizzer Game</h1>
      <div>{quizContent}</div>
    </div>
  );
}

export default Quiz;