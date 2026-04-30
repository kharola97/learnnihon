import React, { useEffect, useState } from "react";
import { kanjiData } from "../data/kanjiData";
const KanjiQuiz = () => {
  const [answer, setAnswer] = useState("");
  const [currentKanji, setCurrentKanji] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const [result, setResult] = useState(null);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [score, setScore] = useState(()=>{
   return  Number(localStorage.getItem("score")) || 0
  })
const [streak, setStreak] = useState(0)
const [total, setTotal] = useState(()=>{
  return Number(localStorage.getItem("total")) || 0
})

const [bestStreak, setBestStreak] = useState(()=>{
  return Number(localStorage.getItem("beststreak")) || 0
})

useEffect(()=>{
  localStorage.setItem("score", score)
},[score]);

useEffect(()=>{
  localStorage.setItem("total", total)
},[total]);

useEffect(()=>{
  localStorage.setItem("beststreak", bestStreak)
},[bestStreak])



  useEffect(() => {
    generateRandomKanji();
  }, []);

  const generateRandomKanji = () => {
    if (!kanjiData || kanjiData.length === 0) return;
    const randomIndex = Math.floor(Math.random() * kanjiData.length);
    console.log(randomIndex, "idx");
    console.log(kanjiData[randomIndex]);
    setCurrentKanji(kanjiData[randomIndex]);
  };

  const handleSubmit = (input) => {
    if (!currentKanji) return;
    const meaning = currentKanji.meaning
      .split("/")
      .map((m) => m.trim().toLowerCase());
    const userInput = input.trim().toLowerCase();

    if (meaning.includes(userInput)) {
      // setShowNext((prev) => !prev);
      setResult("Correct");
      setScore(prev => prev + 1)
setStreak((prev) =>{
   const newStreak = prev + 1;
   if(newStreak > bestStreak){
    setBestStreak(newStreak)
   }
   return newStreak
})
setTotal(prev => prev + 1)
    } else {
      setResult("Wrong");
      setStreak(0)
setTotal(prev => prev + 1)
    }
    setCorrectAnswer(currentKanji.meaning);
  };

  const handleShowHint = () => {
    setShowHint((prev) => !prev);
  };

  const handleNextKanji = () => {
    setAnswer("");
    setShowHint(false);
    setResult(null);
    generateRandomKanji();
  };

  const handleReset = () =>{
    setAnswer("");
    setShowHint(false);
    setResult(null);
    generateRandomKanji();
    setTotal(0)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
     localStorage.removeItem("score");
    localStorage.removeItem("total");
    localStorage.removeItem("beststreak");
  }

  const accuracy = total === 0 ? 0 : Math.round((score / total) * 100)
  return (
    <div
      className="flex flex-col justify-center bg-white dark:bg-gray-700 items-center px-6 py-3 max-w-3xl mx-auto gap-4  mt-4 rounded-md  border border-gray-200 dark:border-gray-600
shadow-lg backdrop-blur"
    >
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
      <h1 className="font-bold text-3xl mt-2 mx-auto dark:text-white/40 whitespace-nowrap">Learn the kanji's</h1>
      <button onClick={()=> handleReset()} className="bg-blue-400  text-white border px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200
active:scale-95 dark:text-white/40 hover:-translate-y-1 hover:bg-blue-600 dark:bg-gray-900 dark:hover:bg-gray-800 dark:border-none    cursor-pointer">Reset</button>
</div>
      <div className="grid grid-cols-2 dark:bg-gray-800 gap-5 px-4 py-3  rounded-xl
 shadow-md whitespace-nowrap mt-2 text-sm md:text-xl font-semibold dark:text-white/40">
        <p>
          <span>Score</span>: {`${score}/ ${total}`}
        </p>
        <p>
          <span>
            Streak
      </span>: {streak}
        </p>
        <p>
          <span>Accuracy</span>: {accuracy}%
        </p>
        <p>
          <span>Best streak</span> : {bestStreak}
        </p>
      </div>
      <p
        className="text-7xl md:text-9xl mt-4 dark:bg-gray-800 shadow-md dark:text-white/40 px-8 py-6 font-extrabold tracking-wide
drop-shadow-sm mb-2"
      >
        
        {currentKanji && currentKanji.char}
      </p>
      <button
        onClick={() => handleShowHint()}
        className={`bg-blue-400  text-white border px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200
active:scale-95  hover:-translate-y-1 hover:bg-blue-600 cursor-pointer dark:hover:bg-gray-800 dark:bg-gray-900 dark:border-none  dark:text-white/40 ${result !== null ? "hidden" : "block"} `}
      >
        {showHint ? "Hide Hint" : "Show HInt"}
      </button>
      <div
        className={`${showHint ? "h-20 opacity-45" : "h-0 opacity-0"} overflow-hidden transition-all duration-150`}
      >
        {currentKanji &&
          currentKanji.words.map((w, index) => (
            <div key={index} className="text-md md:text-2xl text-black font-semibold dark:text-white">
              <p>
                <strong>{w.word}</strong> : {w.reading}
              </p>
            </div>
          ))}
      </div>
    
      <input
  type="text"
  id="answer"
  value={answer}
  onChange={(e) => setAnswer(e.target.value)}
  disabled={result !== null}
  placeholder="Enter the meaning"
  className="
    w-full max-w-md
    px-4 py-2
    rounded-lg

    bg-white text-gray-900
    dark:bg-gray-800 dark:text-gray-100

    border border-gray-300 dark:border-gray-600

    placeholder-gray-400 dark:placeholder-gray-500

    shadow-sm hover:shadow-md focus:shadow-lg

    focus:outline-none
   

    transition-all duration-200 ease-in-out

    disabled:opacity-50 disabled:cursor-not-allowed
  "
/>
      <button
        className={`px-4 py-2 border  rounded-lg
shadow-md hover:shadow-lg
transition-all duration-200
active:scale-95 bg-blue-400 dark:bg-gray-900 dark:border-none  dark:text-white/40 cursor-pointer hover:-translate-y-1 hover:bg-blue-600 dark:hover:bg-gray-800 text-white ${result === null ? "block" : "hidden"}`}
        onClick={() => handleSubmit(answer)}
      >
        Submit
      </button>

      {result === "Correct" && (
        <p
          className="text-green-500 font-semibold bg-green-100 
px-4 py-2 rounded-lg"
        >
          Correct! ✅
        </p>
      )}

      {result === "Wrong" && (
        <div
          className=" font-semibold text-center bg-red-100 text-red-700
px-4 py-3 rounded-lg"
        >
          <p>Wrong ❌</p>
          <p>Your answer: {answer}</p>
          <p>Correct: {correctAnswer}</p>
        </div>
      )}
      {result !== null && (
        <button
          onClick={handleNextKanji}
          className="mt-6 px-6 py-3 max-w-sm mx-auto dark:bg-gray-900 dark:border-none  dark:text-white/40  bg-blue-400 text-white  shadow-md hover:-translate-y-0.5  hover:bg-blue-600 dark:hover:bg-gray-800  cursor-pointer rounded-lg
 hover:shadow-lg
transition-all duration-200
active:scale-95"
        >
          Next Question →
        </button>
      )}
    </div>
  );
};

export default KanjiQuiz;
