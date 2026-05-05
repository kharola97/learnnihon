import React,{useState} from 'react'
import {kanjiData} from "../../data/kanjiData"
const KanjiChart = () => {

  const [activeIndex, setActiveIndex] = useState(null);



  const handleToggle = (index)=>{
   if (activeIndex === index){
    setActiveIndex(null)
   }
   else {
    setActiveIndex(index)
   }
  }
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl px-4 py-2 mx-auto'> 
    {kanjiData.map((item, index)=>(
        <div key={index} className='flex flex-col justify-center items-center w-full min-h-[120px] border border-gray-200 dark:border-gray-700 shadow-md bg-white dark:bg-gray-600 p-5 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 mt-4'>
            
            <h2 className='text-5xl font-bold '>{item.char}</h2>
            <h4 className='text-gray-600 dark:text-gray-300 mt-2'>{item.meaning}</h4>
            <button onClick={()=>handleToggle(index)} className='px-4 py-2 border rounded-md mt-2 text-sm md:text-md hover:-translate-y-1 transition-all duration-150 cursor-pointer bg-blue-500 text-white hover:bg-blue-600 dark:bg-slate-600 dark:hover:bg-gray-800 dark:border-slate-400'>{activeIndex === index ? "Hide Details" : "Show Details"}</button>
            
              <div className={`mt-3 text-sm text-gray-700 dark:text-gray-200 md:text-lg transition-all duration-300 overflow-hidden  ${activeIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                <p className='py-2'>
                 <strong>On</strong> :  {item.onyomi.join(", ")}
                </p>
                <p>
                 <strong>Kun</strong> :  {item.kunyomi.join(", ")}
                 
                </p>
                <div className='mt-2 space-y-1' >
                  {item.words.map((w,index)=>(
                    <p key={index}>
                         {w.word} -( {w.reading}) - {w.meaning}
                    </p>
                  ))}
                 </div>
                </div>
            
         </div>
    ))}
    
    
    </div>
  )
}

export default KanjiChart