import { useEffect, useState } from "react";
import "./App.css";

function App() {
  let [quiz, setQuiz] = useState([]);
  let [index, setIndex] = useState(0);
  let [options, setOptions] = useState([]);
  let [score, setScore] = useState(0);
  let [isFinished, setIsFinished] = useState(false);
  let [selected, setSelected] = useState(null);

  useEffect(() => {
    getDataFromAPI();
  }, []);

  function getDataFromAPI() {
    fetch("https://the-trivia-api.com/v2/questions")
      .then((data) => data.json())
      .then((value) => {
        setQuiz(value);
        let firstQ = value[0];
        let allOptions = shuffle([
          firstQ.correctAnswer,
          ...firstQ.incorrectAnswers,
        ]);
        setOptions(allOptions);
      })
      .catch((err) => console.log(err));
  }

  function shuffle(array) {
    let currentIndex = array.length;
    while (currentIndex !== 0) {
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }
    return array;
  }

  function handleNext() {
    if (selected === quiz[index].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    if (index < quiz.length - 1) {
      let newIndex = index + 1;
      setIndex(newIndex);
      let currentQ = quiz[newIndex];
      let allOptions = shuffle([
        currentQ.correctAnswer,
        ...currentQ.incorrectAnswers,
      ]);
      setOptions(allOptions);
      setSelected(null);
    } else {
      setIsFinished(true);
    }
  }

  function restartQuiz() {
    setIndex(0);
    setScore(0);
    setIsFinished(false);
    setSelected(null);
    let firstQ = quiz[0];
    let allOptions = shuffle([
      firstQ.correctAnswer,
      ...firstQ.incorrectAnswers,
    ]);
    setOptions(allOptions);
  }

  if (quiz.length === 0) {
    return (
      <div className="loading">
        <img
          src="https://static.wixstatic.com/media/68315b_30dbad1140034a3da3c59278654e1655~mv2.gif"
          alt="loading..."
        />
        <h2>Loading Quiz...</h2>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="quiz-container">
        <h1>🎉 Quiz Finished!</h1>
        <p className="score">
          Your Score: <b>{score}</b> / {quiz.length}
        </p>
        <button className="btn" onClick={restartQuiz}>
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1 className="title">Quiz App</h1>
      <div className="question-box">
        <h2 className="question">
          {index + 1}. {quiz[index].question.text}
        </h2>
        <div className="options">
          {options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(option)}
              className={`option-btn ${selected === option ? "selected" : ""
                }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <button
        className="btn next-btn"
        onClick={handleNext}
        disabled={!selected}
      >
        {index === quiz.length - 1 ? "Finish" : "Next"}
      </button>
    </div>
  );
}

export default App;
