import React, { useState, useMemo, useEffect } from "react";
import "./Quiz.css";
import rawData from "../assets/data.json";

// Utility: Shuffle array
const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

const Quiz = () => {
  const data = useMemo(() => shuffleArray(rawData), []);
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

  const allOptions = useMemo(
    () => shuffleArray([...decodedIncorrect, decodedCorrect]),
    [index]
  );

  const [timeLeft, setTimeLeft] = useState(180);
  const [quizOver, setQuizOver] = useState(false);

  const totalQuestions = data.length;
  const answeredQuestions = index + 1;
  const remainingQuestions = totalQuestions - answeredQuestions;

  const progressPercent = (answeredQuestions / totalQuestions) * 100;
  const currentScore = (correctCount / answeredQuestions) * 100;
  const minScore = (correctCount / totalQuestions) * 100;
  const maxScore = ((correctCount + remainingQuestions) / totalQuestions) * 100;

  const filledStars =
    {
      easy: 1,
      medium: 2,
      hard: 3,
    }[questionData.difficulty] || 0;

  const handleOptionClick = (option) => {
    if (selectedOption !== null) return;

    setSelectedOption(option);
    const correct = option === decodedCorrect;
    setIsCorrect(correct);

    if (correct) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index < totalQuestions - 1) {
      setIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setQuizOver(true);
    }
  };

  useEffect(() => {
    if (timeLeft <= 0) {
      setQuizOver(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const resetQuiz = () => {
    setIndex(0);
    setIsCorrect(null);
    setCorrectCount(0);
    setSelectedOption(null);
    setTimeLeft(180);
    setQuizOver(false);
  };

  return (
    <div className="center">
      {quizOver ? (
        <div
          className="container"
          style={{
            textAlign: "center",
            padding: "20px",
            backgroundColor: "#ebebebff",
            gap: "20px",
          }}
        >
          <h2>{timeLeft == 0 ? "Time Up" : "Quiz Completed"}</h2>
          <h3>
            You answered {correctCount} out of {totalQuestions} questions.
          </h3>
          <h3>
            Final Score: {Math.round((correctCount / totalQuestions) * 100)}%
          </h3>
          <button onClick={resetQuiz}>Restart</button>
        </div>
      ) : (
        <>
          {
            <div className="container">
              {/* Top Progress Bar */}
              <div className="top-line">
                <div
                  className="top-line-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p>Entertainment: Board Games</p>
              <h1>
                Question {answeredQuestions} of {totalQuestions}
              </h1>
              {/* Timer Display */}
              <div className="timer">
                Time Left: {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                {String(timeLeft % 60).padStart(2, "0")}
              </div>

              {/* Difficulty Stars */}
              <div className="star">
                {[1, 2, 3].map((num) => (
                  <i
                    key={num}
                    className="fa-solid fa-star"
                    style={{ color: num <= filledStars ? "gold" : "#ccc" }}
                  ></i>
                ))}
              </div>

              {/* Question */}
              <h2>{decodedQuestion}</h2>

              {/* Options */}
              <ul>
                {allOptions.map((option, i) => {
                  let className = "";
                  if (selectedOption) {
                    if (option === decodedCorrect) className = "correct";
                    else if (option === selectedOption) className = "incorrect";
                  }

                  return (
                    <li
                      key={i}
                      className={className}
                      onClick={() => handleOptionClick(option)}
                    >
                      {option}
                    </li>
                  );
                })}
              </ul>

              {/* Message */}
              <h3
                className="message"
                style={{ color: isCorrect ? "green" : "red" }}
              >
                {selectedOption
                  ? isCorrect
                    ? "Correct!"
                    : "Sorry!"
                  : "\u00A0"}
              </h3>

              {/* Next Button */}
              <button onClick={handleNext} disabled={!selectedOption}>
                Next Question
              </button>

              {/* Score Meter */}
              <div className="meter-wrapper">
                <div className="meter-labels">
                  <span>Score: {Math.round(currentScore)}%</span>
                  <span>Max Score: {Math.round(maxScore)}%</span>
                </div>
                <div className="meter-bar">
                  <div
                    className="meter-segment red"
                    style={{ width: `${minScore}%` }}
                  />
                  <div
                    className="meter-segment yellow"
                    style={{ width: `${currentScore - minScore}%` }}
                  />
                  <div
                    className="meter-segment green"
                    style={{ width: `${maxScore - currentScore}%` }}
                  />
                </div>
              </div>
            </div>
          }
          ;
        </>
      )}
    </div>
  );
};

export default Quiz;
