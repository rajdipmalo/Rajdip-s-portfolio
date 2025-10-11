"use client";

import { motion } from "framer-motion";

interface ToastProps {
  message: string;
  darkMode?: boolean; // optional prop for theme
}

export default function Toast({ message, darkMode }: ToastProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className={`
        fixed top-4 left-1/2 transform -translate-x-1/2
        px-6 py-3 rounded-xl shadow-md
        backdrop-blur-sm
        ${darkMode ? "bg-[#1E2A32]/80 text-white shadow-[0_0_15px_rgba(94,234,212,0.3)]" 
                    : "bg-white/70 text-gray-900 shadow-md"}
        z-50
      `}
    >
      {message}
    </motion.div>
  );
}
