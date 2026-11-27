"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AccessibilityContext = createContext();

export function AccessibilityProdivder({ children }) {
const [fontScale, setFontScale] = useState(null);
const [reduceMotion, setReduceMotion] = useState(null);


function toggleReducedMotion() {
      setTheme(current => current === "true" ? "false" : "true");
}

return (
      <AccessibilityContext.Provider value={{ fontScale, reduceMotion, toggleReducedMotion }}>
            {children}
      </AccessibilityContext.Provider>
);
}

export function useTheme() {
return useContext(ThemeContext);
}