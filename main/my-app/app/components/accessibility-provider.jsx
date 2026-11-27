"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AccessibilityContext = createContext();

export function AccessibilityProvider({ children }) {
const [fontScale, setFontScale] = useState(1);
const [reduceMotion, setReduceMotion] = useState(false);
const [loaded, setLoaded] = useState(false);

useEffect(() => {
      const savedScale = localStorage.getItem("dishit-font-scale");
      const savedMotion = localStorage.getItem("dishit-reduce-motion");

      if (savedScale !== null) {
            setFontScale(Number(savedScale));
      }

      if (savedMotion !== null) {
            setReduceMotion(savedMotion === "true");
      }

      setLoaded(true);
}, []);

useEffect(() => {
      if (!loaded) return;

      if (fontScale < 0.5) {
            setFontScale(0.5)
      }

      localStorage.setItem("dishit-font-scale", fontScale);

      document.documentElement.style.setProperty(
            "--webpage-zoom",
            fontScale
      );
}, [fontScale, loaded]);

useEffect(() => {
      if (!loaded) return;

      localStorage.setItem("dishit-reduce-motion", reduceMotion);

      document.documentElement.classList.toggle(
            "reduce-motion",
            reduceMotion
      );
}, [reduceMotion, loaded]);

function toggleReducedMotion() {
      setReduceMotion(current => !current);
}

return (
      <AccessibilityContext.Provider
            value={{
            fontScale,
            setFontScale,
            reduceMotion,
            toggleReducedMotion
            }}
      >
            {children}
      </AccessibilityContext.Provider>
);
}

export function useAccessibility() {
return useContext(AccessibilityContext);
}