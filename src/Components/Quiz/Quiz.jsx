import React, { useState, useEffect } from "react";
import QuizStats from "../QuizStats";

const Quiz = ({ data, title }) => {
  
  const [currentChar, setCurrentChar] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showNext, setShowNext] = useState(false);
  const [score, setScore] = useState(() => {
    return Number(localStorage.getItem(`${title}Quiz_score`)) || 0;
  });
  const [total, setTotal] = useState(() => {
    return Number(localStorage.getItem(`${title}Quiz_total`)) || 0;
  });
  const [animate, setAnimate] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(() => {
    return Number(localStorage.getItem(`${title}Quiz_bestStreak`)) || 0;
  });
  const [shake, setShake] = useState(false);
  const [streakBreak, setStreakBreak] = useState(false);
  useEffect(() => {
    generateRandomQuestion();
    setSelectedOption(null)
    console.log(title, "my title")
    const storedScore = Number(localStorage.getItem(`${title}Quiz_score`)) || 0;
  const storedTotal = Number(localStorage.getItem(`${title}Quiz_total`)) || 0;
  const storedBest =
    Number(localStorage.getItem(`${title}Quiz_bestStreak`)) || 0;

  setScore(storedScore);
  setTotal(storedTotal);
  setBestStreak(storedBest);
  setCurrentStreak(0); 
  }, [title]);




  useEffect(() => {
    localStorage.setItem(`${title}Quiz_score`, score);
  }, [score]);

  useEffect(() => {
    localStorage.setItem(`${title}Quiz_total`, total);
  }, [total]);

  useEffect(() => {
    localStorage.setItem(`${title}Quiz_bestStreak`, bestStreak);
  }, [bestStreak]);

  const generateRandomQuestion = () => {
    if (!data || data.length === 0) return;
    const randomIndex = Math.floor(Math.random() * data.length);
    const currentCharOnScreen = data[randomIndex];
    const randomOptions = data.filter((item) => item !== currentCharOnScreen);

    const selectedRandomOptions = randomOptions
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    const finalOptions = [currentCharOnScreen, ...selectedRandomOptions];

    finalOptions.sort(() => 0.5 - Math.random());

    setCurrentChar(currentCharOnScreen);
    setOptions(finalOptions);
  };

  const handleAnswerClick = (userSelectedOption) => {
    if (selectedOption) return;
    setSelectedOption(userSelectedOption);
    setShowNext(true);
    setTotal((prev) => prev + 1);

    if (userSelectedOption === currentChar.romaji) {
      setScore((prev) => prev + 1);
      setCurrentStreak((prev) => {
        const newStreak = prev + 1;

        if (newStreak > bestStreak) {
          setBestStreak(newStreak);
        }

        return newStreak;
      });

      console.log("Sahi jawaab");
    } else {
      setCurrentStreak(0);
      setShake(true);
      setTimeout(() => setShake(false), 300);
      setStreakBreak(true);
      setTimeout(() => setStreakBreak(false), 500);
      console.log("Galat Jawab");
    }
  };

  const handleNextQuestion = () => {
    generateRandomQuestion();
    setSelectedOption(null);
    setShowNext(false);
    setAnimate(true);
    setTimeout(() => setAnimate(false), 200);
  };

  const handleReset = () => {
    setScore(0);
    setTotal(0);
    setCurrentStreak(0);
    setBestStreak(0);
    localStorage.removeItem(`${title}Quiz_score`);
    localStorage.removeItem(`${title}Quiz_total`);
    localStorage.removeItem(`${title}Quiz_bestStreak`);
    setSelectedOption(null);
    setShowNext(false);
    generateRandomQuestion();
  };

  const accuracy = total ? Math.min(100, Math.round((score / total) * 100)) : 0;

  return (
    <div
      className={`flex rounded-md  flex-col items-center justify-center gap-4 max-w-3xl mx-auto p-8 bg-white dark:bg-gray-800  shadow-2xl mt-3
    ${shake ? "border-2 border-red-400" : "border border-transparent"}`}
      style={{
        transform: shake ? "translateX(-4px)" : "translateX(0)",
        transition: "transform 0.1s ease-in-out",
      }}
    >
      <QuizStats
        title={`${title} quiz`}
        score={score}
        total={total}
        streak={currentStreak}
        bestStreak={bestStreak}
        accuracy={accuracy}
        onReset={handleReset}
      />

      <div className="flex flex-col gap-8 w-full">
        <p
          className={`text-7xl font-bold flex justify-center items-center text-black whitespace-nowrap dark:text-gray-400 p-8 rounded border border-blue-100 dark:border-gray-500 max-w-sm mx-auto shadow-md transition-transform duration-200 ${
            animate ? "scale-110" : "scale-100"
          } ${shake ? "animate-shake" : ""}`}
        >
          {currentChar?.char}
        </p>
        <div className="grid grid-cols-2 gap-4 mt-4 w-full ">
          {options.map((item, index) => (
            <div key={index}>
              <button
                className={`flex justify-center  text-gray-800 rounded ${!selectedOption ? "hover:bg-blue-50 dark:hover:bg-gray-600" : ""} active:scale-95 text-2xl w-full font-semibold dark:text-white border border-gray-300 dark:border-gray-500 px-8 py-4 h-16 ${selectedOption ? "cursor-not-allowed opacity-70" : "cursor-pointer"} ${!selectedOption ? "hover:-translate-y-0.5 hover:border-blue-400 dark:hover:border-gray-400" : ""} 
            ${selectedOption ? (item.romaji === currentChar.romaji ? "bg-green-100 border-green-500 ring-2 ring-green-400  text-black scale-105" : item.romaji === selectedOption ? "bg-red-100 border-red-500 ring-2 ring-red-400 text-red-800 scale-95" : "bg-white dark:bg-gray-700") : "bg-white dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-gray-600"} transition-all duration-200`}
                onClick={() => handleAnswerClick(item.romaji)}
                disabled={selectedOption !== null}
              >
                {item.romaji}
              </button>
            </div>
          ))}
        </div>
        {showNext && (
          <button
            onClick={handleNextQuestion}
            className="mt-6 px-6 py-3 max-w-sm mx-auto bg-blue-400 text-white rounded-md shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 hover:bg-blue-600 transition-transform transition-colors transition-shadow duration-200"
          >
            Next Question →
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
