import React, { useState, useEffect } from "react";

const Quiz = ({data , title}) => {
  const [currentChar, setCurrentChar] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showNext, setShowNext] = useState(false);
  const [score, setScore] = useState(() => {
    return Number(localStorage.getItem("score")) || 0;
  });
  const [total, setTotal] = useState(() => {
    return Number(localStorage.getItem("total")) || 0;
  });
  const [animate, setAnimate] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(() => {
    return Number(localStorage.getItem("bestStreak")) || 0;
  });
  const [shake, setShake] = useState(false);
  const [streakBreak, setStreakBreak] = useState(false);
  useEffect(() => {
    generateRandomQuestion();
  }, []);

  useEffect(() => {
    localStorage.setItem("score", score);
  }, [score]);

  useEffect(() => {
    localStorage.setItem("total", total);
  }, [total]);

  useEffect(() => {
    localStorage.setItem("bestStreak", bestStreak);
  }, [bestStreak]);

  const generateRandomQuestion = () => {
    if (!data || data.length === 0) return;
    const randomIndex = Math.floor(Math.random() *data.length);
    const currentCharOnScreen = data[randomIndex];
    const randomOptions =data.filter((item) => item !== currentCharOnScreen);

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
    localStorage.removeItem("score");
    localStorage.removeItem("total");
    localStorage.removeItem("bestStreak");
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
      <div className="flex items-center justify-between w-full max-w-xl mx-auto mb-4">
        <h1 className="font-bold text-3xl text-blue-950 dark:text-white tracking-tight">
         {title} Quiz
        </h1>

        <button
          onClick={handleReset}
          className="px-4 py-2 text-sm bg-blue-500 text-white rounded-md shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:bg-blue-600 transition-all duration-200"
        >
          Reset
        </button>
      </div>
      {/* <h1 className="font-bold text-3xl text-blue-950 dark:text-white items-center mb-2">
       data Quiz
      <button onClick={handleReset} className="py-3 px-6 border text-sm ml-7 items-end border-blue-500 rounded-md bg-blue-400 text-white">
        Reset
      </button>
      </h1> */}
      <div className="grid grid-cols-2 w-full max-w-xl mx-auto gap-4 text-md  text-gray-700 dark:text-gray-300">
        <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold ">
          Score: {score} / {total}
        </p>

        <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold text-end">
          Accuracy: {accuracy}%
        </p>
       
        <p
          className={`text-lg font-semibold transition-all duration-300 ${streakBreak ? "text-red-500 scale-110" : ""}`}
        >
          Current Streak: {currentStreak}
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 font-semibold text-end">
          Best Streak: {bestStreak}
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full">
        <p
          className={`text-7xl font-bold flex justify-center items-center text-black dark:text-gray-400 p-8 rounded border border-blue-100 dark:border-gray-500 max-w-sm mx-auto shadow-md transition-transform duration-200 ${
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
            ${selectedOption ? (item.romaji === currentChar.romaji ? "bg-green-100 border-green-500 ring-2 ring-green-400 text-green-800 scale-105" : item.romaji === selectedOption ? "bg-red-100 border-red-500 ring-2 ring-red-400 text-red-800 scale-95" : "bg-white dark:bg-gray-700") : "bg-white dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-gray-600"} transition-all duration-200`}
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
