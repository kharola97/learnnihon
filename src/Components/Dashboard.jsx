import React, { useEffect } from "react";
import getQuizStats from "../helper/getQuisStats";
import { useLocation } from "react-router-dom";
const Dashboard = () => {
  const location = useLocation();
  const hiragana = getQuizStats("Hiragana");
  const katakana = getQuizStats("Katakana");
  const vocab = getQuizStats("vocab");
  const kanji = getQuizStats("kanji");

  return (
    <div
      className="max-w-5xl mx-auto p-4  mt-4 bg-linear-to-br from-blue-50 to-white 
dark:from-gray-700 dark:to-gray-900 rounded-xl shadow-md"
    >
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center text-blue-800 mb-6 dark:text-gray-400 ">
        Your progress
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { name: "Hiragana", data: hiragana },
          { name: "Katakana", data: katakana },
          { name: "Vocab", data: vocab },
          { name: "Kanji", data: kanji },
        ].map((quiz, index) => (
          <div
            key={index}
            className="p-5 rounded-xl bg-white dark:bg-gray-800 
  shadow-md hover:shadow-xl 
  transition-all duration-300 hover:-translate-y-1"
          >
            {/* Title */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-2 text-center dark:text-gray-400">
              📘 {quiz.name}
            </h2>

            {/* Stats */}
            <div className="mt-4 space-y-2 text-center">
              <div className="flex justify-center items-center gap-4">
                <p className="text-sm sm:text-xl text-gray-500 dark:text-gray-300">
                  Score:
                </p>
                <p className="text-lg font-semibold dark:text-gray-400">
                  {quiz.data.score} / {quiz.data.total}
                </p>
              </div>

              <div className="flex justify-center items-center gap-4">
                <p className="text-sm sm:text-xl text-gray-500 dark:text-gray-300">
                  Accuracy
                </p>
                <p className="text-lg font-semibold dark:text-gray-400">
                  {quiz.data.accuracy}%
                </p>
              </div>

              <div className="flex justify-center items-center gap-4">
                <p className="text-sm sm:text-xl text-gray-500 dark:text-gray-300">
                  Best Streak
                </p>
                <p className="text-lg font-semibold dark:text-gray-400">
                  {quiz.data.best}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500
          ${
            quiz.data.accuracy >= 80
              ? "bg-green-500"
              : quiz.data.accuracy >= 50
                ? "bg-yellow-400"
                : "bg-red-500"
          }`}
                  style={{
                    width: `${quiz.data.accuracy}%`,
                    transition: "width 0.8s ease-in-out",
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
