

import React,{useEffect, useState} from 'react'
import useThemeStore from '../store/useThemeStore'
import { NavLink } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross1 } from "react-icons/rx";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const dark = useThemeStore((state) => state.dark);
  const toggleDark = useThemeStore((state) => state.toggleDark)
  const [IsOpen, setisOpen] = useState(false)

useEffect(()=>{

    const handleScroll = () => {
      if (window.scrollY > 20) {
        console.log("true ai bhai scroll")
        setScrolled(true)
      } else {
        console.log("false hai bhai scroll")
        setScrolled(false)
      }
    }
window.addEventListener("scroll",handleScroll)

return ()=>{
  window.removeEventListener("scroll", handleScroll)
}
},[]);


const handleHamburger = ()=>{
  setisOpen((prev)=> !prev)
}
 
  return (
    <div  className={`flex items-center  justify-between bg-blue-50/40 px-6 py-3 sticky top-0 transition-all duration-300 z-50
      
      ${
        scrolled
          ? "bg-white/60 dark:bg-gray-900/70 backdrop-blur-md shadow-md border-b border-gray-200 dark:border-gray-700"
          : "bg-blue-100 dark:bg-gray-800"
      }
      `}>
      <h1 className='sm:text-2xl text-sm font-bold text-black dark:text-white transition-colors duration-300'>
        Learn Nihon
      </h1>
      <button className='sm:hidden px-2 py-2 cursor-pointer' onClick={handleHamburger }>
       {IsOpen ? <RxCross1 className="text-2xl font-bold dark:text-white " /> : <  RxHamburgerMenu className="text-2xl font-bold dark:text-white" /> }
      </button>
         <div className=" hidden md:flex gap-4 justify-center items-center">

  <NavLink to="/hiragana"   className={({ isActive }) =>
    `md:px-4 md:py-2 text-sm md:text-xl rounded transition-all duration-200
     ${
       isActive
         ? "bg-blue-200 dark:bg-gray-700 border border-blue-200 text-blue-950 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Hiragana
  </NavLink>

  <NavLink to="/hiragana/test"   className={({ isActive }) =>
    `md:px-4 md:py-2 text-sm md:text-xl rounded transition-all duration-200
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 border border-blue-300 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Test Hiragana
  </NavLink>

  <NavLink to="/katakana"   className={({ isActive }) =>
    `md:px-4 md:py-2 text-sm md:text-xl rounded transition-all duration-200 overflow-hidden
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 border border-blue-300 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Katakana
  </NavLink>

  <NavLink to="/katakana/test"   className={({ isActive }) =>
    `md:px-4 md:py-2 text-sm md:text-xl rounded transition-all duration-200
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 border border-blue-300 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Test Katakana
  </NavLink>

      <button
        onClick={toggleDark}
        className='bg-black text-white dark:bg-white dark:text-black md:text-md text-sm md:px-4 md:py-2 px-2 py-1 rounded transition-colors duration-300'
      >
        {dark ? "Light" : "Dark" }
      </button>
</div>
   
   <div className={`absolute top-full left-0 w-full flex flex-col justify-center items-center py-2 gap-2 transition-all duration-300 ease-in-out ${IsOpen ? "max-h-60 opacity-100 translate-y-0" : "max-h-0 opacity-0 overflow-hidden pointer-events-none "} bg-white/80 dark:bg-gray-900/80 backdrop-blur-md
 shadow-md border-b z-50`}>
    <NavLink to="/hiragana"   className={({ isActive }) =>
    `text-sm rounded-lg transition-all duration-200 w-full py-2 text-center
     hover:-translate-y-0.5 active:scale-95
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Hiragana
  </NavLink>

  <NavLink to="/hiragana/test"   className={({ isActive }) =>
    `text-sm rounded-lg transition-all duration-200 w-full py-2 text-center
     hover:-translate-y-0.5 active:scale-95
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Test Hiragana
  </NavLink>

  <NavLink to="/katakana"   className={({ isActive }) =>
    `text-sm rounded-lg transition-all duration-200 w-full py-2 text-center
     hover:-translate-y-0.5 active:scale-95
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Katakana
  </NavLink>

  <NavLink to="/katakana/test"   className={({ isActive }) =>
    `text-sm rounded-lg transition-all duration-200 w-full py-2 text-center
     hover:-translate-y-0.5 active:scale-95
     ${
       isActive
         ? "bg-blue-100 dark:bg-gray-700 text-blue-700 font-semibold"
         : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
     }`
  }>
    Test Katakana
  </NavLink>

      <button
        onClick={toggleDark}
        className='bg-black text-white dark:bg-white dark:text-black  text-sm  px-2 py-1 rounded  
 hover:-translate-y-0.5 active:scale-95 transition-colors duration-300'
      >
        {dark ? "Light" : "Dark" }
      </button>

     </div>
    </div>
  )
}

export default Navbar