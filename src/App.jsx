import { useState } from "react";
import Navbar from "./Components/Navbar";
import useThemeEffect from "./hooks/useThemeEffect";
import Quiz from "./Components/Quiz/Quiz";
import Chart from "./Components/Charts/Chart";
import { hiragana } from "./data/hiragana";
import { katakana } from "./data/katakana";
import { hiraganaQuizDataset } from "./data/hiraganaQuizDataset";
import { katakanaQuizDataset } from "./data/katakanaQuizDataset";
import KanjiChart from "./Components/Charts/KanjiChart";
import KanjiQuiz from "./Components/Quiz/KanjiQuiz";
import { Routes, Route } from "react-router-dom";
import VocabChart from "./Components/Charts/VocabChart";
import VocabQuiz from "./Components/Quiz/VocabQuiz";
import Dashboard from "./Components/Dashboard";
import Grammer from "./Components/Grammer/Grammer";
function App() {
  useThemeEffect();

  return (
    <div className="min-h-screen  bg-linear-to-br min-w-full from-blue-200 to-slate-50 dark:bg-linear-to-br dark:from-gray-600 dark:to-slate-900 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<Grammer title="grammer"/>}/>
        <Route path="/dashboard" element={<Dashboard title="dashboard"/>}/>
        <Route path="/vocab/test" element={<VocabQuiz title="Vocab Quiz"/>}/>
        <Route path="/vocab" element={<VocabChart title="Vocab chart" />} />
        <Route path="/kanji/test" element={<KanjiQuiz title="Kanji quiz" />} />
        <Route path="/kanji" element={<KanjiChart title="kanji chart" />} />
        <Route
          path="/hiragana"
          element={<Chart data={hiragana} title="Hiragana" />}
        />
        <Route
          path="/hiragana/test"
          element={<Quiz data={hiraganaQuizDataset} title="Hiragana" />}
        />

        <Route
          path="/katakana"
          element={<Chart data={katakana} title="Katakana" />}
        />
        <Route
          path="/katakana/test"
          element={<Quiz data={katakanaQuizDataset} title="Katakana" />}
        />
      </Routes>
    </div>
  );
}

export default App;
