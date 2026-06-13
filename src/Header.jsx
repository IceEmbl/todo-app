import bgMobileLight from './assets/bg-mobile-light.jpg'
import bgMobileDark from './assets/bg-mobile-dark.jpg'
import bgDesktopLight from './assets/bg-desktop-light.jpg'
import bgDesktopDark from './assets/bg-desktop-dark.jpg'
import iconMoon from './assets/icon-moon.svg'
import iconSun from './assets/icon-sun.svg'
import { useState } from "react";

const Header = ({ todos, setTodos, activeTodos, darkMode, setDarkMode }) => {
  const [inputText, setInputText] = useState("");
  const [createAnnouncement, setCreateAnnouncement] = useState("");

  function createState(inputText) {
    const newTodo = {id: crypto.randomUUID(), content: inputText, state: "Active"};
    setTodos([...todos, newTodo]);
    setCreateAnnouncement("");
    setTimeout(() => {
      setCreateAnnouncement(`Todo ${inputText} added`);
    }, 50);
  }

  return (
    <header className="relative">
      <picture>
        <source srcSet={darkMode ? bgDesktopDark : bgDesktopLight} media="(min-width:768px)"/>
        <img className="w-full h-auto" src={darkMode ? bgMobileDark : bgMobileLight} alt="" width="375" height="200"/>
      </picture>
      <div className="flex">
        <h1 className="absolute top-11 left-5 text-white text-3xl font-bold tracking-[10px] md:top-[25%] md:left-[31%] md:text-4xl
        md:tracking-[12px]">TODO</h1>
        <button className="absolute top-11 right-4 md:top-[27%] md:right-[30%]" type="button" aria-label={darkMode ? "Switch to light mode" : 
        "Switch to dark mode"} onClick={() => setDarkMode(prev => !prev)}>
          <img className="w-full h-auto" src={darkMode ? iconSun : iconMoon} alt="" aria-hidden="true" width="26" height="26"/>
        </button>
      </div>
      <form className={`absolute bottom-10 md:bottom-15 left-5 right-5 rounded-md ${darkMode ? "bg-[hsl(235,24%,19%)]" : "bg-white"} 
      md:left-[31%] md:right-[30%]`} 
      onSubmit={(e) => {e.preventDefault(); if (!inputText.trim()) return; createState(inputText); setInputText(""); }}>
        <label className="sr-only" htmlFor="todo">List item input</label>
        <div className={`flex items-center px-5 gap-3 md:gap-5`}>
          <button className={`w-6 h-6 rounded-full flex-none border ${darkMode ? "border-gray-700" :"border-gray-300"}`} type="button" 
          aria-label="Check button"/>
          <input className={`h-12 md:h-15 md:text-base text-[0.8rem] caret-blue-500 ${darkMode ? "placeholder-gray-500 text-white" 
          : "text-gray-700"}`} 
          type="text" id="todo" placeholder="Create a new todo..." value={inputText} onChange={(e) => setInputText(e.target.value)} 
          enterKeyHint="done" autoComplete="off"/>
        </div>
        <div className="sr-only" aria-live="polite">
            {createAnnouncement}
        </div>
      </form>
    </header>
  )
}

export default Header