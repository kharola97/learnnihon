import React, { useEffect, useState } from "react";
import { kanjiData } from "../data/kanjiData";
const KanjiQuiz = () => {
  const [answer, setAnswer] = useState("");
  const [currentKanji, setCurrentKanji] = useState(null);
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
    if (meaning.includes(input)) {
      return console.log("sahi jawaab");
    } else {
      console.log("Galat jawab");
    }
  };
  return (
    <div className="flex flex-col justify-center items-center px-6 py-3 max-w-3xl mx-auto gap-4 border mt-4 ">
      <p className="text-5xl md:text-7xl mt-2">
        {" "}
        {currentKanji && currentKanji.char}{" "}
      </p>
      <button className="bg-blue-400  text-white border px-4 py-2 rounded-md hover:-translate-y-1 hover:bg-blue-600 cursor-pointer">
        Show the hint
      </button>

      <input
        type="text"
        id="answer"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="md:w-1/3 bg-white border dark:bg-slate-400 px-4 py-2"
      ></input>
      <button
        className="px-4 py-2 border rounded-md bg-blue-400 text-white"
        onClick={() => handleSubmit(answer)}
      >
        Submit
      </button>
    </div>
  );
};

export default KanjiQuiz;
