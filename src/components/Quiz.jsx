import React from "react";
import { useState } from "react";
import "./Quiz.css";
import data from "../assets/data.json";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [isCorrect, setIsCorrect] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  const [selectedOption, setSelectedOption] = useState(null);
  const questionData = data[index];

  const decodedQuestion = decodeURIComponent(questionData.question);
  const decodedCorrect = decodeURIComponent(questionData.correct_answer);
  const decodedIncorrect = questionData.incorrect_answers.map((ans) =>
    decodeURIComponent(ans)
  );

  const allOptions = [...decodedIncorrect, decodedCorrect];

  const progressPercent = ((index + 1) / data.length) * 100;

  const totalQuestions = data.length;
  const answeredQuestions = index + 1;
  const remainingQuestions = totalQuestions - answeredQuestions;

  const currentScore = (correctCount / answeredQuestions) * 100;
  const minScore = (correctCount / totalQuestions) * 100;
  const maxScore = ((correctCount + remainingQuestions) / totalQuestions) * 100;

  let filledStars = 0;
  if (questionData.difficulty === "easy") {
    filledStars = 1;
  } else if (questionData.difficulty === "medium") {
    filledStars = 2;
  } else if (questionData.difficulty === "hard") {
    filledStars = 3;
  }

  const NextQuestionHandler = () => {
    if (index < data.length - 1) {
      setIndex(index + 1);
      setSelectedOption(null);
    } else {
      alert("NO More Questions!");
    }
  };

  // const handleOptionClick = (option) => {
  //   if (selectedOption === null) {
  //     setSelectedOption(option);
  //     setIsCorrect(option === decodedCorrect);
  //   }
  // };

  const handleOptionClick = (option) => {
  if (selectedOption === null) {
    setSelectedOption(option);
    const isAnswerCorrect = option === decodedCorrect;
    setIsCorrect(isAnswerCorrect);
    if (isAnswerCorrect) {
      setCorrectCount(correctCount + 1);
    }
  }
};

  return (
    <div className="center">
      <div className="container">
        <div className="top-line">
          <div
            className="top-line-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <p>Entertainment: Board Games</p>
        <h1>
          Question {index + 1} of {data.length}
        </h1>

        <div className="star">
          {[1, 2, 3].map((num) => (
            <i
              key={num}
              className="fa-solid fa-star"
              style={{ color: num <= filledStars ? "gold" : "#ccc" }}
            ></i>
          ))}
        </div>

        <h2>{decodedQuestion}</h2>

        <ul>
          {allOptions.map((option, index) => {
            let className = "";
            if (selectedOption) {
              if (option === decodedCorrect) {
                className = "correct";
              } else if (option === selectedOption) {
                className = "incorrect";
              }
            }
            return (
              <li
                key={index}
                className={className}
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </li>
            );
          })}
        </ul>

        <h3
          className="message"
          style={{ color: isCorrect ? "green" : "red" }}
        >
          {selectedOption ? (isCorrect ? "Correct!" : "Sorry!") : "\u00A0"}
        </h3>

        <button onClick={NextQuestionHandler} disabled={!selectedOption}>
          Next Question
        </button>
        <div className="meter-wrapper">
          <div className="meter-labels">
            <span>Score: {Math.round(currentScore)}%</span>
            <span>Max Score: {Math.round(maxScore)}%</span>
          </div>
          <div className="meter-bar">
            <div
              className="meter-segment red"
              style={{ width: `${minScore}%` }}
            ></div>
            <div
              className="meter-segment yellow"
              style={{ width: `${currentScore - minScore}%` }}
            ></div>
            <div
              className="meter-segment green"
              style={{ width: `${maxScore - currentScore}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
