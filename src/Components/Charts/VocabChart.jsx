import React, { useState, useEffect } from "react";
import { vocabData } from "../../data/vocabData";

const VocabChart = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
useEffect(() => {
  setActiveIndex(null);
}, [search, typeFilter]);


  const filteredData = vocabData.filter((item) => {
    const query = search.toLowerCase().trim();

    return (
      item.word.includes(query) ||
      item.reading.includes(query) ||
      item.romaji.includes(query) ||
      item.meaning.toLowerCase().includes(query)
    );
  });
const handleShowHint = () => {
    setShowHint((prev) => !prev);
  }; 
  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <div className="flex flex-col sm:flex-row  px-4 gap-3 mb-6 justify-center items-center">
        {/* <span>Filter:</span> */}
        <input
          type="text"
          value={search}
          placeholder="Search word, meaning, or reading..."
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-80 mx-auto mb-4 px-4 py-2  border rounded-lg bg-white dark:bg-gray-800
    text-gray-900 dark:text-white
    border-gray-300 dark:border-gray-600
    placeholder-gray-400 dark:placeholder-gray-500
    focus:outline-none focus:shadow-md
    transition-all"
        ></input>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="
    w-full sm:w-40 mb-6 px-4 py-2  rounded-lg
    border border-gray-300 dark:border-gray-600
    bg-white hover:bg-gray-100 dark:hover:bg-gray-700 dark:bg-gray-800
    text-gray-900 dark:text-white
    focus:outline-none focus:ring-1 focus:ring-blue-500
    transition-all
  "
        >
          <option value="all">All</option>
          <option value="verb">Verb</option>
          <option value="noun">Noun</option>
          <option value="adjective">Adjective</option>
        </select>
      </div>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4   max-w-5xl mx-auto px-4 py-2  dark:bg-gray-800  
 dark:border-gray-700 transition-all"
      >
        {filteredData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-center gap-2 items-center w-full min-h-[120px] border border-gray-200 dark:border-gray-700 shadow-md bg-white dark:bg-gray-600 p-5 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 "
          >
            <h2 className="text-3xl md:text-5xl font-bold ">{item.word}</h2>
            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mt-2">
              {item.reading}
            </p>
            <button
              onClick={() => handleToggle(index)}
              className="px-4 py-2 rounded-md mt-2 text-sm md:text-md hover:-translate-y-1 transition-all duration-150 cursor-pointer bg-gray-200 dark:bg-gray-700
text-gray-800 dark:text-gray-200
hover:bg-gray-300 dark:hover:bg-gray-800 dark:border-slate-400 active:scale-95
shadow-sm hover:shadow-md"
            >
              {activeIndex === index ? "Hide Details" : "Show Details"}
            </button>
            <div
              className={`mt-3 text-sm text-gray-800 space-y-1 dark:text-gray-200 md:text-lg transition-all duration-300 ease-in-out overflow-hidden bg-gray-100 dark:bg-gray-900
p-2 rounded-md   ${activeIndex === index ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
            >
              <h3>
                <span className="font-semibold">Meaning</span>: {item.meaning}
              </h3>
              <h4>
                <span className="font-semibold">Type</span>: {item.type}
              </h4>
              <h4 className="mt-2 pt-2 border-t border-gray-300 dark:border-gray-700">
                <span className="font-semibold">Example -</span>
                {item?.example?.sentence}
              </h4>
              <h4 className="mt-2 pt-2 border-b border-gray-300 dark:border-gray-700">
                <span className="font-semibold">Translation -</span>
                {item?.example?.translation}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VocabChart;
