"use client";

import { useState, useEffect } from "react";
import DarkModeToggle from "./DarkModeToggle";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const sections = ["profile", "techStack", "projects", "certifications", "education", "contact"];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 px-8 py-4 backdrop-blur-sm bg-white/70 dark:bg-[#1E2A32]/80 border-b border-gray-200 dark:border-gray-700 shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.2)] rounded-b-xl transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-xl font-bold text-gray-900 dark:text-white">Rajdip</div>

        {/* Desktop menu */}
        <div className="hidden md:flex space-x-6">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className="text-gray-900 dark:text-white hover:text-teal-400 transition-colors font-medium"
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center space-x-4">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 dark:text-white text-2xl">
            ☰
          </button>
          <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>

        {/* Desktop dark mode toggle */}
        <div className="hidden md:block">
          <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 rounded-b-xl shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.2)]"
          >
            <ul className="flex flex-col items-center space-y-4 py-4">
              {sections.map((section) => (
                <li key={section}>
                  <button
                    onClick={() => scrollToSection(section)}
                    className="text-gray-900 dark:text-white hover:text-teal-400 transition-colors font-medium"
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
