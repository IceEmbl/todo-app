import Header from './Header';
import ToDoList from './ToDoList';
import { useState, useEffect } from "react";

const DEFAULT_TODOS = [
    { id: 1, content: "Complete online JavaScript course", state: "Active" },
    { id: 2, content: "Jog around the park 3x", state: "Active" },
    { id: 3, content: "10 minutes meditation", state: "Active" },
    { id: 4, content: "Read for 1 hour", state: "Active" },
    { id: 5, content: "Pick up groceries", state: "Active" },
    { id: 6, content: "Complete Todo App on Frontend Mentor", state: "Active" }
];

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem("todos");
      return savedTodos ? JSON.parse(savedTodos) : DEFAULT_TODOS;
    }
    catch {
      return DEFAULT_TODOS;
    }
  });
  const activeTodos = todos.filter(todo => todo.state === "Active").length;
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : true;
  });
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <main className={`font-[Josefin_sans] min-h-screen ${darkMode ? "bg-[hsl(235,21%,11%)]" : ""}`}>
      <Header todos={todos} setTodos={setTodos} activeTodos={activeTodos} darkMode={darkMode} setDarkMode={setDarkMode}/>
      <ToDoList todos={todos} setTodos={setTodos} activeTodos={activeTodos} darkMode={darkMode}/>
    </main>  
  )
}

export default App