import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>VICTOR MOLINA MOLINA</h1>

      <p>El tema actual es: {darkMode ? "Oscuro" : "Claro"}</p>

      <button onClick={() => setDarkMode(!darkMode)}>
        Cambiar tema
      </button>
    </div>
  );
}

export default App;