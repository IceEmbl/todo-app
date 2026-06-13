import iconCross from './assets/icon-cross.svg';
import iconCheck from './assets/icon-check.svg';
import Filters from './Filters';
import { useState } from "react";

const ToDoList = ({ todos, setTodos, activeTodos, darkMode }) => {
  const filters = ["All", "Active", "Completed"];
  const [checkCompletedAnnouncement, setCheckCompletedAnnouncement] = useState("");
  const [deletedAnnouncement, setDeletedAnnouncement] = useState("");
  const [deletedAllCompletedAnnouncement, setDeletedAllCompletedAnnouncement] = useState("");
  const [filterState, setFilterState] = useState("All");
  const darkFocus = `hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-offset-4
  focus-visible:ring-white`
  const lightFocus = `hover:text-gray-700 focus-visible:text-gray-700 focus-visible:ring-2 focus-visible:ring-offset-4
  focus-visible:ring-gray-700`
  let emptyMessage = "No todos found";
  if (filterState === "Active") {
    emptyMessage = "No active todos";
  }
  else if (filterState === "Completed") {
    emptyMessage = "No completed todos";
  }
  const hasCompletedTodos = todos.some(todo => todo.state === "Completed");
  const visibleTodos = todos.filter(todo => {
    if(filterState === "All") {
      return true;
    }
    else if(filterState === "Active") {
      return todo.state === "Active";
    }
    else {
      return todo.state === "Completed";
    }
  });

  function announceState(announceFunction, announcementMessage) {
    announceFunction("");
    setTimeout(() => {
      announceFunction(announcementMessage);
    }, 50);  
  }
 
  function updateState(currentId) {
     setTodos(todos.map(todo => {
       if(todo.id !== currentId)  {
         return todo;
       }
       let newState;
       if(todo.state === "Active") {
         newState = "Completed";
       }
       else {
         newState = "Active";
       }
       const updateMessage =  newState === "Completed" ? `Todo ${todo.content} completed` : `Todo ${todo.content} marked as active`;
       announceState(setCheckCompletedAnnouncement, updateMessage);
       return { ...todo, state: newState };
     }));
  }

  function deleteState(currentId) {
    const todoToDelete = todos.find(todo => todo.id === currentId);
    if (!todoToDelete) {
      return;
    }
    setTodos(todos.filter(todo => todo.id !== currentId));
    announceState(setDeletedAnnouncement, `Todo ${todoToDelete.content} deleted`);
  }

  function deleteAllCompletedStates() {
    const completedLength = todos.filter(todo => todo.state === "Completed").length;
    setTodos(todos.filter(todo => todo.state === "Active"));
    announceState(setDeletedAllCompletedAnnouncement, `${completedLength} completed items removed`);
  }

  return (
    <>
      <section className={`${darkMode ? "bg-[hsl(235,24%,19%)]" : "bg-white"} shadow-md max-w-[89%] mx-auto rounded-lg 
      -translate-y-5 md:max-w-[39%] md:translate-x-1.5 md:-translate-y-10`}>
        {visibleTodos.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            {emptyMessage}
          </p>
        ) :
        (<ul>
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={`flex border-b ${darkMode ? "border-gray-700" : "border-gray-300"} items-center gap-3 group`}>
              <div className={`w-6 h-6 my-5 ml-[1.2rem] rounded-full p-px flex-none transition-all duration-200
                ${todo.state === "Completed" ? "bg-linear-to-r from-[hsl(192,100%,67%)] to-[hsl(280,87%,65%)]" : `bg-gray-300 
                dark:bg-gray-700 group-hover:bg-linear-to-r group-hover:from-[hsl(192,100%,67%)] group-hover:to-[hsl(280,87%,65%)]`}`}>
                <button className={`flex items-center justify-center w-full h-full rounded-full border cursor-pointer border-gray-600 
                ${todo.state === "Completed" ? "bg-transparent" : `${darkMode ? "bg-[hsl(235,24%,19%)]" : "bg-white"}`
                }`} type="button" aria-label={ todo.state === "Completed" ? `Mark "${todo.content}" as active` : 
                `Mark "${todo.content}" as completed`} onClick={() => updateState(todo.id)}>
                {todo.state === "Completed" && <img src={iconCheck} alt="" aria-hidden="true" width="11" height="9"/>}
                </button>
              </div>
              <p className={`text-[0.8rem] ${darkMode ? "text-white" : ""} 
              ${todo.state === "Completed" ? "text-gray-300! line-through" : "text-gray-600"}`}>
                {todo.content}
              </p>
              <button className="ml-auto mr-4 flex-none w-[4%] h-auto" type="button" aria-label={`Delete "${todo.content}"`}
              onClick={() => deleteState(todo.id)}>
                <img src={iconCross} alt="" aria-hidden="true" width="18" height="18"/>
              </button>
            </li>
          ))}
         </ul>
        )}
        <footer className="flex justify-between py-4">
          <p className="text-[0.8rem] text-gray-500 ml-5">{activeTodos} items left</p>
          <div className="max-md:hidden">
            <Filters filters={filters} filterState={filterState} setFilterState={setFilterState} darkMode={darkMode} darkFocus={darkFocus}
            lightFocus={lightFocus}/>
          </div>
          <button className={`text-[0.8rem] mr-4 ${darkMode ? darkFocus : lightFocus} ${hasCompletedTodos ? `text-gray-500 
          hover:text-gray-700 cursor-pointer` : "text-gray-600 cursor-not-allowed"}`} type="button" disabled={!hasCompletedTodos} 
          aria-label="Remove all completed todos" onClick={() => deleteAllCompletedStates()}>
            Clear completed
          </button>
        </footer>
      </section>
      <section className={`py-4 shadow-md max-w-[89%] mx-auto mb-8 md:mb-12 rounded-md md:hidden 
      ${darkMode ? "bg-[hsl(235,24%,19%)]" : "bg-white"}`}>
        <Filters filters={filters} filterState={filterState} setFilterState={setFilterState} darkMode={darkMode} darkFocus={darkFocus}
        lightFocus={lightFocus}/>
      </section>
      <aside className="text-sm text-gray-500 text-center pb-12">Drag and drop to reorder list</aside>
      <div className="sr-only" aria-live="polite">
        {checkCompletedAnnouncement}
        {deletedAnnouncement}
        {deletedAllCompletedAnnouncement}
      </div>
    </>
  )
}

export default ToDoList