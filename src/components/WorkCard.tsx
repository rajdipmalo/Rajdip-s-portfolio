"use client";

import { motion } from "framer-motion";

const education = [
  {
    title: "National Institute of Technology Durgapur",
    role: "B.Tech in Metallurgical and Materials Engineering",
    date: "2022 – 2026 (Expected)",
    description: "CGPA: 6.41",
  },
  {
    title: "Indian Institute of Technology Madras",
    role: "B.Sc in Data Science and Application",
    date: "2022 – 2026 (Expected)",
    description: "CGPA: 7.1",
  },
];

export default function EducationCard() {
  return (
    <section
      id="education"
      className="w-full pt-6 pb-16 px-6 sm:px-12 text-gray-900 dark:text-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold mb-12 text-center"
      >
        Education
      </motion.h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="
              relative 
              bg-white/70 dark:bg-[#1E2A32]/80 backdrop-blur-sm 
              border border-gray-200 dark:border-gray-700
              rounded-2xl shadow-md dark:shadow-[0_0_15px_rgba(94,234,212,0.3)]
              hover:shadow-lg hover:scale-[1.02]
              transition-all duration-300
              p-6
            "
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-teal-400 to-transparent rounded-l-xl"></div>
            <div className="pl-4">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                {edu.title}
              </h3>
              <p className="text-teal-500 dark:text-teal-400 font-medium mb-1">
                {edu.role}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                {edu.date}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
