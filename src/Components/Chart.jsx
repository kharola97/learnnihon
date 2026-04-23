import React,{useState} from "react";

const Chart = ({data, title}) => {
    const [showRomaji, setShowRomaji] = useState(false);
  return (
    <div className="">
    <div className="p-6 w-full md:max-w-5xl mx-auto">
      <h1 className="md:text-4xl font-bold text-center text-blue-900 dark:text-white mb-8 transition-colors duration-300">{title} Chart</h1>
      
      <div className="flex justify-center items-start mb-6">
      <button
      onClick={()=> setShowRomaji(!showRomaji)}
      className="bg-blue-500 text-white px-4 py-2 text-sm md:text-xl rounded-xl font-semibold cursor-pointer hover:bg-blue-600 active:scale-90 hover:-translate-y-0.5 shadow-md hover:shadow-lg transition-all duration-300">
       {showRomaji ? "Hide Romaji" : "Show Romaji"}
      </button>
      </div>
      {/* Grid container */}
      <div className="flex flex-col gap-5 ">    
        {data.map((row, rowIndex) => (
          <div  key={rowIndex}
      className="grid grid-cols-5 gap-4">
        {row.map((cell, cellIndex)=>(                  
          <div  key={`${rowIndex} - ${cellIndex}`}>
              {cell ? (
                <div className="border shadow-md hover:shadow-lg cursor-pointer hover:-translate-y-1 border-gray-200 rounded p-5 md:text-center bg-white dark:border-gray-600 dark:bg-gray-700 transition-all duration-300 flex  flex-col items-center justify-center">
                  <p className="md:text-5xl text-md  font-bold bg-green-200  text-black whitespace-nowrap dark:text-gray-400">{cell.char}</p>
                  <p  className={`md:text-2xl text-sm text-gray-600 dark:text-gray-300 mt-2 transition-opacity duration-300 ${
                  showRomaji ? "opacity-100" : "opacity-0"
                }`}>
                    {cell.romaji}
                  </p>
                   </div>
              ) : (<div className="h-[90px]"> </div>)}
             </div>
        ))}
           </div>
       
        ))}
      </div>
    </div>
    </div>
  );
};

export default Chart;
