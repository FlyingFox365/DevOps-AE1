"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AccessibilityContext = createContext();

export function AccessibilityProdivder({ children }) {
const [fontScale, setFontScale] = useState(null);
const [fontScale, setFontScale] = useState(null);

useEffect(() => {
      const savedTheme = localStorage.getItem("dishit-theme") || "light";
      setTheme(savedTheme);
}, []);

useEffect(() => {
      if (theme === null) return;

      document.documentElement.classList.toggle("dark", theme === "dark");
      localStorage.setItem("dishit-theme", theme);
}, [theme]);

function toggleTheme() {
      setTheme(current => current === "dark" ? "light" : "dark");
}

return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
      </ThemeContext.Provider>
);
}

export function useTheme() {
return useContext(ThemeContext);
}