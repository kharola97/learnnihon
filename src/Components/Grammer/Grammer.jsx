import React, { useEffect, useState } from "react";
import { grammarData } from "../../data/grammerData";

const Grammer = () => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showReading, setShowreading] = useState(false);

  const handleShowReading = () => {
    setShowreading((prev) => !prev);
  };
  console.log(grammarData.length, "my grammer length");

  const currentLesson = grammarData[currentLessonIndex];
  const handleNextLesson = () => {
    if (currentLessonIndex < grammarData.length - 1) {
      setCurrentLessonIndex((prev) => prev + 1);
    }
  };

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="max-w-5xl  overflow-x-auto  bg-white/40 rounded-xl shadow-lg dark:bg-gray-800 p-4 mx-auto">
      <div>
        <h1 className="text-xl sm:text-3xl md:text-5xl text-blue-950 dark:text-gray-300 text-center font-bold mb-4">
          {currentLesson.lesson}
        </h1>
        <div className="flex justify-around mb-3 ">
          <button
            onClick={handlePrevLesson}
            disabled={currentLessonIndex === 0}
            className={`sm:text-2xl px-6 py-2 shadow-lg rounded-lg transition-all duration-200
  ${
    currentLessonIndex === 0
      ? "bg-gray-300 cursor-not-allowed dark:bg-gray-700"
      : "bg-blue-400 text-white hover:bg-blue-500 dark:hover:bg-gray-500 hover:-translate-y-1 hover:cursor-pointer dark:bg-gray-600"
  }`}
          >
            Prev
          </button>

          <button
            onClick={handleNextLesson}
            disabled={currentLessonIndex === grammarData.length - 1}
            className={`sm:text-2xl px-6 py-2 shadow-lg rounded-lg transition-all duration-200
  ${
    currentLessonIndex === grammarData.length - 1
      ? "bg-gray-300 cursor-not-allowed dark:bg-gray-700"
      : "bg-blue-400 text-white hover:bg-blue-500 dark:hover:bg-gray-500 hover:-translate-y-1 hover:cursor-pointer dark:bg-gray-600 dark:text-white"
  }`}
          >
            Next
          </button>
        </div>
        <button
          className="px-4 py-2 mt-4 mb-4  text-sm sm:text-lg bg-blue-400  hover:bg-blue-500 text-white rounded-2xl  dark:bg-gray-900 dark:hover:bg-gray-600 dark:text-gray-300 cursor-pointer hover:-translate-y-1 transition-all duration-150"
          onClick={() => handleShowReading()}
        >
          {showReading ? "Hide Reading" : "Show Reading"}
        </button>
        <div>
          {currentLesson.patterns.map((item, index) => (
            <div
              className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-5 mb-6"
              key={index}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-2 text-blue-800 dark:text-gray-300">
                {item.pattern}
              </h3>
              <h4 className="text-blue-500  text-center  font-medium sm:text-2xl mt-1 dark:text-gray-400">
                {item.meaning}
              </h4>
              <p className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-md sm:text-xl mt-3 font-mono dark:text-gray-400">
                {item.structure}
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed sm:text-lg mt-3">
                {item.explanation}
              </p>

              {item.examples.map((item, index) => (
                <div
                  className="bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-md sm:text-xl mt-3 flex flex-col gap-4 font-mono dark:text-gray-400"
                  key={index}
                >
                  <p>
                    {" "}
                    <span className="font-semibold mr-2">Sentence:</span>
                    {item.sentence}
                  </p>

                  <p className={`${showReading ? "block" : "hidden"} `}>
                    <span className="font-semibold mr-2">Reading:</span>{" "}
                    {item.reading}
                  </p>
                  <p>
                    <span className="font-semibold mr-2">Translation:</span>
                    {item.translation}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Grammer;
