import React,{useState, useEffect} from 'react'

const QuizStats = ({ title,score, total, streak, accuracy, bestStreak, onReset }) => {
     
  return (
    <div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <h1 className="font-bold text-3xl mt-2 mx-auto dark:text-white/40 whitespace-nowrap">
          {title}
        </h1>
        <button
          onClick={onReset}
          className="bg-blue-400  text-white border px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200
active:scale-95 dark:text-white/40 hover:-translate-y-1 hover:bg-blue-600 dark:bg-gray-900 dark:hover:bg-gray-800 dark:border-none    cursor-pointer"
        >
          Reset
        </button>
      </div>
    <div
        className="grid grid-cols-2 dark:bg-gray-800 gap-5 px-4 py-3  rounded-xl
 shadow-md whitespace-nowrap mt-2 text-sm md:text-xl font-semibold dark:text-white/40"
      >
        <p>
          <span>Score</span>: {`${score}/ ${total}`}
        </p>
        <p>
          <span>Streak</span>: {streak}
        </p>
        <p>
          <span>Accuracy</span>: {accuracy}%
        </p>
        <p>
          <span>Best streak</span> : {bestStreak}
        </p>
      </div>
      </div>
  )
}

export default QuizStats