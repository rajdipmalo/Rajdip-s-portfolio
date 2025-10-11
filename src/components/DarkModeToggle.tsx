"use client";

import { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

export default function DarkModeToggle({
  darkMode,
  setDarkMode,
}: {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}) {
  // Set initial dark mode based on system preference
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(prefersDark);
  }, [setDarkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="text-white ml-4 focus:outline-none"
      aria-label="Toggle Dark Mode"
    >
      {darkMode ? <FaMoon /> : <FaSun />}
    </button>
  );
}
